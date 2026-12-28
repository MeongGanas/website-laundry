import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { SITE_URL, LOCAL_BUSINESS, getPageMeta } from './src/lib/seo.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function routeHead(route) {
  const meta = getPageMeta(route);
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
  ];
  if (meta.noindex) {
    tags.push('<meta name="robots" content="noindex" />');
  } else {
    tags.push(
      `<link rel="canonical" href="${meta.canonical}" />`,
      '<meta property="og:type" content="website" />',
      '<meta property="og:site_name" content="Eve Laundry" />',
      '<meta property="og:locale" content="id_ID" />',
      `<meta property="og:title" content="${title}" />`,
      `<meta property="og:description" content="${description}" />`,
      `<meta property="og:url" content="${meta.canonical}" />`,
      `<meta property="og:image" content="${SITE_URL}/og-image.jpg" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta property="og:image:alt" content="Logo Eve Laundry" />',
      '<meta name="twitter:card" content="summary_large_image" />',
    );
  }
  if (route === '/') {
    const json = JSON.stringify(LOCAL_BUSINESS).replace(/</g, '\\u003c');
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }
  return tags.join('\n    ');
}

// HTML file per route: each gets its own head and preloads its own page chunk, so crawlers
// and link previews see the right metadata without running JavaScript.
const HTML_ROUTES = {
  'index.html': ['/', ['src/pages/public/LandingPage.jsx']],
  'layanan.html': ['/layanan', ['src/pages/public/ServicesPublicPage.jsx']],
  'tentang.html': ['/tentang', ['src/pages/public/AboutPage.jsx']],
  'kontak.html': ['/kontak', ['src/pages/public/ContactPage.jsx']],
  'track.html': ['/track', ['src/pages/public/TrackOrderPage.jsx']],
  'login.html': ['/login', ['src/pages/auth/LoginPage.jsx']],
  'admin.html': ['/admin', ['src/components/layout/DashboardLayout.jsx']],
  // Served with status 404 for unknown URLs; the app then goes to the home page as before
  '404.html': ['/404', ['src/pages/public/LandingPage.jsx']],
};

const HEAD_MARKER = '<!-- route-head -->';

function routeHtml() {
  return [
    {
      name: 'route-html:serve',
      apply: 'serve',
      transformIndexHtml: (html) => html.replace(HEAD_MARKER, () => routeHead('/')),
    },
    {
      name: 'route-html:build',
      apply: 'build',
      enforce: 'post',
      generateBundle(_, bundle) {
        const template = String(bundle['index.html'].source);
        if (!template.includes(HEAD_MARKER)) this.error(`${HEAD_MARKER} missing in index.html`);
        const chunks = Object.values(bundle).filter((f) => f.type === 'chunk');

        const collect = (file, seen) => {
          if (seen.has(file)) return seen;
          seen.add(file);
          bundle[file]?.imports?.forEach((dep) => collect(dep, seen));
          return seen;
        };

        // Fonts used above the fold on every page
        const fonts = ['bricolage-grotesque-latin-opsz-normal', 'figtree-latin-wght-normal'].map(
          (name) => {
            const file = Object.keys(bundle).find((f) => f.includes(`/${name}-`));
            if (!file) this.error(`Font not found: ${name}`);
            return `<link rel="preload" as="font" type="font/woff2" crossorigin href="/${file}">`;
          },
        );

        for (const [fileName, [route, modules]] of Object.entries(HTML_ROUTES)) {
          const files = new Set();
          for (const id of modules) {
            const chunk = chunks.find((c) => c.facadeModuleId?.replace(/\\/g, '/').endsWith(id));
            if (!chunk) this.error(`No chunk found for ${id}`);
            collect(chunk.fileName, files);
          }
          const preloads = [...files]
            .filter((file) => !template.includes(file))
            .map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`);
          const source = template
            .replace(HEAD_MARKER, () => routeHead(route))
            .replace('</head>', () => `  ${[...fonts, ...preloads].join('\n    ')}\n  </head>`);
          if (fileName === 'index.html') bundle['index.html'].source = source;
          else this.emitFile({ type: 'asset', fileName, source });
        }
      },
    },
  ];
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), routeHtml()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          // Framework code changes rarely: its own file stays cached across deploys
          groups: [
            {
              name: 'react',
              test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/,
            },
            // One file instead of dozens of tiny per-icon chunks
            { name: 'icons', test: /node_modules[\\/]lucide-react[\\/]/ },
          ],
        },
      },
    },
  },
});
