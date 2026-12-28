import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { LazyMotion, domMax, m as motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  Clock,
  WashingMachine,
  Shirt,
  Layers,
  MessageCircle,
  ChevronDown,
  ArrowRight,
  ClipboardList,
} from 'lucide-react'
import { formatRupiah } from '@/lib/format'
import api from '@/services/api'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { PageHero, SectionHeading } from '@/components/layout/PageKit'
import { waLink } from '@/lib/brand'

const WA_LINK = waLink()

const CATEGORIES = [
  { key: 'all', label: 'Semua', icon: Layers },
  { key: 'kiloan', label: 'Kiloan', icon: WashingMachine },
  { key: 'satuan', label: 'Satuan & khusus', icon: Shirt },
]

const CATEGORY_TONE = {
  kiloan: 'bg-sky-100 text-sky-800',
  satuan: 'bg-violet-100 text-violet-800',
}

const FAQ = [
  {
    q: 'Apakah cucian saya dicampur dengan cucian orang lain?',
    a: 'Tidak. Kami memakai aturan satu mesin untuk satu pelanggan. Setiap nota dicuci dan dikeringkan terpisah.',
  },
  {
    q: 'Berapa berat minimal untuk cucian kiloan?',
    a: 'Minimal 2 kg. Kalau kurang dari 2 kg, tetap dihitung 2 kg. Timbangan digital kami dikalibrasi berkala dan cucian ditimbang di depan kamu.',
  },
  {
    q: 'Bagaimana kalau hasilnya masih bernoda atau kurang rapi?',
    a: 'Kami cuci ulang gratis. Sampaikan ke kasir saat pengambilan, atau chat WhatsApp kami paling lambat 1×24 jam setelah cucian diterima.',
  },
]

