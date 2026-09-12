"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
    Check, X, Plus, ArrowRight,
    SignIn, CreditCard, ShieldCheck, Database, LockKey, EnvelopeSimple,
    FileText, Key, Bug, Terminal, Sparkle, CloudArrowUp, Scales, GitBranch,
} from "@phosphor-icons/react/dist/ssr";
import DosVias from "../components/DosVias";
import {
    PRICE, PRICE_NOTE, CHECKOUT_URL,
    stats, plumbing, features, money, skills, technologies, steps,
    forYou, notForYou, comparison, access, testimonials, faq, community,
} from "../lib/kit";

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

/* Los CTA intermedios llevan al bloque de precio; solo el del precio sale
   fuera. Mientras no haya CHECKOUT_URL, ese lleva a la comunidad: es la unica
   via de acceso que existe hoy de verdad. */
function CtaButton({ href = "#precio", children = "Conseguir el kit", className = "" }) {
    const reduce = useReducedMotion();
    return (
        <motion.a
            href={href}
            className={`inline-flex items-center justify-center gap-2 whitespace-nowrap px-7 py-3.5 rounded-lg bg-accent text-background text-sm font-bold tracking-wide shadow-[0_8px_24px_-8px_rgba(87,179,234,0.45)] ${className}`}
            whileHover={reduce ? undefined : { y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
            {children} <ArrowRight size={16} weight="bold" />
        </motion.a>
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

const plumbingIcons = [SignIn, CreditCard, Database, EnvelopeSimple, CloudArrowUp, Scales];
const featureIcons = [SignIn, CreditCard, LockKey, Database, ShieldCheck, EnvelopeSimple, FileText, Key];
const stepIcons = [GitBranch, Terminal, Sparkle];

export default function AstilleroShipKit() {
    return (
        <main className="max-w-screen-md mx-auto px-6 pb-24">

            {/* ── 1. HERO ── */}
            <section className="pt-16 pb-12 flex flex-col items-center text-center gap-7">
                <div className="rise flex items-center gap-2.5 text-xs text-muted" style={{ "--i": 0 }}>
                    <span className="relative w-7 h-7 rounded-full overflow-hidden border border-border">
                        <Image src="/profile.png" alt="Goyo Cancio" fill className="object-cover" />
                    </span>
                    Por Goyo Cancio
                </div>
                <h1 className="rise text-4xl md:text-6xl font-black leading-[1.05] tracking-tight max-w-3xl" style={{ ...display, "--i": 1 }}>
                    Lanza tu SaaS{" "}
                    <span className="italic text-accent bg-accent/10 px-2 rounded-lg box-decoration-clone">con Python</span>, sin montar los cimientos otra vez.
                </h1>
                <p className="rise text-sm md:text-base text-muted leading-relaxed max-w-xl" style={{ "--i": 2 }}>
                    Casi todos los starter kits que existen son de JavaScript. Este es de Python: FastAPI, Supabase y Stripe, con las decisiones caras ya tomadas y el camino del dinero cubierto por tests.
                </p>
                <div className="rise flex flex-col items-center gap-3" style={{ "--i": 3 }}>
                    <CtaButton className="px-10 py-4" />
                    <span className="text-[10px] tracking-widest uppercase text-muted">
                        Incluido en El Astillero · o suelto, con acceso de por vida
                    </span>
                </div>
            </section>

            {/* ── 2. EL PROBLEMA: la fontaneria antes del producto ── */}
            <section className="pb-20">
                <Reveal className="mb-10 text-center">
                    <h2 className="text-2xl sm:text-3xl md:text-[2rem] font-black leading-tight" style={display}>
                        Tu idea no es el login.<br />
                        <span className="italic text-muted">Pero el login va primero.</span>
                    </h2>
                    <p className="text-sm text-muted mt-4 max-w-lg mx-auto leading-relaxed">
                        Todo esto hay que montarlo antes de escribir la primera línea de lo que de verdad quieres construir. Y es igual en todos los proyectos.
                    </p>
                </Reveal>
                <Reveal className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-px bg-border rounded-xl overflow-hidden">
                    {plumbing.map((p, i) => {
                        const Icon = plumbingIcons[i];
                        return (
                            <div key={p.title} className="bg-background p-6 flex flex-col gap-3">
                                <Icon size={28} weight="duotone" className="text-muted" />
                                <h3 className="text-sm font-bold text-foreground">{p.title}</h3>
                                <p className="text-xs text-muted leading-relaxed">{p.desc}</p>
                            </div>
                        );
                    })}
                </Reveal>
            </section>

            {/* ── 3. COMPARATIVA en banda ── */}
            <section className="relative left-1/2 -translate-x-1/2 w-screen py-20 bg-surface">
              <div className="max-w-screen-md mx-auto px-6">
                <Reveal className="text-center mb-12">
                    <h2 className="text-2xl sm:text-3xl md:text-[2rem] font-black leading-tight" style={display}>
                        <span className="block md:whitespace-nowrap">Puedes montarlo tú. <span className="italic text-muted line-through decoration-2">Otra vez.</span></span>
                        <span className="block md:whitespace-nowrap">O empezar por <span className="italic text-accent">tu producto</span>.</span>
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

            {/* ── 4. LO QUE TRAE RESUELTO ── */}
            <section className="py-20">
                <Reveal className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-black leading-tight" style={display}>
                        Todo lo que un SaaS tiene{" "}
                        <span className="italic text-accent bg-accent/10 px-2 rounded-lg box-decoration-clone">igual</span>
                    </h2>
                    <p className="text-sm text-muted mt-4 italic">Resuelto una vez, para que no vuelvas a resolverlo.</p>
                </Reveal>
                <Reveal className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border rounded-xl overflow-hidden">
                    {features.map((f, i) => {
                        const Icon = featureIcons[i];
                        return (
                            <div key={f.title} className="bg-background p-7 flex flex-col gap-3">
                                <Icon size={36} weight="duotone" className="text-accent" />
                                <h3 className="text-base font-bold text-foreground" style={display}>{f.title}</h3>
                                <p className="text-xs text-muted leading-relaxed">{f.desc}</p>
                            </div>
                        );
                    })}
                </Reveal>
            </section>

            {/* ── 5. EL CAMINO DEL DINERO: la pieza en detalle ── */}
            <section className="py-16 border-t border-border">
                <Reveal className="mb-8">
                    <p className="text-[10px] tracking-widest uppercase text-accent" style={mono}>La pieza que nadie ve fallar</p>
                    <h2 className="text-3xl md:text-4xl font-black leading-tight mt-3" style={display}>
                        {money.title}
                    </h2>
                    <p className="text-sm text-muted mt-3 max-w-xl leading-relaxed">{money.lead}</p>
                </Reveal>
                <Reveal delay={0.08} className="rounded-xl p-7 bg-surface flex flex-col gap-4">
                    <ul className="flex flex-col gap-4">
                        {money.items.map((t) => (
                            <li key={t} className="flex gap-3 text-xs text-muted leading-relaxed">
                                <Check size={14} weight="bold" className="text-accent flex-shrink-0 mt-0.5" />{t}
                            </li>
                        ))}
                    </ul>
                    <p className="flex items-start gap-3 pt-4 border-t border-border text-xs text-foreground leading-relaxed">
                        <Bug size={16} weight="duotone" className="text-accent flex-shrink-0 mt-0.5" />
                        {money.note}
                    </p>
                </Reveal>
                <Reveal delay={0.12} className="grid grid-cols-3 gap-px bg-border rounded-xl overflow-hidden mt-5">
                    {[
                        { n: stats.tests, l: "tests" },
                        { n: stats.rules, l: "reglas escritas" },
                        { n: stats.providers, l: "pasarelas" },
                    ].map((s) => (
                        <div key={s.l} className="bg-background py-6 flex flex-col items-center gap-1">
                            <span className="text-3xl font-black text-foreground leading-none" style={display}>{s.n}</span>
                            <span className="text-[10px] tracking-widest uppercase text-muted">{s.l}</span>
                        </div>
                    ))}
                </Reveal>
            </section>

            {/* ── 6. LAS DOS SKILLS ── */}
            <section className="relative left-1/2 -translate-x-1/2 w-screen py-20 bg-surface">
              <div className="max-w-screen-md mx-auto px-6">
                <Reveal className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-black leading-tight" style={display}>
                        No te deja solo{" "}
                        <span className="italic text-accent">con el README</span>
                    </h2>
                    <p className="text-sm text-muted mt-4 max-w-lg mx-auto leading-relaxed">
                        El kit trae dos skills de Claude Code dentro del propio repositorio. Hacen el camino contigo: ejecutan lo mecánico y paran donde hace falta que decidas tú.
                    </p>
                </Reveal>
                <div className="flex flex-col gap-4">
                    {skills.map((s, i) => (
                        <Reveal key={s.name} delay={i * 0.08} className="rounded-xl p-7 bg-background border border-border flex flex-col sm:flex-row gap-6">
                            <Terminal size={36} weight="duotone" className="text-accent flex-shrink-0" />
                            <div>
                                <p className="text-xs text-accent" style={mono}>{s.name}</p>
                                <h3 className="text-base font-bold text-foreground mt-1.5" style={display}>{s.title}</h3>
                                <p className="text-xs text-muted leading-relaxed mt-2">{s.desc}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
              </div>
            </section>

            {/* ── 7. TRES PASOS + CTA ── */}
            <section className="py-20 flex flex-col items-center gap-10">
                <Reveal className="text-center">
                    <h2 className="text-3xl md:text-4xl font-black leading-tight" style={display}>
                        Del clon a tu primera ruta<br /><span className="italic text-accent">en la misma tarde.</span>
                    </h2>
                </Reveal>
                <div className="flex flex-col md:flex-row md:items-stretch gap-3 w-full">
                    {steps.map((s, i) => {
                        const Icon = stepIcons[i];
                        return (
                            <div key={s.title} className="contents">
                                <Reveal delay={i * 0.08} className={`flex-1 rounded-xl p-6 flex flex-col gap-3 ${i === 1 ? "bg-surface-2 border border-accent/40" : "bg-surface"}`}>
                                    <div className="flex items-center gap-3">
                                        <Icon size={26} weight="duotone" className="text-accent" />
                                        <span className="text-[10px] tracking-widest uppercase text-muted" style={mono}>{`0${i + 1}`}</span>
                                    </div>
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
                <Reveal><CtaButton className="px-10 py-4" /></Reveal>
            </section>

            {/* ── 8. PARA QUIEN ES + STACK ── */}
            <section className="py-20 border-t border-border flex flex-col items-center text-center gap-8">
                <Reveal className="rounded-xl overflow-hidden flex flex-col md:flex-row text-left w-full">
                    <div className="md:w-[58%] p-8 bg-surface-2">
                        <h3 className="text-sm font-bold text-foreground mb-5">El kit es para ti si...</h3>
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
                    <p className="text-xs text-muted">El stack que ya viene cableado:</p>
                    <div className="flex flex-wrap justify-center gap-2">
                        {technologies.map((t) => (<span key={t} className="text-xs font-bold px-4 py-2 rounded-lg bg-surface-2 text-foreground">{t}</span>))}
                    </div>
                </Reveal>
            </section>

            {/* ── 9. TESTIMONIOS: solo con datos reales en app/lib/kit.js ── */}
            {testimonials.length > 0 && (
                <section className="py-16 border-t border-border">
                    <Reveal className="mb-10 text-center"><h2 className="text-3xl md:text-4xl font-black" style={display}>Quién lo está usando</h2></Reveal>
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

            {/* ── 10. QUIEN LO HA HECHO ── */}
            <section className="py-16 border-t border-border">
                <Reveal className="flex flex-col sm:flex-row gap-8 items-start">
                    <div className="relative w-28 h-28 rounded-xl overflow-hidden flex-shrink-0 border border-border">
                        <Image src="/profile.png" alt="Goyo Cancio" fill className="object-cover" />
                    </div>
                    <div>
                        <p className="text-[10px] tracking-widest uppercase text-muted mb-2">Quién lo ha construido</p>
                        <h2 className="text-2xl font-black mb-3 text-foreground" style={display}>Goyo Cancio</h2>
                        <p className="text-xs text-muted leading-relaxed max-w-lg">
                            Ingeniero de software con más de 5 años de experiencia y fundador de <strong className="text-foreground">El Astillero</strong>. El kit nace de auditar los boilerplates que ya existían: se conservan sus buenas ideas y se corrigen los fallos que se les encontraron, sobre todo en la parte que no puede fallar — la que cobra.
                        </p>
                    </div>
                </Reveal>
            </section>

            {/* ── 11. PRECIO: dos vias de acceso ── */}
            <DosVias
                eyebrow="Acceso"
                titulo={<>Dos formas de entrar.<br /><span className="italic text-accent">La misma llave.</span></>}
                comunidad={{
                    ...access.community,
                    cta: { label: access.community.cta, href: community.url },
                }}
                directa={{
                    ...access.direct,
                    price: PRICE,
                    priceNote: PRICE_NOTE,
                    // Sin pasarela no se puede cobrar, asi que el boton lo dice
                    // en vez de llevar a /acceso: esa pagina ahora exige un
                    // enlace de acceso y ahi no lo tendria.
                    cta: CHECKOUT_URL
                        ? { label: access.direct.cta, href: CHECKOUT_URL }
                        : { label: "Aún no está a la venta" },
                    nota: CHECKOUT_URL
                        ? "Pago único · Acceso de por vida"
                        : "Mientras tanto se entra por la comunidad",
                }}
                pie="Licencia para proyectos ilimitados, tuyos o de clientes. Lo que construyas es tuyo."
            />

            {/* ── 12. FAQ ── */}
            <section className="py-16 border-t border-border">
                <Reveal className="mb-8 text-center"><h2 className="text-3xl md:text-4xl font-black" style={display}>Preguntas frecuentes</h2></Reveal>
                <Reveal className="max-w-2xl mx-auto rounded-xl bg-surface px-6">
                    {faq.map((f) => <Faq key={f.q} {...f} />)}
                </Reveal>
            </section>

            {/* ── 13. CTA FINAL ── */}
            <section className="py-20 border-t border-border">
                <Reveal className="max-w-lg mx-auto text-center flex flex-col items-center gap-6">
                    <h2 className="text-3xl md:text-5xl font-black leading-tight text-balance" style={display}>
                        Monta el login otra vez, o...<br />
                        <span className="italic text-accent">empieza por lo que querías construir.</span>
                    </h2>
                    <p className="text-sm text-muted">Clonas, configuras y esa misma tarde estás escribiendo tu producto.</p>
                    <CtaButton className="px-10 py-4" />
                </Reveal>
            </section>

        </main>
    );
}
