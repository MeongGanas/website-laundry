import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
    Search,
    CheckCircle2,
    ClipboardList,
    WashingMachine,
    Wind,
    Shirt,
    PackageCheck,
    AlertCircle,
    Sparkles,
    MessageCircle,
    ArrowRight,
    Receipt,
} from "lucide-react";
import { formatRupiah, formatDate } from "@/lib/utils";
import api from "@/services/api";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageKit";
import { BRAND, waLink } from "@/lib/brand";

const WA_LINK = waLink();
const DEMO_INVOICES = ["TRX-20261007-0001", "TRX-20261007-0002"];

const STATUS_STEPS = [
    { key: "pending", label: "Baru masuk", icon: ClipboardList, desc: "Pesanan diterima dan ditimbang di outlet." },
    { key: "washing", label: "Dicuci", icon: WashingMachine, desc: "Pakaian sedang diproses di mesin cuci." },
    { key: "drying", label: "Dikeringkan", icon: Wind, desc: "Dikeringkan sampai tuntas." },
    { key: "ironing", label: "Disetrika & dikemas", icon: Shirt, desc: "Setrika uap, dilipat, lalu dibungkus." },
    { key: "ready", label: "Siap diambil", icon: PackageCheck, desc: "Bersih, wangi, dan menunggu kamu di outlet." },
    { key: "completed", label: "Sudah diambil", icon: CheckCircle2, desc: "Pesanan sudah diserahkan ke pelanggan." },
];

