"use client";

/**
 * Bloque de precio con DOS vias de acceso al mismo producto.
 *
 * Nace del kit —comunidad frente a compra suelta— y lo usan tambien las
 * formaciones, porque el modelo es el mismo: lo que se vende aqui va incluido
 * en la suscripcion de El Astillero. Vive en un solo fichero a proposito: son
 * dos paginas que tienen que ensenar exactamente lo mismo, y duplicarlo
 * garantiza que dentro de tres meses digan cosas distintas.
 *
 * La tarjeta de la derecha es la destacada. Cuando su `cta` no trae `href`
 * —todavia no hay pasarela— el boton se muestra desactivado en vez de llevar a
 * una pagina que no puede cobrar: es preferible decir "aun no" a que alguien
 * pulse y no pase nada.
 */
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, ShieldCheck } from "@phosphor-icons/react/dist/ssr";

const EASE = [0.16, 1, 0.3, 1];
const display = { fontFamily: "var(--font-playfair)" };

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

function Precio({ valor, nota }) {
    if (!valor) return null;
    return (
        <p className="flex items-baseline gap-2">
            <span className="text-5xl font-black text-foreground leading-none" style={display}>
                {valor}
            </span>
            {nota && <span className="text-xs tracking-widest uppercase text-muted">{nota}</span>}
        </p>
    );
}

function Lista({ items }) {
    return (
        <ul className="flex flex-col gap-2.5 flex-1">
            {items.map((t) => (
                <li key={t} className="flex items-start gap-2 text-xs text-muted">
                    <Check size={14} weight="bold" className="text-accent flex-shrink-0 mt-0.5" />
                    {t}
                </li>
            ))}
        </ul>
    );
}

function Boton({ cta, destacado }) {
    const reduce = useReducedMotion();

    if (!cta.href) {
        return (
            <span
                aria-disabled="true"
                className="inline-flex items-center justify-center w-full py-3.5 rounded-lg border border-border text-sm font-bold text-muted cursor-not-allowed"
            >
                {cta.label}
            </span>
        );
    }

    const externo = cta.href.startsWith("http");
    const extra = externo ? { target: "_blank", rel: "noopener noreferrer" } : {};

    if (!destacado) {
        return (
            <a
                href={cta.href}
                {...extra}
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-lg border border-border-strong text-sm font-bold text-foreground hover:border-accent hover:text-accent transition-colors"
            >
                {cta.label} <ArrowRight size={16} weight="bold" />
            </a>
        );
    }

    return (
        <motion.a
            href={cta.href}
            {...extra}
            className="inline-flex items-center justify-center gap-2 w-full py-4 rounded-lg bg-accent text-background text-sm font-bold tracking-wide shadow-[0_8px_24px_-8px_rgba(87,179,234,0.45)]"
            whileHover={reduce ? undefined : { y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
            {cta.label} <ArrowRight size={16} weight="bold" />
        </motion.a>
    );
}

function Tarjeta({ via, destacado = false, delay = 0 }) {
    const clases = destacado
        ? "bg-surface-2 border border-accent/40 shadow-[0_0_0_1px_rgba(87,179,234,0.08),0_32px_80px_-32px_rgba(87,179,234,0.35)]"
        : "bg-surface border border-border";

    return (
        <Reveal delay={delay} className={`rounded-xl p-8 flex flex-col gap-6 ${clases}`}>
            <div>
                <p className="text-lg font-bold text-foreground" style={display}>{via.title}</p>
                <p className="text-xs text-muted mt-1">{via.desc}</p>
            </div>

            {via.aviso ? (
                <p className="text-xs text-muted leading-relaxed rounded-lg bg-background/60 border border-border px-4 py-3">
                    {via.aviso}
                </p>
            ) : (
                <Precio valor={via.price} nota={via.priceNote} />
            )}

            <Lista items={via.items} />
            <Boton cta={via.cta} destacado={destacado} />

            {via.nota && (
                <p className="text-[10px] tracking-widest uppercase text-muted/70 text-center -mt-2">
                    {via.nota}
                </p>
            )}
        </Reveal>
    );
}

export default function DosVias({ id = "precio", eyebrow, titulo, comunidad, directa, pie }) {
    return (
        <section
            id={id}
            className="py-20 border-t border-border flex flex-col items-center gap-10"
        >
            <Reveal className="text-center">
                {eyebrow && (
                    <span className="text-[10px] tracking-widest uppercase text-accent">{eyebrow}</span>
                )}
                <h2 className="text-3xl md:text-5xl font-black leading-tight mt-3" style={display}>
                    {titulo}
                </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
                <Tarjeta via={comunidad} />
                <Tarjeta via={directa} destacado delay={0.08} />
            </div>

            {pie && (
                <Reveal className="flex items-center gap-2 text-xs text-muted text-center">
                    <ShieldCheck size={14} weight="bold" className="text-accent flex-shrink-0" />
                    {pie}
                </Reveal>
            )}
        </section>
    );
}
