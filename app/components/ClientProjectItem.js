import Image from "next/image";

// Client showcase: "Client: tagline" on top, a silent demo loop on the left
// and a short explanation on the right (stacked on mobile).
export default function ClientProjectItem({ project }) {
    const { client, tagline, sector, description, media, url } = project;

    return (
        <article className="flex flex-col gap-6">
            <header>
                <p className="text-[10px] tracking-widest uppercase text-muted mb-2">{sector}</p>
                <h3
                    className="text-2xl md:text-3xl font-bold leading-tight text-foreground"
                    style={{ fontFamily: "var(--font-playfair)" }}
                >
                    {client}: <span className="italic text-accent">{tagline}</span>
                </h3>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start">
                <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir la demo de ${client}`}
                    className="md:col-span-7 block overflow-hidden rounded-xl border border-border bg-surface shadow-lg transition-colors duration-300 hover:border-accent/50"
                >
                    {/* GIFs are served as-is: the image optimizer would drop the animation */}
                    <Image
                        src={media.src}
                        alt={`Demostración de la herramienta de ${client} en uso`}
                        width={media.width}
                        height={media.height}
                        unoptimized
                        className="w-full h-auto"
                    />
                </a>

                <div className="md:col-span-5 flex flex-col gap-4">
                    {description.map((paragraph) => (
                        <p key={paragraph} className="text-sm text-muted leading-relaxed">
                            {paragraph}
                        </p>
                    ))}
                    <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs tracking-widest uppercase text-accent hover:text-foreground transition-colors duration-200"
                    >
                        Ver la demo ↗
                    </a>
                </div>
            </div>
        </article>
    );
}
