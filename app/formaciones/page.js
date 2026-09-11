import FormacionCard from "../components/FormacionCard";
import { formaciones } from "../lib/formaciones";

export const metadata = {
    title: "Formaciones | Goyo Cancio",
    description: "El curso Tu Primera WebApp con Python y la comunidad El Astillero.",
};

export default function FormacionesPage() {
    return (
        <main className="max-w-screen-md mx-auto px-6 py-20">
            <header className="mb-14">
                <p className="text-xs tracking-widest uppercase text-muted mb-3">04 —</p>
                <h1
                    className="text-5xl md:text-7xl font-black text-foreground leading-none"
                    style={{ fontFamily: "var(--font-playfair)" }}
                >
                    Formaciones<br />
                    <span className="italic text-accent">& Comunidad.</span>
                </h1>
                <div className="w-12 h-px bg-accent mt-8 mb-8" />
                <p className="text-xs text-muted leading-relaxed max-w-md">
                    Un curso para construir tu primera aplicación web con Python de principio a fin,
                    y una comunidad donde seguir construyendo con otra gente.
                </p>
            </header>
            <div className="flex flex-col gap-4">
                {formaciones.map((f) => (
                    <FormacionCard key={f.key} formacion={f} />
                ))}
            </div>
        </main>
    );
}
