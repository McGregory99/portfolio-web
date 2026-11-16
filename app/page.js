import Image from "next/image";
import Link from "next/link";
import FormacionCard from "./components/FormacionCard";
import { channels } from "./lib/channels";
import { formaciones } from "./lib/formaciones";
import { projects, PROJECT_STATUS } from "./lib/projects";
import Tip from "./components/Tip";
import ProjectLink from "./components/ProjectLink";

const socialLinks = [
    { name: "LinkedIn", icon: "/social/linkedin.svg", url: "https://linkedin.com/in/goyocancio" },
    { name: "GitHub", icon: "/social/github.svg", url: "https://github.com/McGregory99" },
    { name: "X", icon: "/social/x.svg", url: "https://x.com/goyo_is_a_dev" },
    { name: "Instagram", icon: "/social/instagram.svg", url: "https://www.instagram.com/goyo.dev" },
];

const pageLinks = [
    { href: "/cv", label: "CV" },
];

function SectionTitle({ children }) {
    return (
        <h2
            className="text-2xl font-bold text-foreground pb-3 mb-6 border-b border-border"
            style={{ fontFamily: "var(--font-playfair)" }}
        >
            {children}
        </h2>
    );
}

export default function Home() {
    return (
        <main className="max-w-screen-md mx-auto px-6 py-12 flex flex-col gap-20">

            <section className="flex flex-col gap-10">
                {/* Top bar: photo, name and role on the left; pages and socials on the right.
                    It replaces the site Nav, which is hidden on the home page. */}
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-5">
                    <div className="flex items-center gap-4">
                        <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden border border-border flex-shrink-0">
                            <Image src="/profile.png" alt="Goyo Cancio" fill className="object-cover" priority />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-foreground">Goyo Cancio</p>
                            <p className="text-sm text-muted">Software Engineer</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-5">
                        {pageLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-xs tracking-widest uppercase text-muted hover:text-foreground transition-colors duration-200"
                            >
                                {link.label}
                            </Link>
                        ))}
                        <span className="h-4 w-px bg-border" aria-hidden="true" />
                        {socialLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={link.name}
                                className="opacity-50 hover:opacity-100 transition-opacity duration-200"
                            >
                                <Image src={link.icon} alt={link.name} width={18} height={18} className="w-4 h-4 md:w-5 md:h-5 brightness-0 invert" />
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <h1
                        className="text-5xl md:text-7xl font-black leading-none tracking-tight text-foreground"
                        style={{ fontFamily: "var(--font-playfair)" }}
                    >
                        Goyo <span className="italic text-accent">Cancio.</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-muted">Software Engineer & Creador de Contenido</p>
                </div>

                <div className="flex flex-col gap-5">
                    <p className="text-sm text-muted leading-relaxed">
                        Hola, soy Goyo y me alucina desarrollar software y utilizar tecnologías de vanguardia.
                    </p>
                    <p className="text-sm text-muted leading-relaxed">
                        Trabajo como Software Engineer en GRASP SPAIN, una empresa del sector espacial especializada en la preparación, el procesamiento y el análisis de datos de misiones y constelaciones de satélites. Además, trabajo como freelance desarrollando soluciones de software y automatizaciones con IA para empresas.
                    </p>
                    <p className="text-sm text-muted leading-relaxed">
                        En YouTube, TikTok e Instagram enseño a construir proyectos de software asombrosos en la era de la inteligencia artificial y a conseguir clientes dispuestos a pagar por ellos.
                    </p>
                </div>
            </section>

            <section>
                <SectionTitle>Proyectos personales</SectionTitle>
                <div className="flex flex-wrap gap-4">
                    {projects.map((p, i) => (
                        <div key={p.name} className="group/tip relative">
                            <ProjectLink
                                style={{ "--i": i }}
                                href={p.url}
                                aria-label={p.name}
                                className={`hop relative flex w-14 h-14 flex-col items-center justify-center gap-0.5 rounded-2xl overflow-hidden border bg-white transition-transform duration-200 hover:-translate-y-1 border-border`}
                            >
                                {p.label ? (
                                    <>
                                        <Image src={p.image} alt="" width={28} height={28} className={`w-7 h-7 ${PROJECT_STATUS[p.status]?.logo ?? ""}`} />
                                        <span className="text-[9px] font-bold leading-none text-neutral-900">{p.label}</span>
                                    </>
                                ) : (
                                    <Image src={p.image} alt={p.name} fill className={`object-contain ${p.padded ? "p-2.5" : ""} ${PROJECT_STATUS[p.status]?.logo ?? ""}`} />
                                )}
                            </ProjectLink>
                            <Tip title={p.name} status={p.status}>{p.blurb}</Tip>
                        </div>
                    ))}
                    <div className="group/tip relative">
                        <Link
                            style={{ "--i": projects.length }}
                            href="/proyectos"
                            aria-label="Ver todos los proyectos"
                            className="hop flex w-14 h-14 items-center justify-center rounded-2xl border border-dashed border-border-strong text-2xl text-muted transition duration-200 hover:-translate-y-1 hover:border-accent hover:text-accent"
                        >
                            +
                        </Link>
                        <Tip title="Ver todos los proyectos">Proyectos personales y para clientes, con más detalle.</Tip>
                    </div>
                </div>
            </section>

            <section>
                <SectionTitle>Contenido</SectionTitle>

                <div className="flex flex-col">
                    {channels.map((ch) => (
                        <Link
                            key={ch.platform}
                            href={ch.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-4 py-4 border-b border-border"
                        >
                            <span
                                className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-white/10"
                                style={{ backgroundColor: ch.color }}
                            >
                                <Image src={ch.icon} alt="" width={16} height={16} className="w-4 h-4 brightness-0 invert" />
                            </span>
                            <p className="flex-1 text-sm text-foreground">
                                {ch.platform} <span className="text-muted">{ch.handle}</span>
                            </p>
                            <span className="text-muted group-hover:text-accent group-hover:translate-x-1 transition-all">↗</span>
                        </Link>
                    ))}
                </div>
            </section>

            <section>
                <SectionTitle>Formaciones</SectionTitle>
                <div className="flex flex-col gap-4">
                    {formaciones.map((f) => (
                        <FormacionCard key={f.key} formacion={f} />
                    ))}
                </div>
            </section>

        </main>
    );
}
