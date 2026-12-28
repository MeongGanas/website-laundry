import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { m as motion, useReducedMotion } from "framer-motion";
import {
    Search,
    ShieldCheck,
    Clock,
    Sparkles,
    RotateCcw,
    MessageCircle,
    ArrowRight,
    Star,
    ClipboardList,
    WashingMachine,
    Wind,
    Shirt,
    PackageCheck,
    Quote,
    MapPin,
    Truck,
} from "lucide-react";
import { formatRupiah } from "@/lib/format";
import api from "@/services/api";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Bubbles, SectionHeading } from "@/components/layout/PageKit";
import { waLink } from "@/lib/brand";

const WA_LINK = waLink();
const DEMO_INVOICES = ["TRX-20261007-0001", "TRX-20261007-0002"];

const IMG = {
    folded: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=900&q=80",
    bedding: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=700&q=80",
    shoes: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=700&q=80",
};

// The hero frame is 4:5, so ask for that crop instead of a landscape photo that gets cut off.
const heroSrc = (w) =>
    `https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=${w}&h=${w * 1.25}&q=80`;
const FOLDED_THUMB =
    "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=300&h=300&q=80";

// Same stages the tracking page and the cashier board use.
const JOURNEY = [
    { label: "Baru masuk", desc: "Ditimbang, nota langsung dikirim ke WhatsApp.", icon: ClipboardList, tone: "bg-sky-100 text-sky-700" },
    { label: "Dicuci", desc: "Masuk mesin sendiri, tidak dicampur.", icon: WashingMachine, tone: "bg-blue-100 text-blue-700" },
    { label: "Dikeringkan", desc: "Kering tuntas, tidak bau apek.", icon: Wind, tone: "bg-cyan-100 text-cyan-700" },
    { label: "Disetrika & dikemas", desc: "Setrika uap, dilipat, dibungkus.", icon: Shirt, tone: "bg-violet-100 text-violet-700" },
    { label: "Siap diambil", desc: "Ambil di outlet atau minta diantar.", icon: PackageCheck, tone: "bg-tag text-ink" },
];

const SCENTS = [
    { name: "Lavender", dot: "bg-violet-400" },
    { name: "Akasia", dot: "bg-yellow-400" },
    { name: "Ocean Fresh", dot: "bg-cyan-400" },
    { name: "Snappy", dot: "bg-lime-400" },
    { name: "Sakura", dot: "bg-pink-400" },
];

const PROMISES = [
    { icon: ShieldCheck, title: "Satu mesin, satu pelanggan", desc: "Pakaianmu tidak pernah dicuci bareng milik orang lain.", tone: "bg-emerald-100 text-emerald-700" },
    { icon: Sparkles, title: "Pilih sendiri parfumnya", desc: "Lima aroma, wangi tahan sampai seminggu di lemari.", tone: "bg-violet-100 text-violet-700" },
    { icon: Clock, title: "Kilat 6 jam", desc: "Untuk kemeja kantor besok pagi atau baju acara mendadak.", tone: "bg-amber-100 text-amber-700" },
    { icon: RotateCcw, title: "Cuci ulang gratis", desc: "Masih ada noda atau kurang wangi? Bawa balik, kami ulang.", tone: "bg-sky-100 text-sky-700" },
];

const TESTIMONIALS = [
    { quote: "Nggak perlu nebak baju udah selesai atau belum, tinggal cek nota dari HP. Wangi Lavender-nya juara.", name: "Maya Anggraini", role: "Ibu rumah tangga", tone: "bg-violet-200 text-violet-800" },
    { quote: "Paket kilat 6 jam nolong banget waktu ada acara kantor mendadak. Kemeja putih rapi, lipatannya presisi.", name: "Hendra Wijaya", role: "Karyawan swasta", tone: "bg-sky-200 text-sky-800" },
    { quote: "Bed cover king size sama sneaker bersih tanpa bau apek. Nota langsung masuk WhatsApp.", name: "Dini Pratiwi", role: "Mahasiswi", tone: "bg-amber-200 text-amber-800" },
];

// Mirrors the opening hours in the footer.
function getOpenStatus(now = new Date()) {
    const hoursFor = (d) => (d === 0 ? [8, 18] : [7, 21]);
    const [open, close] = hoursFor(now.getDay());
    const h = now.getHours() + now.getMinutes() / 60;
    const pad = (n) => `${String(n).padStart(2, "0")}.00`;
    if (h < open) return { isOpen: false, text: `Buka hari ini pukul ${pad(open)}` };
    if (h < close) return { isOpen: true, text: `Buka sekarang, sampai ${pad(close)} WIB` };
    const [nextOpen] = hoursFor((now.getDay() + 1) % 7);
    return { isOpen: false, text: `Sudah tutup, buka besok pukul ${pad(nextOpen)}` };
}

