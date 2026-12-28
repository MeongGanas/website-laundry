import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { LazyMotion, domAnimation } from 'framer-motion';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { getAuthToken } from '@/lib/cookies';
import { getPageMeta } from '@/lib/seo';

// One chunk per page, so visitors never download the cashier and admin code.
const load = {
  landing: () => import('@/pages/public/LandingPage'),
  services: () => import('@/pages/public/ServicesPublicPage'),
  about: () => import('@/pages/public/AboutPage'),
  contact: () => import('@/pages/public/ContactPage'),
  track: () => import('@/pages/public/TrackOrderPage'),
  login: () => import('@/pages/auth/LoginPage'),
  adminLayout: () => import('@/components/layout/DashboardLayout'),
  adminDashboard: () => import('@/pages/dashboard/DashboardPage'),
  adminPos: () => import('@/pages/pos/PosPage'),
  adminOrders: () => import('@/pages/orders/OrderBoardPage'),
  adminCustomers: () => import('@/pages/customers/CustomersPage'),
  adminServices: () => import('@/pages/services/ServicesPage'),
};

const PUBLIC_CHUNKS = ['landing', 'services', 'about', 'contact', 'track'];
const ADMIN_CHUNKS = [
  'adminDashboard',
  'adminPos',
  'adminOrders',
  'adminCustomers',
  'adminServices',
];

const RELOAD_KEY = 'chunk-reload-at';

function lazyPage(key, exportName) {
  return lazy(async () => {
    try {
      const module = await load[key]();
      return { default: module[exportName] };
    } catch (err) {
      // After a new deploy an open tab may ask for a chunk that no longer exists:
      // reload once to pick up the current version.
      const last = Number(sessionStorage.getItem(RELOAD_KEY) || 0);
      if (Date.now() - last < 30_000) throw err;
      sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
      window.location.reload();
      return new Promise(() => {});
    }
  });
}

const LandingPage = lazyPage('landing', 'LandingPage');
const ServicesPublicPage = lazyPage('services', 'ServicesPublicPage');
const AboutPage = lazyPage('about', 'AboutPage');
const ContactPage = lazyPage('contact', 'ContactPage');
const TrackOrderPage = lazyPage('track', 'TrackOrderPage');
const LoginPage = lazyPage('login', 'LoginPage');
const DashboardLayout = lazyPage('adminLayout', 'DashboardLayout');
const DashboardPage = lazyPage('adminDashboard', 'DashboardPage');
const PosPage = lazyPage('adminPos', 'PosPage');
const OrderBoardPage = lazyPage('adminOrders', 'OrderBoardPage');
const CustomersPage = lazyPage('adminCustomers', 'CustomersPage');
const ServicesPage = lazyPage('adminServices', 'ServicesPage');

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const hasToken = isAuthenticated || Boolean(getAuthToken());

  if (!hasToken) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function setHeadTag(selector, tagName, attrs) {
  let el = document.head.querySelector(selector);
  if (!attrs) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement(tagName);
    document.head.append(el);
  }
  Object.entries(attrs).forEach(([name, value]) => el.setAttribute(name, value));
}

function RouteEffects() {
  const { pathname, search } = useLocation();
  const isAdmin = pathname.startsWith('/admin');

  // Title, description, canonical and robots follow the current page
  useEffect(() => {
    const meta = getPageMeta(pathname, search);
    document.title = meta.title;
    setHeadTag('meta[name="description"]', 'meta', {
      name: 'description',
      content: meta.description,
    });
    setHeadTag(
      'link[rel="canonical"]',
      'link',
      meta.canonical && { rel: 'canonical', href: meta.canonical },
    );
    setHeadTag(
      'meta[name="robots"]',
      'meta',
      meta.noindex && { name: 'robots', content: 'noindex' },
    );
  }, [pathname, search]);

  // Once the page is idle, fetch the sibling pages so navigation stays instant
  useEffect(() => {
    if (navigator.connection?.saveData) return undefined;
    const prefetch = () =>
      (isAdmin ? ADMIN_CHUNKS : PUBLIC_CHUNKS).forEach((key) => load[key]().catch(() => {}));
    const timer = setTimeout(() => {
      if (window.requestIdleCallback) window.requestIdleCallback(prefetch);
      else prefetch();
    }, 3000);
    return () => clearTimeout(timer);
  }, [isAdmin]);

  return null;
}

export function App() {
  return (
    <AuthProvider>
      <LazyMotion features={domAnimation}>
        <BrowserRouter>
          <RouteEffects />
          <Suspense fallback={null}>
            <Routes>
              {/* Sisi Publik (Multi-halaman Pelanggan) */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/layanan" element={<ServicesPublicPage />} />
              <Route path="/tentang" element={<AboutPage />} />
              <Route path="/kontak" element={<ContactPage />} />
              <Route path="/track" element={<TrackOrderPage />} />
              <Route path="/login" element={<LoginPage />} />

              {/* Sisi Kasir & Back-Office (Terproteksi) */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="pos" element={<PosPage />} />
                <Route path="orders" element={<OrderBoardPage />} />
                <Route path="customers" element={<CustomersPage />} />
                <Route path="services" element={<ServicesPage />} />
              </Route>

              {/* Catch-all */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </LazyMotion>
    </AuthProvider>
  );
}

export default App;
