import ExperienceItem from "../components/ExperienceItem";
import { experiences } from "../lib/experiences";

export const metadata = {
    title: "CV | Goyo Cancio",
    description: "Experiencia laboral de Goyo Cancio, Software Engineer.",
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
        </main>
    );
}