function TrackTicket() {
    const [query, setQuery] = useState("");
    const navigate = useNavigate();

    const go = (invoice) => navigate(`/track?invoice=${encodeURIComponent(invoice)}`);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!query.trim()) return;
        go(query.trim());
    };

    return (
        <div className="max-w-xl">
            <form
                onSubmit={handleSubmit}
                className="claim-tag flex flex-col sm:flex-row sm:items-stretch shadow-[0_24px_50px_-20px_rgb(0_0_0/0.55)] rotate-[-1deg] hover:rotate-0 transition-transform duration-300"
            >
                <div className="flex-1 pl-14 pr-4 pt-4 pb-3 sm:py-4">
                    <label htmlFor="track-query" className="block text-sm font-bold mb-1.5">
                        Lacak cucian kamu
                    </label>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/50" />
                        <input
                            id="track-query"
                            type="text"
                            autoComplete="off"
                            placeholder="No. nota atau no. HP"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="w-full h-12 pl-9 pr-3 rounded-lg bg-white text-ink text-base font-medium placeholder:text-ink/45 border border-ink/15 focus:outline-none focus:ring-2 focus:ring-ink"
                        />
                    </div>
                </div>
                <div className="sm:flex sm:items-end px-4 pb-4 pt-3 sm:pt-4 sm:pl-4 ml-14 sm:ml-0 border-t-2 sm:border-t-0 sm:border-l-2 border-dashed border-ink/30">
                    <button
                        type="submit"
                        className="w-full sm:w-auto h-12 px-6 rounded-lg bg-ink text-white font-bold text-base inline-flex items-center justify-center gap-2 hover:bg-ink/90 transition-colors"
                    >
                        Cek status
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </form>

            <p className="mt-5 text-sm text-white/70 flex flex-wrap items-center gap-x-2 gap-y-2">
                <span>Coba nota contoh:</span>
                {DEMO_INVOICES.map((inv) => (
                    <button
                        key={inv}
                        type="button"
                        onClick={() => go(inv)}
                        className="font-mono text-[13px] font-medium text-white px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 ring-1 ring-white/20 transition-colors"
                    >
                        {inv}
                    </button>
                ))}
            </p>
        </div>
    );
}

function HeroVisual({ reduceMotion }) {
    return (
        <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="relative rounded-[28px] overflow-hidden aspect-[4/5] ring-8 ring-white/10 shadow-2xl">
                <img
                    src={heroSrc(800)}
                    srcSet={[480, 640, 800].map((w) => `${heroSrc(w)} ${w}w`).join(", ")}
                    sizes="(min-width: 640px) 448px, calc(100vw - 64px)"
                    alt="Deretan mesin cuci di outlet laundry"
                    width={1000}
                    height={1250}
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04345f]/70 via-transparent to-transparent" />
            </div>

            {/* Small photo of the finished result */}
            <div className="hidden sm:block absolute -left-10 top-10 w-36 rounded-2xl overflow-hidden ring-4 ring-white shadow-xl rotate-[-6deg]">
                <img src={FOLDED_THUMB} alt="" width={300} height={300} loading="lazy" className="w-full aspect-square object-cover" />
            </div>

            {/* Sample nota card */}
            <motion.div
                initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute left-4 right-4 sm:left-auto sm:-right-6 bottom-5 sm:w-72 bg-white rounded-2xl p-4 shadow-[0_24px_50px_-20px_rgb(0_0_0/0.6)]"
            >
                <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-cyan-100 text-cyan-700 flex items-center justify-center">
                        <Wind className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                        <p className="font-display text-base font-bold text-ink leading-tight">Sedang dikeringkan</p>
                        <p className="font-mono text-xs text-muted-foreground truncate">TRX-20261007-0001</p>
                    </div>
                </div>
                <div className="mt-3 grid grid-cols-5 gap-1" aria-hidden="true">
                    {JOURNEY.map((step, i) => (
                        <motion.span
                            key={step.label}
                            className="h-1.5 rounded-full"
                            initial={{ backgroundColor: "hsl(200 30% 90%)" }}
                            animate={{ backgroundColor: i < 3 ? "hsl(209 85% 38%)" : "hsl(200 30% 90%)" }}
                            transition={reduceMotion ? { duration: 0 } : { delay: 0.9 + i * 0.25, duration: 0.3 }}
                        />
                    ))}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                    Tahap 3 dari 5, perkiraan siap besok 10.00
                </p>
            </motion.div>

            {/* WhatsApp notification chip */}
            <motion.div
                initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1, duration: 0.4 }}
                className="absolute -top-4 right-4 sm:-right-4 flex items-center gap-2 bg-white rounded-full pl-1.5 pr-4 py-1.5 shadow-xl"
            >
                <span className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                    <MessageCircle className="w-4 h-4" />
                </span>
                <span className="text-sm font-semibold text-ink">Nota terkirim ke WA</span>
            </motion.div>
        </div>
    );
}

