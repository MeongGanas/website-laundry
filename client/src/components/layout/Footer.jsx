import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { BrandMark } from '@/components/layout/Navbar';
import { BRAND, waLink } from '@/lib/brand';

const hours = [
  { day: 'Senin – Sabtu', time: '07.00 – 21.00' },
  { day: 'Minggu & tanggal merah', time: '08.00 – 18.00' },
];

export function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-5 space-y-4">
            <Link to="/" aria-label="Eve Laundry, ke beranda" className="inline-block rounded-lg">
              <BrandMark inverted />
            </Link>
            <p className="text-[15px] leading-relaxed max-w-sm">
              Fresh clothes everyday. Laundry kiloan dan satuan di Raya Menganti, Surabaya. Satu
              mesin untuk satu pelanggan, dan status cucian bisa dicek kapan saja dari nomor nota.
            </p>
            <a
              href={waLink()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 h-11 px-4 rounded-lg bg-tag text-tag-foreground text-sm font-bold hover:brightness-95 transition"
            >
              <MessageCircle className="w-4 h-4" />
              Chat outlet di WhatsApp
            </a>
          </div>

          <nav aria-label="Navigasi footer" className="md:col-span-2">
            <h2 className="text-white font-bold text-base mb-4">Halaman</h2>
            <ul className="space-y-2.5 text-[15px]">
              {[
                ['Beranda', '/'],
                ['Layanan & tarif', '/layanan'],
                ['Tentang kami', '/tentang'],
                ['Kontak', '/kontak'],
                ['Lacak cucian', '/track'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <h2 className="text-white font-bold text-base mb-4">Jam buka</h2>
              <dl className="space-y-3 text-[15px]">
                {hours.map((h) => (
                  <div key={h.day}>
                    <dt>{h.day}</dt>
                    <dd className="text-white font-semibold tabular-nums">{h.time} WIB</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h2 className="text-white font-bold text-base mb-4">Outlet</h2>
              <ul className="space-y-3 text-[15px]">
                <li className="flex gap-2.5">
                  <MapPin className="w-4 h-4 mt-1 shrink-0 text-tag" />
                  {BRAND.address}
                </li>
                <li className="flex gap-2.5">
                  <Phone className="w-4 h-4 mt-1 shrink-0 text-tag" />
                  <a href={`tel:${BRAND.phoneTel}`} className="hover:text-white tabular-nums">
                    {BRAND.phoneDisplay}
                  </a>
                </li>
                <li className="flex gap-2.5">
                  <Mail className="w-4 h-4 mt-1 shrink-0 text-tag" />
                  <a href={`mailto:${BRAND.email}`} className="hover:text-white">
                    {BRAND.email.split('@')[0]}
                    <wbr />@{BRAND.email.split('@')[1]}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-sm text-white/50">
          <p>
            © {new Date().getFullYear()} {BRAND.name}
          </p>
          <Link to="/login" className="hover:text-white transition-colors">
            Masuk staf
          </Link>
        </div>
      </div>
    </footer>
  );
}