function ServiceCard({ svc }) {
  return (
    <div className="h-full flex flex-col rounded-3xl bg-white border border-border p-6 hover:shadow-[0_24px_50px_-28px_rgb(14_42_71/0.45)] hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between gap-3">
        <span
          className={`capitalize text-xs font-bold px-2.5 py-1 rounded-md ${CATEGORY_TONE[svc.category] || 'bg-secondary text-ink'}`}
        >
          {svc.category}
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 tabular-nums">
          <Clock className="w-3.5 h-3.5" />
          {svc.estimated_hours} jam
        </span>
      </div>
      <h3 className="mt-5 font-display text-xl font-bold text-ink leading-snug">{svc.name}</h3>
      <p className="mt-2 text-[15px] text-muted-foreground leading-relaxed flex-1">
        {svc.description || 'Dicuci higienis dengan detergen berkualitas, lalu dilipat rapi.'}
      </p>
      <div className="mt-6 pt-5 border-t border-dashed border-border flex items-baseline justify-between gap-3">
        <span>
          <span className="font-display text-2xl font-extrabold text-primary tabular-nums">
            {formatRupiah(svc.price)}
          </span>
          <span className="text-sm text-muted-foreground"> /{svc.unit}</span>
        </span>
      </div>
    </div>
  )
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="rounded-2xl bg-white border border-border">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 text-left px-6 py-5 font-display text-lg font-bold text-ink"
      >
        {q}
        <ChevronDown className={`w-5 h-5 shrink-0 text-primary transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-muted-foreground leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// Layout animations (category pill, card grid) need the full feature set, only on this page.
export function ServicesPublicPage() {
  return (
    <LazyMotion features={domMax}>
      <ServicesContent />
    </LazyMotion>
  )
}

function ServicesContent() {
  const reduceMotion = useReducedMotion()
  const [services, setServices] = useState([])
  const [activeCategory, setActiveCategory] = useState('all')
  const [state, setState] = useState('loading')

  useEffect(() => {
    let alive = true
    api
      .get('/public/services')
      .then((res) => {
        if (!alive) return
        const list = Array.isArray(res.data) ? res.data : res.data?.data || []
        setServices(list)
        setState(list.length ? 'ready' : 'empty')
      })
      .catch(() => alive && setState('error'))
    return () => {
      alive = false
    }
  }, [])

  const countFor = (key) => (key === 'all' ? services.length : services.filter((s) => s.category === key).length)
  const filtered = services.filter((s) => activeCategory === 'all' || s.category === activeCategory)

  return (
    <div className="min-h-screen bg-background text-ink flex flex-col selection:bg-tag selection:text-ink">
      <Navbar />

      <main className="flex-1">
        <PageHero
          kicker="Layanan & tarif"
          title="Pilih paket, harga sudah jelas di depan."
          desc="Dari pakaian harian kiloan sampai bed cover, gorden, dan sepatu. Semua ditimbang di depan kamu."
        >
          <div role="tablist" aria-label="Kategori layanan" className="inline-flex flex-wrap gap-2 rounded-2xl bg-white/10 ring-1 ring-white/20 p-1.5">
            {CATEGORIES.map(({ key, label, icon: Icon }) => {
              const active = activeCategory === key
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(key)}
                  className={`relative inline-flex items-center gap-2 h-11 px-4 rounded-xl text-sm font-bold transition-colors ${
                    active ? 'text-ink' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="svc-pill"
                      className="absolute inset-0 rounded-xl bg-tag"
                      transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <Icon className="relative w-4 h-4" />
                  <span className="relative">{label}</span>
                  {state === 'ready' && (
                    <span className={`relative text-xs tabular-nums ${active ? 'text-ink/60' : 'text-white/50'}`}>
                      {countFor(key)}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </PageHero>

        <section aria-label="Daftar layanan" className="container mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
          {state === 'loading' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" aria-busy="true">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="rounded-3xl bg-white border border-border p-6 h-64">
                  <div className="h-6 w-24 rounded bg-secondary animate-pulse" />
                  <div className="mt-6 h-6 w-2/3 rounded bg-secondary animate-pulse" />
                  <div className="mt-3 h-4 w-full rounded bg-secondary animate-pulse" />
                  <div className="mt-2 h-4 w-4/5 rounded bg-secondary animate-pulse" />
                </div>
              ))}
            </div>
          )}

          {(state === 'error' || state === 'empty') && (
            <div className="max-w-lg mx-auto text-center rounded-3xl bg-white border border-border px-6 py-12">
              <span className="mx-auto w-14 h-14 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center">
                <ClipboardList className="w-7 h-7" />
              </span>
              <p className="mt-4 font-display text-xl font-bold text-ink">Daftar layanan belum bisa ditampilkan</p>
              <p className="mt-1 text-muted-foreground">
                Tanyakan paket dan harga langsung ke outlet lewat WhatsApp, atau muat ulang halaman ini.
              </p>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Tanya harga di WhatsApp
              </a>
            </div>
          )}

          {state === 'ready' && (
            <>
              {filtered.length === 0 ? (
                <p className="text-center text-muted-foreground py-12">
                  Belum ada layanan di kategori ini. Coba pilih kategori lain.
                </p>
              ) : (
                <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                  <AnimatePresence mode="popLayout">
                    {filtered.map((svc) => (
                      <motion.div
                        key={svc.id}
                        layout
                        initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ServiceCard svc={svc} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </>
          )}
        </section>

        <section aria-labelledby="faq-title" className="bg-sky-50 py-16 sm:py-24">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <SectionHeading
                id="faq-title"
                kicker="Sering ditanyakan"
                title="Sebelum kamu titip cucian"
                desc="Masih ada yang belum jelas? Chat outlet, kami balas di jam buka."
              />
              <a
                href={WA_LINK}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 h-12 px-6 rounded-xl bg-ink text-white font-bold hover:bg-ink/90 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Tanya di WhatsApp
              </a>
            </div>
            <div className="lg:col-span-7 space-y-3">
              {FAQ.map((f) => (
                <FaqItem key={f.q} {...f} />
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 py-16 sm:py-20">
          <div className="container mx-auto max-w-6xl claim-tag pl-16 pr-6 sm:pl-20 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold">Sudah titip cucian?</h2>
              <p className="mt-2 text-lg text-ink/75">Cek tahapnya pakai nomor nota atau nomor HP.</p>
            </div>
            <Link
              to="/track"
              className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-ink text-white font-bold hover:bg-ink/90 transition-colors shrink-0"
            >
              Lacak cucian
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
