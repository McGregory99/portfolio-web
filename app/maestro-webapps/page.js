"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
    Check, X, Plus, ArrowRight, Play,
    Terminal, Sparkle, Users, CloudArrowUp,
    BookOpen, Hammer, RocketLaunch, ArrowsClockwise,
    ArrowUpRight, ArrowDownRight, ArrowDownLeft, ArrowUpLeft,
    Brain, Wrench, Plugs, Layout, Database,
} from "@phosphor-icons/react/dist/ssr";
import {
    CHECKOUT_URL, PRICE, PRICE_NOTE, GUARANTEE_DAYS, modules, lessonCount,
    forYou, notForYou, includes, technologies, testimonials, faq,
    timeline, comparison, flywheel, steps,
} from "../lib/curso";

const EASE = [0.16, 1, 0.3, 1];
const display = { fontFamily: "var(--font-playfair)" };
const mono = { fontFamily: "var(--font-ibm-mono)" };

/* Reveal al entrar en viewport. Una vez, y respeta prefers-reduced-motion. */
function Reveal({ children, delay = 0, className = "" }) {
    const reduce = useReducedMotion();
    return (
        <motion.div
            className={className}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay, ease: EASE }}
        >
            {children}
        </motion.div>
    );
}

/* Una sola etiqueta de compra en toda la pagina. Los CTA intermedios
   llevan al bloque de precio, como en la referencia; el del precio, a Gumroad. */
function BuyButton({ href = "#precio", className = "" }) {
    const reduce = useReducedMotion();
    return (
        <motion.a
            href={href}
            className={`inline-flex items-center justify-center gap-2 whitespace-nowrap px-7 py-3.5 rounded-lg bg-accent text-background text-sm font-bold tracking-wide shadow-[0_8px_24px_-8px_rgba(87,179,234,0.45)] ${className}`}
            whileHover={reduce ? undefined : { y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
            Comprar el curso <ArrowRight size={16} weight="bold" />
        </motion.a>
    );
}

function Price({ value = PRICE, note = PRICE_NOTE, align = "left" }) {
    return (
        <p className={`flex items-baseline gap-2 ${align === "center" ? "justify-center" : ""}`}>
            <span className="text-5xl font-black text-foreground leading-none" style={display}>{value}</span>
            <span className="text-xs tracking-widest uppercase text-muted">{note}</span>
        </p>
    );
}

/* Pregunta desplegable del FAQ. Entrada 220ms, salida 180ms. */
function Faq({ q, a }) {
    const [open, setOpen] = useState(false);
    const reduce = useReducedMotion();
    return (
        <div className="border-t border-border first:border-t-0">
            <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="w-full flex items-center justify-between gap-4 py-5 text-left group">
                <span className="text-sm md:text-base font-bold text-foreground group-hover:text-accent transition-colors">{q}</span>
                <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.2, ease: EASE }} className="text-muted flex-shrink-0">
                    <Plus size={16} weight="bold" />
                </motion.span>
            </button>
            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        key="a"
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1, transition: { duration: 0.22, ease: EASE } }}
                        exit={reduce ? undefined : { height: 0, opacity: 0, transition: { duration: 0.18, ease: EASE } }}
                        className="overflow-hidden"
                    >
                        <p className="pb-6 text-xs text-muted leading-relaxed max-w-[65ch]">{a}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

const timelineIcons = [Terminal, Sparkle, Users, CloudArrowUp];
const flywheelIcons = [BookOpen, Hammer, RocketLaunch, ArrowsClockwise];
const moduleIcons = [Brain, Wrench, Terminal, Sparkle, Plugs, Layout, Database, CloudArrowUp];

