import React, { useState } from 'react'
import { m as motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { MapPin, Clock, MessageCircle, Send, CheckCircle2, Phone, Truck } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { PageHero } from '@/components/layout/PageKit'
import { BRAND, waLink } from '@/lib/brand'

const WA_NUMBER = BRAND.waNumber

const HOURS = [
  { label: 'Senin sampai Sabtu', time: '07.00 – 21.00', days: [1, 2, 3, 4, 5, 6] },
  { label: 'Minggu & tanggal merah', time: '08.00 – 18.00', days: [0] },
]

const fieldClass =
  'mt-1.5 w-full rounded-xl border border-input bg-white px-4 text-base text-ink placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary'

export function ContactPage() {
  const reduceMotion = useReducedMotion()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const today = new Date().getDay()

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (!message.trim()) return

    const waText = [
      `*PESAN DARI WEBSITE EVE LAUNDRY*`,
      `------------------------------------------`,
      `Nama: *${name.trim() || 'Pelanggan'}*`,
      `No. HP: *${phone.trim() || '-'}*`,
      ``,
      `*Pesan:*`,
      message.trim(),
      `------------------------------------------`,
    ]
      .join('\n')
      .replace(/[  ]/g, ' ')
      .replace(/[︀-️]/g, '')

    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waText)}`, '_blank')
    setSubmitted(true)
  }

  const reveal = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.5, ease: 'easeOut' },
  }

  return (
    <div className="min-h-screen bg-background text-ink flex flex-col selection:bg-tag selection:text-ink">
      <Navbar />

      <main className="flex-1">
        <PageHero
          kicker="Kontak & lokasi"
          title="Mampir ke outlet, atau chat dulu."
          desc="Tanya paket, konsultasi bahan pakaian khusus, atau atur jadwal antar-jemput. Kami balas di jam buka."
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={waLink('Halo admin Eve Laundry, saya mau bertanya seputar layanan')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-tag text-ink font-bold hover:brightness-95 transition"
            >
              <MessageCircle className="w-4 h-4" />
              Chat di WhatsApp
            </a>
            <a
              href={`tel:${BRAND.phoneTel}`}
              className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-white/10 ring-1 ring-white/25 text-white font-bold hover:bg-white/20 transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4" />
              {BRAND.phoneDisplay}
            </a>
          </div>
        </PageHero>

        <section className="container mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24 grid lg:grid-cols-12 gap-8">
          {/* Outlet info */}
          <motion.div {...reveal} className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl overflow-hidden aspect-[16/10] bg-secondary">
              <img
                src="https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=900&q=80"
                alt="Meja layanan pelanggan di outlet"
                width={900}
                height={560}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="rounded-3xl bg-white border border-border p-6">
              <div className="flex gap-4">
                <span className="w-12 h-12 shrink-0 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center">
                  <MapPin className="w-6 h-6" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-ink">Alamat outlet</h2>
                  <p className="mt-1 text-[15px] text-ink">{BRAND.address}</p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${BRAND.name} ${BRAND.address}`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-block text-sm font-semibold text-primary underline underline-offset-4"
                  >
                    Buka di Google Maps
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-border p-6">
              <div className="flex gap-4">
                <span className="w-12 h-12 shrink-0 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
                  <Clock className="w-6 h-6" />
                </span>
                <div className="flex-1">
                  <h2 className="font-display text-lg font-bold text-ink">Jam buka</h2>
                  <dl className="mt-2 divide-y divide-border">
                    {HOURS.map((h) => {
                      const isToday = h.days.includes(today)
                      return (
                        <div key={h.label} className="flex justify-between gap-3 py-2 text-[15px]">
                          <dt className={isToday ? 'font-bold text-ink' : 'text-muted-foreground'}>
                            {h.label}
                            {isToday && (
                              <span className="ml-2 text-xs font-bold px-1.5 py-0.5 rounded bg-tag text-ink">
                                Hari ini
                              </span>
                            )}
                          </dt>
                          <dd className="font-bold text-ink tabular-nums whitespace-nowrap">{h.time}</dd>
                        </div>
                      )
                    })}
                  </dl>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-ink text-white p-6 flex gap-4">
              <span className="w-12 h-12 shrink-0 rounded-2xl bg-tag text-ink flex items-center justify-center">
                <Truck className="w-6 h-6" />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold">Antar-jemput</h2>
                <p className="mt-1 text-[15px] text-white/75">
                  Tersedia di sekitar Raya Menganti, Surabaya. Atur jadwalnya lewat WhatsApp.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Message form */}
          <motion.div {...reveal} className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-border shadow-[0_30px_60px_-30px_rgb(14_42_71/0.35)] overflow-hidden">
              <div className="bg-sky-50 border-b border-border px-6 sm:px-8 py-6">
                <h2 className="font-display text-2xl font-extrabold text-ink">Kirim pertanyaan</h2>
                <p className="mt-1 text-muted-foreground">
                  Pesanmu dibuka di WhatsApp, tinggal tekan kirim.
                </p>
              </div>

              <form onSubmit={handleSendMessage} className="px-6 sm:px-8 py-7 space-y-5">
                <AnimatePresence>
                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      role="status"
                      className="flex items-start gap-3 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-emerald-800"
                    >
                      <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600" />
                      <span>WhatsApp sudah terbuka dengan pesanmu. Tekan kirim di sana supaya kasir menerimanya.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="text-sm font-semibold text-ink">
                      Nama
                    </label>
                    <input
                      id="contact-name"
                      placeholder="Nama kamu"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="name"
                      className={`${fieldClass} h-12`}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="text-sm font-semibold text-ink">
                      Nomor WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="08123456789"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={`${fieldClass} h-12 tabular-nums`}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="text-sm font-semibold text-ink">
                    Pertanyaan
                  </label>
                  <textarea
                    id="contact-message"
                    placeholder="Misalnya: berapa harga cuci gorden, atau bisa jemput jam berapa?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={`${fieldClass} h-40 py-3 resize-y`}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 h-12 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Buka di WhatsApp
                </button>
              </form>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