function ScentStrip() {
    const items = [...SCENTS, ...SCENTS, ...SCENTS, ...SCENTS];
    return (
        <section aria-label="Pilihan aroma parfum" className="bg-tag py-4 overflow-hidden">
            <div className="marquee flex w-max gap-4">
                {items.map((s, i) => (
                    <span
                        key={i}
                        aria-hidden={i >= SCENTS.length ? "true" : undefined}
                        className="flex items-center gap-3 font-display text-xl sm:text-2xl font-bold text-ink whitespace-nowrap"
                    >
                        <span className={`w-4 h-4 rounded-full ring-2 ring-ink/20 ${s.dot}`} />
                        {s.name}
                        <Sparkles className="w-5 h-5 text-ink/40 ml-2" aria-hidden="true" />
                    </span>
                ))}
            </div>
        </section>
    );
}

function PriceBoard() {
    const [services, setServices] = useState([]);
    const [state, setState] = useState("loading");

    useEffect(() => {
        let alive = true;
        api.get("/public/services")
            .then((res) => {
                if (!alive) return;
                const list = Array.isArray(res.data) ? res.data : res.data?.data || [];
                setServices(list.slice(0, 6));
                setState(list.length ? "ready" : "empty");
            })
            .catch(() => alive && setState("error"));
        return () => {
            alive = false;
        };
    }, []);

    if (state === "loading") {
        return (
            <ul className="divide-y divide-border" aria-busy="true">
                {Array.from({ length: 5 }).map((_, i) => (
                    <li key={i} className="px-6 py-5">
                        <div className="h-5 w-2/3 rounded bg-secondary animate-pulse" />
                        <div className="mt-2 h-4 w-1/3 rounded bg-secondary animate-pulse" />
                    </li>
                ))}
            </ul>
        );
    }

    if (state !== "ready") {
        return (
            <div className="px-6 py-12 text-center">
                <span className="mx-auto w-14 h-14 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center">
                    <ClipboardList className="w-7 h-7" />
                </span>
                <p className="mt-4 font-display text-lg font-bold text-ink">Daftar tarif belum bisa ditampilkan</p>
                <p className="mt-1 text-muted-foreground max-w-sm mx-auto">
                    Tanyakan harga langsung ke outlet lewat WhatsApp, atau muat ulang halaman ini.
                </p>
                <a
                    href={WA_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors"
                >
                    <MessageCircle className="w-4 h-4" />
                    Tanya tarif di WhatsApp
                </a>
            </div>
        );
    }

    return (
        <ul className="divide-y divide-border">
            {services.map((svc) => (
                <li key={svc.id} className="group px-6 py-5 hover:bg-sky-50/60 transition-colors">
                    <div className="flex items-baseline gap-3">
                        <span className="font-display text-lg font-bold text-ink">{svc.name}</span>
                        <span className="price-leader" aria-hidden="true" />
                        <span className="text-lg font-extrabold text-primary tabular-nums whitespace-nowrap">
                            {formatRupiah(svc.price)}
                            <span className="text-sm font-medium text-muted-foreground"> /{svc.unit}</span>
                        </span>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                        <span className="capitalize text-xs font-bold px-2 py-0.5 rounded-md bg-sky-100 text-sky-800">
                            {svc.category}
                        </span>
                        <span className="inline-flex items-center gap-1 tabular-nums text-xs font-semibold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800">
                            <Clock className="w-3 h-3" />
                            {svc.estimated_hours} jam
                        </span>
                        {svc.description && <span className="basis-full mt-0.5">{svc.description}</span>}
                    </div>
                </li>
            ))}
        </ul>
    );
}

export function LandingPage() {
    const reduceMotion = useReducedMotion();
    const openStatus = getOpenStatus();

    const rise = (delay = 0) => ({
        initial: { opacity: 0, y: reduceMotion ? 0 : 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, delay, ease: "easeOut" },
    });

    const reveal = {
        initial: { opacity: 0, y: reduceMotion ? 0 : 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { duration: 0.5, ease: "easeOut" },
    };

    return (
        <div className="min-h-screen bg-background text-ink flex flex-col selection:bg-tag selection:text-ink">
            <Navbar />

            <main className="flex-1">
                {/* Hero */}
                <section className="px-3 sm:px-4 pt-2">
                    <div className="hero-water relative overflow-hidden rounded-[28px] sm:rounded-[36px] [--hole:#064c8d]">
                        <Bubbles />
                        <div className="relative container mx-auto max-w-6xl px-5 sm:px-8 pt-12 pb-14 sm:pt-16 sm:pb-20 grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
                            <div className="lg:col-span-7">
                                <motion.p
                                    {...rise(0)}
                                    className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/20 px-3.5 py-1.5 text-sm font-semibold text-white"
                                >
                                    <span className="relative flex w-2.5 h-2.5">
                                        {openStatus.isOpen && (
                                            <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
                                        )}
                                        <span
                                            className={`relative w-2.5 h-2.5 rounded-full ${openStatus.isOpen ? "bg-emerald-400" : "bg-amber-400"}`}
                                        />
                                    </span>
                                    {openStatus.text}
                                </motion.p>
                                <motion.h1
                                    {...rise(0.06)}
                                    className="mt-6 font-display font-extrabold text-[44px] leading-[1] sm:text-6xl lg:text-[76px] text-white"
                                >
                                    Titip cucian,
                                    <br />
                                    pantau dari nota.
                                </motion.h1>
                                <motion.p
                                    {...rise(0.14)}
                                    className="mt-6 text-lg sm:text-xl text-white/80 max-w-[34rem] leading-relaxed"
                                >
                                    Laundry kiloan dan satuan dengan satu mesin untuk satu pelanggan. Cek status
                                    cucianmu kapan saja, dari mana saja.
                                </motion.p>
                                <motion.div {...rise(0.22)} className="mt-9">
                                    <TrackTicket />
                                </motion.div>
                            </div>

                            <motion.div
                                initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.7, delay: 0.15 }}
                                className="lg:col-span-5 pt-4 lg:pt-0"
                            >
                                <HeroVisual reduceMotion={reduceMotion} />
                            </motion.div>
                        </div>

                        {/* Fact strip */}
                        <div className="relative border-t border-white/10 bg-white/5">
                            <dl className="container mx-auto max-w-6xl px-5 sm:px-8 py-6 grid grid-cols-3 gap-4 text-white">
                                {[
                                    ["1:1", "satu mesin per pelanggan"],
                                    ["6 jam", "paket kilat tercepat"],
                                    ["5 aroma", "parfum bebas pilih"],
                                ].map(([big, small]) => (
                                    <div key={big} className="sm:flex sm:items-center sm:gap-3">
                                        <dt className="font-display text-xl sm:text-3xl font-extrabold text-tag whitespace-nowrap">{big}</dt>
                                        <dd className="text-xs sm:text-sm text-white/70 leading-snug">{small}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </div>
                </section>

                <div className="mt-6">
                    <ScentStrip />
                </div>

                {/* Journey */}
                <section aria-labelledby="journey-title" className="py-20 sm:py-28">
                    <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
                        <motion.div {...reveal}>
                            <SectionHeading
                                id="journey-title"
                                kicker="Cara kerjanya"
                                title="Lima tahap yang bisa kamu pantau"
                                desc="Kasir memperbarui status setiap kali cucianmu pindah tahap. Kamu cukup buka halaman lacak."
                                center
                            />
                        </motion.div>

                        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                            {JOURNEY.map((step, i) => {
                                const Icon = step.icon;
                                const last = i === JOURNEY.length - 1;
                                return (
                                    <motion.li
                                        key={step.label}
                                        {...reveal}
                                        transition={{ ...reveal.transition, delay: reduceMotion ? 0 : i * 0.08 }}
                                        className={`relative rounded-3xl p-6 ${
                                            last ? "bg-ink text-white" : "bg-white border border-border"
                                        }`}
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className={`w-12 h-12 rounded-2xl flex items-center justify-center ${step.tone}`}>
                                                <Icon className="w-6 h-6" />
                                            </span>
                                            <span
                                                className={`font-display text-4xl font-extrabold ${last ? "text-white/15" : "text-ink/10"}`}
                                            >
                                                {i + 1}
                                            </span>
                                        </div>
                                        <h3 className={`mt-6 font-display text-lg font-bold ${last ? "text-white" : "text-ink"}`}>
                                            {step.label}
                                        </h3>
                                        <p className={`mt-1 text-[15px] leading-relaxed ${last ? "text-white/75" : "text-muted-foreground"}`}>
                                            {step.desc}
                                        </p>
                                        {!last && (
                                            <ArrowRight
                                                aria-hidden="true"
                                                className="hidden lg:block absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 w-7 h-7 p-1.5 rounded-full bg-tag text-ink"
                                            />
                                        )}
                                    </motion.li>
                                );
                            })}
                        </ol>
                    </div>
                </section>

                {/* Price board */}
                <section aria-labelledby="price-title" className="py-20 sm:py-28 bg-sky-50 relative overflow-hidden">
                    <div className="container mx-auto px-4 sm:px-6 max-w-6xl grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                        <motion.div {...reveal} className="lg:col-span-5 lg:sticky lg:top-24">
                            <SectionHeading
                                id="price-title"
                                kicker="Tarif transparan"
                                title="Harga jelas, hasil terjamin"
                                desc="Cucian ditimbang di depan kamu, dan harga di nota sama persis dengan yang tertulis di sini."
                            />
                            <ul className="mt-10 space-y-5">
                                {PROMISES.map(({ icon: Icon, title, desc, tone }) => (
                                    <li key={title} className="flex gap-4">
                                        <span className={`w-11 h-11 shrink-0 rounded-2xl flex items-center justify-center ${tone}`}>
                                            <Icon className="w-5 h-5" />
                                        </span>
                                        <div>
                                            <div className="font-display font-bold text-ink">{title}</div>
                                            <div className="text-[15px] text-muted-foreground leading-relaxed">{desc}</div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            {...reveal}
                            className="lg:col-span-7 bg-white rounded-3xl shadow-[0_30px_60px_-30px_rgb(14_42_71/0.35)] overflow-hidden"
                        >
                            <div className="bg-ink text-white px-6 py-5 flex items-center justify-between gap-4">
                                <div>
                                    <p className="font-display text-xl font-bold">Papan tarif</p>
                                    <p className="text-sm text-white/60">Layanan paling sering dipesan</p>
                                </div>
                                <span className="w-11 h-11 rounded-xl bg-tag text-ink flex items-center justify-center">
                                    <WashingMachine className="w-6 h-6" />
                                </span>
                            </div>
                            <PriceBoard />
                            <Link
                                to="/layanan"
                                className="flex items-center justify-center gap-2 px-6 py-4 bg-secondary/60 font-bold text-primary hover:bg-secondary transition-colors"
                            >
                                Lihat semua layanan dan tarif
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </motion.div>
                    </div>
                </section>

                {/* Specialties bento */}
                <section aria-labelledby="care-title" className="py-20 sm:py-28">
                    <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
                        <motion.div {...reveal}>
                            <SectionHeading
                                id="care-title"
                                kicker="Bukan cuma baju"
                                title="Dari kemeja kerja sampai sneaker kesayangan"
                            />
                        </motion.div>

                        <div className="mt-12 grid md:grid-cols-2 md:grid-rows-2 gap-4 md:h-[560px]">
                            {[
                                { img: IMG.folded, title: "Setrika uap", desc: "Bebas kusut tanpa merusak serat kain halus.", big: true, alt: "Pakaian terlipat rapi setelah disetrika uap" },
                                { img: IMG.bedding, title: "Bed cover & selimut", desc: "Dicuci dalam, tungau dan debu terangkat.", alt: "Kamar dengan bed cover dan selimut bersih" },
                                { img: IMG.shoes, title: "Sepatu & sneaker", desc: "Disikat manual, aman untuk kanvas, kulit, dan mesh.", alt: "Sneaker putih yang sudah dibersihkan" },
                            ].map((c) => (
                                <motion.figure
                                    key={c.title}
                                    {...reveal}
                                    className={`group relative overflow-hidden rounded-3xl min-h-[260px] ${c.big ? "md:row-span-2" : ""}`}
                                >
                                    <img
                                        src={c.img}
                                        alt={c.alt}
                                        loading="lazy"
                                        decoding="async"
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#04345f]/85 via-[#04345f]/20 to-transparent" />
                                    <figcaption className="absolute left-0 right-0 bottom-0 p-6 sm:p-7 text-white">
                                        <span className={`block font-display font-extrabold ${c.big ? "text-3xl" : "text-2xl"}`}>
                                            {c.title}
                                        </span>
                                        <span className="block mt-1 text-white/80 max-w-sm">{c.desc}</span>
                                    </figcaption>
                                </motion.figure>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Testimonials */}
                <section aria-labelledby="reviews-title" className="px-3 sm:px-4">
                    <div className="hero-water relative overflow-hidden rounded-[28px] sm:rounded-[36px] py-20 sm:py-24">
                        <Bubbles className="opacity-60" />
                        <div className="relative container mx-auto px-5 sm:px-8 max-w-6xl">
                            <motion.div {...reveal}>
                                <SectionHeading
                                    id="reviews-title"
                                    kicker="Ulasan pelanggan"
                                    title="Kata pelanggan tetap kami"
                                    light
                                    center
                                />
                            </motion.div>
                            <div className="mt-12 grid md:grid-cols-3 gap-5">
                                {TESTIMONIALS.map((t, i) => (
                                    <motion.figure
                                        key={t.name}
                                        {...reveal}
                                        transition={{ ...reveal.transition, delay: reduceMotion ? 0 : i * 0.1 }}
                                        className={`relative rounded-3xl bg-white p-7 shadow-xl ${i === 1 ? "md:-translate-y-4" : ""}`}
                                    >
                                        <Quote className="absolute right-6 top-6 w-10 h-10 text-sky-100" aria-hidden="true" />
                                        <div className="flex gap-0.5 text-amber-400" role="img" aria-label="Rating 5 dari 5">
                                            {Array.from({ length: 5 }).map((_, k) => (
                                                <Star key={k} className="w-4 h-4 fill-current" aria-hidden="true" />
                                            ))}
                                        </div>
                                        <blockquote className="relative mt-4 text-[17px] text-ink leading-relaxed">
                                            “{t.quote}”
                                        </blockquote>
                                        <figcaption className="mt-6 flex items-center gap-3">
                                            <span
                                                className={`w-11 h-11 rounded-full flex items-center justify-center font-display font-bold ${t.tone}`}
                                                aria-hidden="true"
                                            >
                                                {t.name
                                                    .split(" ")
                                                    .map((w) => w[0])
                                                    .join("")}
                                            </span>
                                            <span>
                                                <span className="block font-bold text-ink">{t.name}</span>
                                                <span className="block text-sm text-muted-foreground">{t.role}</span>
                                            </span>
                                        </figcaption>
                                    </motion.figure>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="px-4 sm:px-6 py-20 sm:py-28">
                    <motion.div
                        {...reveal}
                        className="container mx-auto max-w-6xl claim-tag overflow-hidden grid md:grid-cols-12 items-center"
                    >
                        <div className="md:col-span-7 pl-16 pr-6 sm:pl-20 py-10 sm:py-14">
                            <h2 className="font-display text-3xl sm:text-[44px] leading-[1.05] font-extrabold">
                                Cucian numpuk? Kami jemput ke rumah.
                            </h2>
                            <p className="mt-3 text-lg text-ink/75 max-w-md">
                                Chat outlet untuk atur jadwal antar-jemput di sekitar Raya Menganti, Surabaya.
                            </p>
                            <div className="mt-7 flex flex-col sm:flex-row gap-3">
                                <a
                                    href={WA_LINK}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-ink text-white font-bold hover:bg-ink/90 transition-colors"
                                >
                                    <MessageCircle className="w-4 h-4" />
                                    Chat di WhatsApp
                                </a>
                                <Link
                                    to="/kontak"
                                    className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-white/60 font-bold hover:bg-white transition-colors"
                                >
                                    <MapPin className="w-4 h-4" />
                                    Lihat lokasi outlet
                                </Link>
                            </div>
                        </div>
                        <div className="hidden md:flex md:col-span-5 h-full items-center justify-center p-10 relative">
                            <div className="relative">
                                <span className="absolute inset-0 -m-6 rounded-full bg-white/40" aria-hidden="true" />
                                <span className="relative w-40 h-40 rounded-full bg-ink text-tag flex items-center justify-center shadow-2xl">
                                    <Truck className="w-20 h-20" strokeWidth={1.6} />
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
