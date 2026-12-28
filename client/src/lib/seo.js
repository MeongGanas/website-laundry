import { BRAND } from './brand.js';

// Head metadata per route. Used at build time (vite.config.js writes one HTML file per
// route) and in the browser when the visitor navigates between pages.
export const SITE_URL = 'https://website-laundry-omega.vercel.app';

export const PUBLIC_PAGES = {
  '/': {
    title: 'Eve Laundry Surabaya - Fresh clothes everyday',
    description:
      'Eve Laundry, Jl. Raya Menganti 11 No. 14 Surabaya. Laundry kiloan & satuan profesional. Bersih, wangi, rapi dengan sistem pelacakan status nota real-time.',
  },
  '/layanan': {
    title: 'Layanan & Tarif Laundry Kiloan dan Satuan - Eve Laundry Surabaya',
    description:
      'Daftar layanan dan tarif Eve Laundry Surabaya, dari pakaian harian kiloan sampai bed cover, gorden, dan sepatu. Semua ditimbang di depan kamu.',
  },
  '/tentang': {
    title: 'Tentang Kami - Eve Laundry Surabaya',
    description:
      'Satu mesin untuk satu pelanggan, detergen ramah serat, dan cuci ulang gratis. Kenali cara kerja Eve Laundry di Raya Menganti, Surabaya.',
  },
  '/kontak': {
    title: 'Kontak & Lokasi Outlet - Eve Laundry Surabaya',
    description:
      'Alamat, jam buka, telepon, dan WhatsApp Eve Laundry di Jl. Raya Menganti 11 No. 14, Surabaya. Tersedia antar-jemput di sekitar Raya Menganti.',
  },
  '/track': {
    title: 'Lacak Status Cucian - Eve Laundry Surabaya',
    description:
      'Cek status cucianmu di Eve Laundry pakai nomor nota atau nomor HP: baru masuk, dicuci, dikeringkan, disetrika, sampai siap diambil.',
  },
};

const STAFF_PAGES = {
  '/login': 'Masuk Staf - Eve Laundry',
  '/admin': 'Panel Staf - Eve Laundry',
};

export function getPageMeta(pathname, search = '') {
  const path = pathname.replace(/\/+$/, '') || '/';
  const page = PUBLIC_PAGES[path];
  if (page) {
    return {
      ...page,
      canonical: SITE_URL + (path === '/' ? '/' : path),
      // A tracking result is one customer's order: keep it out of search engines
      noindex: path === '/track' && new URLSearchParams(search).has('invoice'),
    };
  }
  return {
    title: STAFF_PAGES[path.startsWith('/admin') ? '/admin' : path] || PUBLIC_PAGES['/'].title,
    description: PUBLIC_PAGES['/'].description,
    canonical: null,
    noindex: true,
  };
}

// Only facts already shown on the site (footer and contact page).
export const LOCAL_BUSINESS = {
  '@context': 'https://schema.org',
  '@type': 'DryCleaningOrLaundry',
  '@id': `${SITE_URL}/#outlet`,
  name: BRAND.name,
  slogan: BRAND.tagline,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icon-512.png`,
  image: `${SITE_URL}/og-image.jpg`,
  telephone: `+${BRAND.waNumber}`,
  email: BRAND.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jl. Raya Menganti 11 No. 14',
    addressLocality: BRAND.city,
    addressCountry: 'ID',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '07:00',
      closes: '21:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Sunday',
      opens: '08:00',
      closes: '18:00',
    },
  ],
};
