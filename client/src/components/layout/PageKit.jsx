import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";

const BUBBLES = [
    { s: 120, x: "-4%", y: "40%", d: 0 },
    { s: 46, x: "38%", y: "8%", d: 1.2 },
    { s: 78, x: "52%", y: "70%", d: 2.1 },
    { s: 28, x: "30%", y: "82%", d: 0.6 },
    { s: 180, x: "86%", y: "-6%", d: 1.6 },
    { s: 36, x: "94%", y: "62%", d: 2.8 },
    { s: 22, x: "14%", y: "64%", d: 3.4 },
];

export function Bubbles({ className = "" }) {
    return (
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
            {BUBBLES.map((b, i) => (
                <span
                    key={i}
                    className="bubble"
                    style={{ width: b.s, height: b.s, left: b.x, top: b.y, animationDelay: `${b.d}s` }}
                />
            ))}
        </div>
    );
}

export function SectionHeading({ id, kicker, title, desc, light = false, center = false }) {
    return (
        <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
            {kicker && (
                <p className={`inline-flex items-center gap-2 text-sm font-bold ${light ? "text-tag" : "text-primary"}`}>
                    <Sparkles className="w-4 h-4" />
                    {kicker}
                </p>
            )}
            <h2
                id={id}
                className={`mt-2 font-display text-3xl sm:text-[42px] leading-[1.1] font-extrabold ${light ? "text-white" : "text-ink"}`}
            >
                {title}
            </h2>
            {desc && <p className={`mt-4 text-lg ${light ? "text-white/75" : "text-muted-foreground"}`}>{desc}</p>}
        </div>
    );
}

/** Deep-blue bubble header used at the top of every public sub-page. */
export function PageHero({ kicker, title, desc, children, aside }) {
    const reduceMotion = useReducedMotion();
    const rise = (delay = 0) => ({
        initial: { opacity: 0, y: reduceMotion ? 0 : 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, delay, ease: "easeOut" },
    });

    return (
        <section className="px-3 sm:px-4 pt-2">
            <div className="hero-water relative overflow-hidden rounded-[28px] sm:rounded-[36px] [--hole:#0a3d62]">
                <Bubbles />
                <div
                    className={`relative container mx-auto max-w-6xl px-5 sm:px-8 pt-12 pb-14 sm:pt-16 sm:pb-20 ${
                        aside ? "grid lg:grid-cols-12 gap-12 lg:gap-10 items-center" : ""
                    }`}
                >
                    <div className={aside ? "lg:col-span-7" : "max-w-3xl"}>
                        {kicker && (
                            <motion.p
                                {...rise(0)}
                                className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/20 px-3.5 py-1.5 text-sm font-semibold text-white"
                            >
                                <Sparkles className="w-4 h-4 text-tag" />
                                {kicker}
                            </motion.p>
                        )}
                        <motion.h1
                            {...rise(0.06)}
                            className="mt-6 font-display font-extrabold text-[40px] leading-[1.02] sm:text-6xl lg:text-[68px] text-white"
                        >
                            {title}
                        </motion.h1>
                        {desc && (
                            <motion.p
                                {...rise(0.12)}
                                className="mt-5 text-lg sm:text-xl text-white/80 max-w-[36rem] leading-relaxed"
                            >
                                {desc}
                            </motion.p>
                        )}
                        {children && (
                            <motion.div {...rise(0.18)} className="mt-8">
                                {children}
                            </motion.div>
                        )}
                    </div>
                    {aside && (
                        <motion.div
                            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.15 }}
                            className="lg:col-span-5"
                        >
                            {aside}
                        </motion.div>
                    )}
                </div>
            </div>
        </section>
    );
}
