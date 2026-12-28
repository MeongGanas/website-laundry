<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Payment;
use App\Models\Customer;
use Illuminate\Http\Request;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function stats(Request $request)
    {
        $today = Carbon::today();
        $thisMonth = Carbon::now()->startOfMonth();

        // 1. Pemasukan
        $incomeToday = Payment::whereDate('paid_at', $today)->sum('amount');
        $incomeThisMonth = Payment::where('paid_at', '>=', $thisMonth)->sum('amount');

        // 2. Order counts
        $ordersToday = Order::whereDate('created_at', $today)->count();
        // Satu query GROUP BY untuk semua hitungan per status
        $statusCounts = Order::selectRaw('status, COUNT(*) as total')->groupBy('status')->pluck('total', 'status');
        $countFor = fn (string $status) => (int) ($statusCounts[$status] ?? 0);
        $activeOrders = (int) $statusCounts->except(['completed', 'cancelled'])->sum();
        $readyOrders = $countFor('ready');
        $totalCustomers = Customer::count();

        // 3. Breakdown status for Kanban / Charts
        $statusBreakdown = [
            'pending' => $countFor('pending'),
            'washing' => $countFor('washing'),
            'drying' => $countFor('drying'),
            'ironing' => $countFor('ironing'),
            'ready' => $countFor('ready'),
            'completed' => $countFor('completed'),
        ];

        // 4. Recent Orders
        $recentOrders = Order::with(['customer', 'items.service'])
            ->orderBy('created_at', 'desc')
            ->take(7)
            ->get();

        return response()->json([
            'income_today' => floatval($incomeToday),
            'income_this_month' => floatval($incomeThisMonth),
            'orders_today' => $ordersToday,
            'active_orders' => $activeOrders,
            'ready_orders' => $readyOrders,
            'total_customers' => $totalCustomers,
            'status_breakdown' => $statusBreakdown,
            'recent_orders' => $recentOrders,
        ]);
    }
}

