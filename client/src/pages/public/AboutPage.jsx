import React from 'react'
import { Link } from 'react-router-dom'
import { m as motion, useReducedMotion } from 'framer-motion'
import {
  ShieldCheck,
  Clock,
  Droplets,
  RotateCcw,
  ArrowRight,
  Scale,
  ListFilter,
  WashingMachine,
  Wind,
  Shirt,
  PackageCheck,
} from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { PageHero, SectionHeading, Bubbles } from '@/components/layout/PageKit'

const IMG = {
  machines: 'https://images.unsplash.com/photo-1521656693074-0ef32e80a5d5?auto=format&fit=crop&w=900&q=80',
  folded: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=320&h=320&q=80',
}

const PILLARS = [
  { icon: ShieldCheck, title: 'Satu mesin, satu pelanggan', desc: 'Pakaianmu tidak pernah dicampur dengan cucian orang lain.', tone: 'bg-emerald-100 text-emerald-700' },
  { icon: Droplets, title: 'Detergen ramah serat', desc: 'Formula lembut di kain, dengan pewangi yang tahan berhari-hari.', tone: 'bg-sky-100 text-sky-700' },
  { icon: Clock, title: 'Tepat waktu', desc: 'Perkiraan selesai tercatat di nota dan dipantau lewat sistem.', tone: 'bg-amber-100 text-amber-700' },
  { icon: RotateCcw, title: 'Cuci ulang gratis', desc: 'Kalau belum wangi atau masih ada noda, kami ulang tanpa biaya.', tone: 'bg-violet-100 text-violet-700' },
]

const STEPS = [
  { icon: Scale, title: 'Terima & timbang', desc: 'Pakaian diperiksa, ditimbang di depan kamu, dan aroma parfum dicatat.' },
  { icon: ListFilter, title: 'Pilah', desc: 'Bahan sensitif dipisah dan noda membandel dibersihkan lebih dulu.' },
  { icon: WashingMachine, title: 'Cuci terpisah', desc: 'Satu mesin per nota, dengan detergen antibakteri dan air tersaring.' },
  { icon: Wind, title: 'Keringkan', desc: 'Dikeringkan mesin dengan suhu terkontrol, tidak dijemur di luar.' },
  { icon: Shirt, title: 'Setrika uap', desc: 'Uap bertekanan tinggi membuat kain licin tanpa merusak serat.' },
  { icon: PackageCheck, title: 'Kemas & kabari', desc: 'Dibungkus rapi, lalu status di nota berubah jadi siap diambil.' },
]

export function AboutPage() {
  const reduceMotion = useReducedMotion()
  const reveal = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.5, ease: 'easeOut' },
  }

  return (
    <div className="min-h-screen bg-background text-ink flex flex-col selection:bg-tag selection:text-ink">
      <Navbar />

      <main className="flex-1">
        <PageHero
          kicker="Tentang kami"
          title="Eve Laundry, cucian yang bisa kamu pantau sendiri."
          desc="Kami berdiri untuk satu hal sederhana: cucianmu diperlakukan dengan bersih, terpisah, dan jujur soal waktunya."
          aside={
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="rounded-[28px] overflow-hidden aspect-[4/3] lg:aspect-[4/5] ring-8 ring-white/10 shadow-2xl">
                <img
                  src={IMG.machines}
                  alt="Deretan mesin cuci di outlet"
                  width={900}
                  height={1100}
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden sm:block absolute -left-8 -bottom-6 w-40 rounded-2xl overflow-hidden ring-4 ring-white shadow-xl rotate-[-5deg]">
                <img src={IMG.folded} alt="" width={300} height={300} loading="lazy" className="w-full aspect-square object-cover" />
              </div>
            </div>
          }
        />

        {/* Story */}
        <section className="container mx-auto max-w-6xl px-4 sm:px-6 py-20 sm:py-28 grid lg:grid-cols-12 gap-10 lg:gap-14">
          <motion.div {...reveal} className="lg:col-span-5">
            <SectionHeading kicker="Cerita kami" title="Bersih itu soal kebiasaan, bukan janji." />
          </motion.div>
          <motion.div {...reveal} className="lg:col-span-7 space-y-5 text-lg text-muted-foreground leading-relaxed">
            <p>
              Pakaian adalah bagian dari rasa percaya diri sehari-hari. Karena itu setiap helai kami perlakukan dengan
              cermat, dari saat ditimbang sampai dibungkus.
            </p>
            <p>
              Setiap titipan dapat nomor nota. Dengan nomor itu kamu bisa melihat kapan cucianmu sedang dicuci,
              dikeringkan, atau sudah siap diambil, tanpa perlu telepon ke outlet.
            </p>
            <Link
              to="/layanan"
              className="inline-flex items-center gap-2 h-12 px-6 rounded-xl bg-ink text-white text-base font-bold hover:bg-ink/90 transition-colors"
            >
              Lihat layanan dan tarif
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </section>

        {/* Pillars */}
        <section aria-labelledby="pillars-title" className="bg-sky-50 py-20 sm:py-28">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div {...reveal}>
              <SectionHeading id="pillars-title" kicker="Yang kami pegang" title="Empat komitmen di setiap nota" center />
            </motion.div>
            <ul className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PILLARS.map(({ icon: Icon, title, desc, tone }, i) => (
                <motion.li
                  key={title}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: reduceMotion ? 0 : i * 0.08 }}
                  className="rounded-3xl bg-white border border-border p-6"
                >
                  <span className={`w-12 h-12 rounded-2xl flex items-center justify-center ${tone}`}>
                    <Icon className="w-6 h-6" />
                  </span>
                  <div className="mt-5 font-display text-lg font-bold text-ink">{title}</div>
                  <div className="mt-1 text-[15px] text-muted-foreground leading-relaxed">{desc}</div>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        {/* Process */}
        <section aria-labelledby="process-title" className="px-3 sm:px-4 py-16 sm:py-20">
          <div className="hero-water relative overflow-hidden rounded-[28px] sm:rounded-[36px] py-16 sm:py-24">
            <Bubbles className="opacity-60" />
            <div className="relative container mx-auto max-w-6xl px-5 sm:px-8">
              <motion.div {...reveal}>
                <SectionHeading
                  id="process-title"
                  kicker="Cara kami bekerja"
                  title="Enam langkah dari kotor sampai wangi"
                  light
                />
              </motion.div>
              <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {STEPS.map(({ icon: Icon, title, desc }, i) => (
                  <motion.li
                    key={title}
                    {...reveal}
                    transition={{ ...reveal.transition, delay: reduceMotion ? 0 : i * 0.06 }}
                    className="rounded-3xl bg-white/[0.07] ring-1 ring-white/15 p-6 text-white"
                  >
                    <div className="flex items-center justify-between">
                      <span className="w-12 h-12 rounded-2xl bg-tag text-ink flex items-center justify-center">
                        <Icon className="w-6 h-6" />
                      </span>
                      <span className="font-display text-4xl font-extrabold text-white/15 tabular-nums">{i + 1}</span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold">{title}</h3>
                    <p className="mt-1 text-[15px] text-white/75 leading-relaxed">{desc}</p>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