export default function MaestroWebapps() {
    return (
        <main className="max-w-screen-md mx-auto px-6 pb-24">

            {/* ── 1. HERO centrado con chip del autor, titular con marcador y CTA ── */}
            <section className="pt-16 pb-12 flex flex-col items-center text-center gap-7">
                <div className="rise flex items-center gap-2.5 text-xs text-muted" style={{ "--i": 0 }}>
                    <span className="relative w-7 h-7 rounded-full overflow-hidden border border-border">
                        <Image src="/profile.png" alt="Goyo Cancio" fill className="object-cover" />
                    </span>
                    Por Goyo Cancio
                </div>
                <h1 className="rise text-4xl md:text-6xl font-black leading-[1.05] tracking-tight max-w-3xl" style={{ ...display, "--i": 1 }}>
                    Tu primera app web con Python{" "}
                    <span className="italic text-accent bg-accent/10 px-2 rounded-lg box-decoration-clone">en 14 días</span>, no en meses.
                </h1>
                <p className="rise text-sm md:text-base text-muted leading-relaxed max-w-xl" style={{ "--i": 2 }}>
                    Si ya sabes lo básico de Python, aquí das el salto: una app real desde cero, con base de datos, autenticación, despliegue y funciones con IA.
                </p>
                <div className="rise flex flex-col items-center gap-3" style={{ "--i": 3 }}>
                    <BuyButton className="px-10 py-4" />
                    <span className="text-[10px] tracking-widest uppercase text-muted">{PRICE} {PRICE_NOTE} · acceso de por vida</span>
                </div>
            </section>

            {/* ── 2. LINEA TEMPORAL: del setup al deploy ── */}
            <section className="pb-20">
                <Reveal className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10 relative">
                    <div className="hidden md:block absolute top-[4.25rem] left-[12.5%] right-[12.5%] h-px bg-border-strong" aria-hidden="true" />
                    {timeline.map((t, i) => {
                        const Icon = timelineIcons[i];
                        return (
                            <div key={t.label} className="flex flex-col items-center text-center gap-3">
                                <Icon size={44} weight="duotone" className="text-accent" />
                                <span className="w-2.5 h-2.5 rounded-full bg-foreground border-2 border-background relative z-10" />
                                <div>
                                    <p className="text-[10px] tracking-widest uppercase text-accent" style={mono}>{t.label}</p>
                                    <h3 className="text-sm font-bold text-foreground mt-1">{t.title}</h3>
                                    <p className="text-xs text-muted leading-relaxed mt-1">{t.desc}</p>
                                </div>
                            </div>
                        );
                    })}
                </Reveal>
            </section>

            {/* ── 3. COMPARATIVA en banda: mirar videos vs construir ── */}
            <section className="relative left-1/2 -translate-x-1/2 w-screen py-20 bg-surface">
              <div className="max-w-screen-md mx-auto px-6">
                <Reveal className="text-center mb-12">
                    {/* Dos lineas exactas: cada frase es un bloque y, desde md, no se parte. */}
                    <h2 className="text-2xl sm:text-3xl md:text-[2rem] font-black leading-tight" style={display}>
                        <span className="block md:whitespace-nowrap">Esto no es un curso para <span className="italic text-muted line-through decoration-2">mirar vídeos</span>.</span>
                        <span className="block md:whitespace-nowrap">Es un curso para <span className="italic text-accent">construir</span>.</span>
                    </h2>
                </Reveal>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Reveal className="rounded-xl p-7 bg-background border border-border">
                        <div className="flex items-center justify-between mb-5">
                            <h3 className="text-lg font-bold text-muted" style={display}>{comparison.against.title}</h3>
                            <span className="w-7 h-7 rounded-full bg-surface-2 flex items-center justify-center"><X size={14} weight="bold" className="text-muted" /></span>
                        </div>
                        <ul className="flex flex-col gap-3">
                            {comparison.against.items.map((t) => (
                                <li key={t} className="flex gap-3 text-xs text-muted leading-relaxed"><X size={13} weight="bold" className="text-muted/60 flex-shrink-0 mt-0.5" />{t}</li>
                            ))}
                        </ul>
                    </Reveal>
                    <Reveal delay={0.08} className="rounded-xl p-7 bg-background border border-accent/40">
                        <div className="flex items-center justify-between mb-5">
                            <h3 className="text-lg font-bold text-foreground" style={display}>{comparison.favor.title}</h3>
                            <span className="w-7 h-7 rounded-full bg-accent/15 flex items-center justify-center"><Check size={14} weight="bold" className="text-accent" /></span>
                        </div>
                        <ul className="flex flex-col gap-3">
                            {comparison.favor.items.map((t) => (
                                <li key={t} className="flex gap-3 text-xs text-muted leading-relaxed"><Check size={13} weight="bold" className="text-accent flex-shrink-0 mt-0.5" />{t}</li>
                            ))}
                        </ul>
                    </Reveal>
                </div>
              </div>
            </section>

            {/* ── 4. CICLO DE APRENDIZAJE + CTA ── */}
            <section className="py-20 flex flex-col items-center text-center gap-10">
                <Reveal className="grid grid-cols-3 grid-rows-3 gap-2 w-full max-w-md aspect-square">
                    {[
                        <span key="tl" className="flex items-end justify-end p-2 text-muted"><ArrowUpRight size={22} /></span>,
                        <Node key="n0" Icon={flywheelIcons[0]} label={flywheel[0]} />,
                        <span key="tr" className="flex items-end justify-start p-2 text-muted"><ArrowDownRight size={22} /></span>,
                        <Node key="n3" Icon={flywheelIcons[3]} label={flywheel[3]} />,
                        <span key="c" />,
                        <Node key="n1" Icon={flywheelIcons[1]} label={flywheel[1]} />,
                        <span key="bl" className="flex items-start justify-end p-2 text-muted"><ArrowUpLeft size={22} /></span>,
                        <Node key="n2" Icon={flywheelIcons[2]} label={flywheel[2]} />,
                        <span key="br" className="flex items-start justify-start p-2 text-muted"><ArrowDownLeft size={22} /></span>,
                    ]}
                </Reveal>
                <Reveal className="flex flex-col items-center gap-5">
                    <h2 className="text-3xl md:text-5xl font-black leading-tight" style={display}>
                        Aprendes <span className="italic text-accent">mientras construyes</span>.
                    </h2>
                    <p className="text-sm text-muted leading-relaxed max-w-lg">
                        Vas a aprender el mejor stack tecnológico, sin necesitar experiencia previa, en tiempo récord y de forma totalmente práctica.
                    </p>
                    <BuyButton className="px-10 py-4" />
                    <span className="flex items-center gap-2 text-xs text-muted"><Check size={13} weight="bold" className="text-accent" /> Solo necesitas lo básico de Python</span>
                </Reveal>
            </section>

            {/* ── 5. EL PROYECTO (donde la referencia pone la historia de un alumno) ── */}
            <section className="py-16 border-t border-border">
                <Reveal className="mb-10">
                    <h2 className="text-3xl md:text-4xl font-black leading-tight" style={display}>
                        No un ejercicio de clase.<br /><span className="italic">Una app real de portfolio.</span>
                    </h2>
                    <p className="text-sm text-muted mt-3 max-w-lg">Revivir fotos en blanco y negro: las coloreas con IA y las conviertes en un vídeo animado.</p>
                </Reveal>
                {/* Flujo de 3 pasos con conectores; el paso de IA, el diferencial, va enfatizado */}
                <div className="flex flex-col md:flex-row md:items-stretch gap-3">
                    {steps.map((s, i) => {
                        const Icon = [Play, Sparkle, CloudArrowUp][i];
                        const core = i === 1;
                        return (
                            <div key={s.title} className="contents">
                                <Reveal delay={i * 0.08} className={`flex-1 rounded-xl p-6 flex flex-col gap-3 ${core ? "bg-surface-2 border border-accent/40" : "bg-surface"}`}>
                                    <Icon size={26} weight="duotone" className="text-accent" />
                                    <h4 className="text-sm font-bold text-foreground">{s.title}</h4>
                                    <p className="text-xs text-muted leading-relaxed">{s.desc}</p>
                                </Reveal>
                                {i < steps.length - 1 && (
                                    <span className="flex items-center justify-center text-muted/60 py-1 md:py-0" aria-hidden="true">
                                        <ArrowRight size={18} weight="bold" className="rotate-90 md:rotate-0" />
                                    </span>
                                )}
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* ── 6. TEMARIO en tarjetas con checklist, como la referencia ── */}
            <section id="temario" className="py-20 border-t border-border">
                <Reveal className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-black leading-tight" style={display}>
                        De cero a tu app desplegada{" "}
                        <span className="italic text-accent bg-accent/10 px-2 rounded-lg box-decoration-clone">en tiempo récord</span>
                    </h2>
                    <p className="text-sm text-muted mt-4 italic">Todo lo que necesitas para llegar al deploy, aunque nunca hayas construido una app web.</p>
                </Reveal>
                {/* Una sola animacion para toda la rejilla: si se anima celda a celda,
                    el fondo del contenedor asoma en gris mientras entran. */}
                <Reveal className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border rounded-xl overflow-hidden">
                    {modules.map((m, i) => {
                        const Icon = moduleIcons[i];
                        const wide = i === modules.length - 1 && modules.length % 2 === 1;
                        return (
                            <div key={m.code} className={`bg-background p-7 flex flex-col gap-4 ${wide ? "md:col-span-2" : ""}`}>
                                <div className="flex items-start justify-between gap-4">
                                    <Icon size={40} weight="duotone" className="text-accent" />
                                    <span className="text-[10px] tracking-widest uppercase text-muted px-2 py-1 rounded-lg bg-surface-2" style={mono}>{m.lessons.length} {m.lessons.length === 1 ? "clase" : "clases"}</span>
                                </div>
                                <div>
                                    <p className="text-[10px] tracking-widest uppercase text-accent" style={mono}>{m.code}</p>
                                    <h3 className="text-lg font-bold text-foreground mt-1" style={display}>{m.title}</h3>
                                </div>
                                <ul className={`grid gap-y-2 gap-x-6 ${wide ? "sm:grid-cols-2" : "grid-cols-1"}`}>
                                    {m.lessons.map((l) => (
                                        <li key={l.n + l.title} className="flex items-baseline gap-2 text-xs text-muted">
                                            <Check size={12} weight="bold" className="text-accent flex-shrink-0 translate-y-0.5" />
                                            {l.n && <span className="text-muted/60 w-7 flex-shrink-0" style={mono}>{l.n}</span>}
                                            <span>{l.title}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </Reveal>
            </section>

            {/* ── 7. OBJECION: ¿y si solo sé lo básico? + stack ── */}
            <section className="py-20 border-t border-border flex flex-col items-center text-center gap-8">
                <Reveal className="flex flex-col items-center gap-5">
                    <h2 className="text-3xl md:text-5xl font-black leading-tight" style={display}>
                        Espera... ¿y si solo sé <span className="italic text-accent">lo básico</span> de Python?
                    </h2>
                    <p className="text-sm text-muted leading-relaxed max-w-lg">
                        Es justo el punto de partida. No hace falta haber construido nunca una app web: eso es lo que vas a hacer aquí, con el stack que usarás en tus próximos proyectos.
                    </p>
                </Reveal>
                <Reveal className="rounded-xl overflow-hidden flex flex-col md:flex-row text-left w-full">
                    <div className="md:w-[58%] p-8 bg-surface-2">
                        <h3 className="text-sm font-bold text-foreground mb-5">Este curso es para ti si...</h3>
                        <ul className="flex flex-col gap-3">
                            {forYou.map((t) => (<li key={t} className="flex gap-3 text-xs text-muted leading-relaxed"><ArrowRight size={13} weight="bold" className="text-accent flex-shrink-0 mt-0.5" />{t}</li>))}
                        </ul>
                    </div>
                    <div className="md:w-[42%] p-8 bg-surface">
                        <h3 className="text-sm font-bold text-muted mb-5">No es para ti si...</h3>
                        <ul className="flex flex-col gap-3">
                            {notForYou.map((t) => (<li key={t} className="flex gap-3 text-xs text-muted leading-relaxed"><X size={13} weight="bold" className="text-muted/60 flex-shrink-0 mt-0.5" />{t}</li>))}
                        </ul>
                    </div>
                </Reveal>
                <Reveal className="flex flex-col items-center gap-4">
                    <p className="text-xs text-muted">Tecnologías que vas a dominar mientras construyes:</p>
                    <div className="flex flex-wrap justify-center gap-2">
                        {technologies.map((t) => (<span key={t} className="text-xs font-bold px-4 py-2 rounded-lg bg-surface-2 text-foreground">{t}</span>))}
                    </div>
                    <BuyButton className="mt-4 px-10 py-4" />
                </Reveal>
            </section>

            {/* ── 8. TESTIMONIOS: solo con datos reales en app/lib/curso.js ── */}
            {testimonials.length > 0 && (
                <section className="py-16 border-t border-border">
                    <Reveal className="mb-10 text-center"><h2 className="text-3xl md:text-4xl font-black" style={display}>Esto opinan los alumnos</h2></Reveal>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {testimonials.map((t, i) => (
                            <Reveal key={t.name} delay={i * 0.08} className="rounded-xl p-6 bg-surface flex flex-col gap-4">
                                <blockquote className="text-sm leading-relaxed italic text-foreground" style={display}>&ldquo;{t.quote}&rdquo;</blockquote>
                                <figcaption className="pt-3 border-t border-border mt-auto"><p className="text-xs font-bold text-foreground">{t.name}</p>{t.role && <p className="text-[10px] tracking-wide text-muted">{t.role}</p>}</figcaption>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* ── 9. QUIEN TE ENSEÑA ── */}
            <section className="py-16 border-t border-border">
                <Reveal className="flex flex-col sm:flex-row gap-8 items-start">
                    <div className="relative w-28 h-28 rounded-xl overflow-hidden flex-shrink-0 border border-border">
                        <Image src="/profile.png" alt="Goyo Cancio" fill className="object-cover" />
                    </div>
                    <div>
                        <p className="text-[10px] tracking-widest uppercase text-muted mb-2">Quién te enseña</p>
                        <h2 className="text-2xl font-black mb-3 text-foreground" style={display}>Goyo Cancio</h2>
                        <p className="text-xs text-muted leading-relaxed max-w-lg">
                            Ingeniero de software con más de 5 años de experiencia, fundador de la comunidad <strong className="text-foreground">El Astillero</strong> y creador de contenido sobre desarrollo de software. Se especializa en <strong className="text-foreground">aplicaciones web con Python</strong> integrando inteligencia artificial donde tiene sentido.
                        </p>
                    </div>
                </Reveal>
            </section>

            {/* ── 10. PRECIO: una sola tarjeta, sin tachados ni cuenta atras ── */}
            <section id="precio" className="py-20 border-t border-border flex flex-col items-center gap-10">
                <Reveal className="text-center">
                    <span className="text-[10px] tracking-widest uppercase text-accent">Precio</span>
                    <h2 className="text-3xl md:text-5xl font-black leading-tight mt-3" style={display}>
                        Un pago. Y el curso<br /><span className="italic text-accent">es tuyo para siempre.</span>
                    </h2>
                </Reveal>
                <Reveal className="w-full max-w-md rounded-xl p-8 bg-surface-2 border border-accent/40 shadow-[0_0_0_1px_rgba(87,179,234,0.08),0_32px_80px_-32px_rgba(87,179,234,0.35)] flex flex-col gap-6">
                    <div>
                        <p className="text-lg font-bold text-foreground" style={display}>Maestro de Webapps</p>
                        <p className="text-xs text-muted mt-1">El curso: tu primera webapp con Python.</p>
                    </div>
                    <Price />
                    <ul className="flex flex-col gap-2.5">
                        {[
                            `${modules.length} módulos grabados paso a paso`,
                            ...includes.slice(1).map((i) => i.title),
                            "Acceso de por vida y actualizaciones",
                            `Garantía de ${GUARANTEE_DAYS} días sin preguntas`,
                        ].map((t) => (
                            <li key={t} className="flex items-start gap-2 text-xs text-muted"><Check size={14} weight="bold" className="text-accent flex-shrink-0 mt-0.5" />{t}</li>
                        ))}
                    </ul>
                    <BuyButton href={CHECKOUT_URL} className="w-full py-4" />
                    <p className="text-[10px] tracking-widest uppercase text-muted/70 text-center">Pago único. Acceso de por vida.</p>
                </Reveal>
            </section>

            {/* ── 11. GARANTIA ── */}
            <section className="pb-20">
                <Reveal className="rounded-xl p-8 bg-surface flex flex-col md:flex-row gap-8 items-center">
                    <div className="w-24 h-24 rounded-full border-2 border-accent/40 bg-accent/10 flex flex-col items-center justify-center flex-shrink-0">
                        <span className="text-3xl font-black text-accent leading-none" style={display}>{GUARANTEE_DAYS}</span>
                        <span className="text-[9px] tracking-widest uppercase text-muted mt-1">días</span>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-foreground mb-2" style={display}>Garantía sin riesgo.</h3>
                        <p className="text-xs text-muted leading-relaxed max-w-md">Si en los primeros {GUARANTEE_DAYS} días ves que no encaja contigo, me escribes y te devuelvo el dinero. Sin preguntas.</p>
                    </div>
                </Reveal>
            </section>

            {/* ── 12. FAQ en acordeon ── */}
            <section className="py-16 border-t border-border">
                <Reveal className="mb-8 text-center"><h2 className="text-3xl md:text-4xl font-black" style={display}>Preguntas frecuentes</h2></Reveal>
                <Reveal className="max-w-2xl mx-auto rounded-xl bg-surface px-6">
                    {faq.map((f) => <Faq key={f.q} {...f} />)}
                </Reveal>
            </section>

            {/* ── 13. CTA FINAL ── */}
            <section className="py-20 border-t border-border">
                <Reveal className="max-w-lg mx-auto text-center flex flex-col items-center gap-6">
                    <h2 className="text-3xl md:text-5xl font-black leading-tight" style={display}>
                        Sigue viendo tutoriales durante años, o...<br />
                        <span className="italic text-accent">construye tu primera app web real.</span>
                    </h2>
                    <p className="text-sm text-muted">En 14 días puedes estar desplegando tu propio proyecto. Bienvenida :)</p>
                    <BuyButton className="px-10 py-4" />
                </Reveal>
            </section>

        </main>
    );
}

/* Nodo del ciclo de aprendizaje. */
function Node({ Icon, label }) {
    return (
        <div className="flex flex-col items-center justify-center gap-2 text-center">
            <Icon size={36} weight="duotone" className="text-accent" />
            <span className="text-xs font-bold text-foreground leading-tight">{label}</span>
        </div>
    );
}
