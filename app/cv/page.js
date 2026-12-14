import Image from "next/image";
import ExperienceItem from "../components/ExperienceItem";
import { awards, education, experiences } from "../lib/experiences";

export const metadata = {
    title: "CV | Goyo Cancio",
    description: "Experiencia, formación y premios de Goyo Cancio, Software Engineer.",
};

export default function CVPage() {
    return (
        <main className="max-w-screen-md mx-auto px-6 py-20">
            <header className="mb-14">
                <h1
                    className="text-5xl md:text-7xl font-black text-foreground leading-none"
                    style={{ fontFamily: "var(--font-playfair)" }}
                >
                    Experiencia<br />
                    <span className="italic text-accent">Laboral.</span>
                </h1>
                <div className="w-12 h-px bg-accent mt-8" />
                <div className="flex flex-wrap gap-3 mt-8">
                    <a
                        href="/cv/Goyo_Cancio_CV.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-3 bg-accent text-white text-xs tracking-widest uppercase font-bold rounded-xl hover:bg-accent/90 transition-colors duration-200"
                    >
                        Ver CV
                    </a>
                    <a
                        href="/cv/Goyo_Cancio_CV.pdf"
                        download="Goyo_Cancio_CV.pdf"
                        className="px-8 py-3 border border-border text-muted text-xs tracking-widest uppercase rounded-xl hover:border-accent/50 hover:text-foreground transition-colors duration-200"
                    >
                        Descargar PDF
                    </a>
                </div>
            </header>
            <div className="flex flex-col gap-5">
                {experiences.map((exp, i) => (
                    <ExperienceItem key={i} experience={exp} />
                ))}
            </div>
            <CVSection title="Formación" items={education} />
            <CVSection title="Premios" items={awards} />
        </main>
    );
}

function CVSection({ title, items }) {
    return (
        <section className="mt-16">
            <h2
                className="text-3xl md:text-4xl font-black text-foreground mb-6"
                style={{ fontFamily: "var(--font-playfair)" }}
            >
                {title}
            </h2>
            <div className="flex flex-col gap-3">
                {items.map((item) => (
                    <div
                        key={`${item.title}-${item.period}`}
                        className="border border-border rounded-xl p-5 md:p-6 bg-surface flex gap-5 items-start"
                    >
                        <div className="relative w-10 h-10 md:w-12 md:h-12 flex-shrink-0 rounded-xl overflow-hidden border border-border bg-white">
                            <Image src={item.image} alt={`${item.place} logo`} fill className="object-cover" />
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col md:flex-row md:items-baseline md:justify-between gap-1">
                            <div>
                                <h3
                                    className="text-base md:text-lg font-bold text-foreground"
                                    style={{ fontFamily: "var(--font-playfair)" }}
                                >
                                    {item.title}
                                </h3>
                                <p className="text-accent text-sm tracking-wide">{item.place}</p>
                            </div>
                            <p className="text-xs text-muted tracking-widest uppercase flex-shrink-0">{item.period}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