export function TrackOrderPage() {
    const reduceMotion = useReducedMotion();
    const [searchParams, setSearchParams] = useSearchParams();
    const initialInvoice = searchParams.get("invoice") || "";

    const [query, setQuery] = useState(initialInvoice);
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSearch = async (targetQuery) => {
        const q = (targetQuery || query).trim();
        if (!q) return;

        setLoading(true);
        setError(null);
        setOrder(null);

        try {
            const res = await api.get(`/track/${encodeURIComponent(q)}`);
            setOrder(res.data);
        } catch (err) {
            if (err.response && err.response.status === 404) {
                setError({
                    title: "Nota tidak ditemukan",
                    body: "Cek lagi nomor nota atau nomor HP yang kamu masukkan. Nomor nota tertulis di struk dan di pesan WhatsApp dari kami.",
                });
            } else {
                setError({
                    title: "Server sedang tidak bisa dihubungi",
                    body: "Coba lagi beberapa saat lagi, atau tanyakan status cucianmu lewat WhatsApp.",
                });
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (initialInvoice) {
            setQuery(initialInvoice);
            handleSearch(initialInvoice);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [initialInvoice]);

    const submit = (value) => {
        const q = (value ?? query).trim();
        if (!q) return;
        setQuery(q);
        if (q === initialInvoice) handleSearch(q);
        else setSearchParams({ invoice: q });
    };

    const currentIdx = order ? STATUS_STEPS.findIndex((s) => s.key === order.status) : -1;
    const currentStep = currentIdx >= 0 ? STATUS_STEPS[currentIdx] : null;
    const isPaid = order?.payment_status === "paid";
    // The bar tracks the five working stages; "completed" fills it.
    const progress = currentIdx < 0 ? 0 : Math.min(currentIdx + 1, 5) / 5;

    return (
        <div className="min-h-screen bg-background text-ink flex flex-col selection:bg-tag selection:text-ink">
            <Navbar />

            <main className="flex-1">
                <PageHero
                    kicker="Lacak cucian"
                    title="Cucianmu sudah sampai mana?"
                    desc="Masukkan nomor nota dari struk atau WhatsApp. Bisa juga pakai nomor HP yang kamu daftarkan di kasir."
                >
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            submit();
                        }}
                        className="claim-tag max-w-xl flex flex-col sm:flex-row sm:items-stretch shadow-[0_24px_50px_-20px_rgb(0_0_0/0.55)]"
                    >
                        <div className="flex-1 pl-14 pr-4 pt-4 pb-3 sm:py-4">
                            <label htmlFor="track-query-input" className="block text-sm font-bold mb-1.5">
                                Nomor nota atau nomor HP
                            </label>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/50" />
                                <input
                                    id="track-query-input"
                                    type="text"
                                    placeholder="TRX-20261007-0001"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    autoComplete="off"
                                    spellCheck={false}
                                    className="w-full h-12 pl-9 pr-3 rounded-lg bg-white text-ink text-base font-medium placeholder:text-ink/40 border border-ink/15 focus:outline-none focus:ring-2 focus:ring-ink"
                                />
                            </div>
                        </div>
                        <div className="sm:flex sm:items-end px-4 pb-4 pt-3 sm:pt-4 sm:pl-4 ml-14 sm:ml-0 border-t-2 sm:border-t-0 sm:border-l-2 border-dashed border-ink/30">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full sm:w-auto h-12 px-6 rounded-lg bg-ink text-white font-bold text-base inline-flex items-center justify-center gap-2 hover:bg-ink/90 disabled:opacity-60 transition-colors"
                            >
                                {loading ? "Mencari…" : "Cek status"}
                                {!loading && <ArrowRight className="w-4 h-4" />}
                            </button>
                        </div>
                    </form>
                    <p className="mt-5 text-sm text-white/70 flex flex-wrap items-center gap-x-2 gap-y-2">
                        <span>Coba nota contoh:</span>
                        {DEMO_INVOICES.map((inv) => (
                            <button
                                key={inv}
                                type="button"
                                onClick={() => submit(inv)}
                                className="font-mono text-[13px] font-medium text-white px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 ring-1 ring-white/20 transition-colors"
                            >
                                {inv}
                            </button>
                        ))}
                    </p>
                </PageHero>

                <section className="container mx-auto max-w-4xl px-4 sm:px-6 py-14 sm:py-20" aria-live="polite">
                    {/* Idle */}
                    {!order && !loading && !error && (
                        <div className="text-center rounded-3xl border-2 border-dashed border-border px-6 py-14">
                            <span className="mx-auto w-14 h-14 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center">
                                <Receipt className="w-7 h-7" />
                            </span>
                            <p className="mt-4 font-display text-xl font-bold text-ink">
                                Hasil pelacakan muncul di sini
                            </p>
                            <p className="mt-1 text-muted-foreground max-w-md mx-auto">
                                Nomor nota ada di struk kasir dan di pesan WhatsApp yang kamu terima saat menitipkan cucian.
                            </p>
                        </div>
                    )}

                    {/* Loading */}
                    {loading && (
                        <div className="rounded-3xl bg-white border border-border overflow-hidden" aria-busy="true">
                            <div className="h-32 bg-secondary animate-pulse" />
                            <div className="p-8 space-y-4">
                                {Array.from({ length: 4 }).map((_, i) => (
                                    <div key={i} className="h-5 rounded bg-secondary animate-pulse" style={{ width: `${80 - i * 12}%` }} />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Error */}
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            role="alert"
                            className="rounded-3xl bg-rose-50 border border-rose-200 p-6 sm:p-8 flex flex-col sm:flex-row gap-5"
                        >
                            <span className="w-12 h-12 shrink-0 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center">
                                <AlertCircle className="w-6 h-6" />
                            </span>
                            <div className="flex-1">
                                <p className="font-display text-xl font-bold text-rose-900">{error.title}</p>
                                <p className="mt-1 text-rose-800/90 leading-relaxed">{error.body}</p>
                                <a
                                    href={WA_LINK}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="mt-5 inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors"
                                >
                                    <MessageCircle className="w-4 h-4" />
                                    Tanya status di WhatsApp
                                </a>
                            </div>
                        </motion.div>
                    )}

                    {/* Result */}
                    {order && (
                        <motion.div
                            initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className="space-y-5"
                        >
                            <div className="rounded-3xl bg-white border border-border overflow-hidden shadow-[0_30px_60px_-30px_rgb(14_42_71/0.35)]">
                                {/* Nota header */}
                                <div className="bg-ink text-white px-6 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <div className="min-w-0">
                                        <p className="text-sm text-white/60">Nomor nota</p>
                                        <p className="font-mono text-2xl sm:text-3xl font-bold tracking-tight break-all">
                                            {order.invoice_number}
                                        </p>
                                        <p className="mt-1 text-sm text-white/70">
                                            {order.customer_name}
                                            {order.customer_phone && (
                                                <span className="tabular-nums">, {order.customer_phone}</span>
                                            )}
                                        </p>
                                    </div>
                                    <div className="sm:text-right">
                                        <span className="inline-flex items-center gap-2 rounded-full bg-tag text-ink px-3.5 py-1.5 text-sm font-bold">
                                            <Sparkles className="w-4 h-4" />
                                            {currentStep ? currentStep.label : order.status}
                                        </span>
                                        {order.estimated_completion && (
                                            <p className="mt-2 text-sm text-white/70 tabular-nums">
                                                Perkiraan selesai {formatDate(order.estimated_completion)}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Progress */}
                                <div className="px-6 sm:px-8 pt-7 pb-8">
                                    <div className="h-2.5 rounded-full bg-secondary overflow-hidden" aria-hidden="true">
                                        <motion.div
                                            className="h-full rounded-full bg-primary"
                                            initial={{ width: 0 }}
                                            animate={{ width: `${progress * 100}%` }}
                                            transition={reduceMotion ? { duration: 0 } : { duration: 0.9, ease: "easeOut", delay: 0.2 }}
                                        />
                                    </div>

                                    <ol className="mt-7 space-y-1">
                                        {STATUS_STEPS.map((step, idx) => {
                                            const isDone = currentIdx >= idx;
                                            const isCurrent = currentIdx === idx;
                                            const Icon = step.icon;
                                            return (
                                                <li
                                                    key={step.key}
                                                    aria-current={isCurrent ? "step" : undefined}
                                                    className={`flex items-start gap-4 rounded-2xl px-3 py-3 ${isCurrent ? "bg-sky-50 ring-1 ring-sky-200" : ""}`}
                                                >
                                                    <span
                                                        className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center ${
                                                            isCurrent
                                                                ? "bg-tag text-ink"
                                                                : isDone
                                                                  ? "bg-primary text-white"
                                                                  : "bg-secondary text-ink/30"
                                                        }`}
                                                    >
                                                        <Icon className="w-5 h-5" />
                                                    </span>
                                                    <div className="pt-0.5">
                                                        <p className={`font-display font-bold ${isDone ? "text-ink" : "text-ink/40"}`}>
                                                            {step.label}
                                                            {isCurrent && (
                                                                <span className="ml-2 align-middle text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-600 text-white">
                                                                    Sekarang
                                                                </span>
                                                            )}
                                                        </p>
                                                        <p className={`text-sm ${isDone ? "text-muted-foreground" : "text-ink/35"}`}>
                                                            {step.desc}
                                                        </p>
                                                    </div>
                                                </li>
                                            );
                                        })}
                                    </ol>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-5">
                                {/* Items */}
                                <div className="rounded-3xl bg-white border border-border p-6">
                                    <h2 className="font-display text-lg font-bold text-ink">Rincian cucian</h2>
                                    <ul className="mt-3 divide-y divide-dashed divide-border">
                                        {order.items?.map((item, idx) => (
                                            <li key={idx} className="flex justify-between items-center gap-3 py-3">
                                                <div>
                                                    <p className="font-semibold text-ink">{item.service_name}</p>
                                                    <p className="text-sm text-muted-foreground tabular-nums">
                                                        {item.quantity} {item.unit}
                                                    </p>
                                                </div>
                                                <p className="font-bold text-ink tabular-nums">{formatRupiah(item.subtotal)}</p>
                                            </li>
                                        ))}
                                    </ul>
                                    {order.perfume && (
                                        <p className="mt-3 pt-3 border-t border-border flex justify-between text-sm">
                                            <span className="text-muted-foreground">Aroma parfum</span>
                                            <span className="font-bold text-violet-700">{order.perfume}</span>
                                        </p>
                                    )}
                                </div>

                                {/* Payment */}
                                <div className="rounded-3xl bg-white border border-border p-6 flex flex-col">
                                    <div className="flex items-center justify-between gap-3">
                                        <h2 className="font-display text-lg font-bold text-ink">Pembayaran</h2>
                                        <span
                                            className={`text-xs font-bold px-2.5 py-1 rounded-md ${
                                                isPaid ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                                            }`}
                                        >
                                            {isPaid ? "Lunas" : "Belum lunas"}
                                        </span>
                                    </div>
                                    <dl className="mt-4 space-y-2">
                                        <div className="flex justify-between">
                                            <dt className="text-muted-foreground">Total</dt>
                                            <dd className="font-display text-2xl font-extrabold text-ink tabular-nums">
                                                {formatRupiah(order.total_amount)}
                                            </dd>
                                        </div>
                                        <div className="flex justify-between">
                                            <dt className="text-muted-foreground">Sudah dibayar</dt>
                                            <dd className="font-semibold text-emerald-700 tabular-nums">
                                                {formatRupiah(order.paid_amount)}
                                            </dd>
                                        </div>
                                    </dl>
                                    {!isPaid && (
                                        <p className="mt-auto pt-4 text-sm text-amber-900 bg-amber-50 rounded-xl border border-amber-200 p-3 leading-relaxed">
                                            Sisa pembayaran bisa dilunasi di kasir saat kamu mengambil cucian.
                                        </p>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </section>
            </main>

            <Footer />
        </div>
    );
}
