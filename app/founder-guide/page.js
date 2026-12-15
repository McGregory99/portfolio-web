export const metadata = {
  title: "Founder Guide | Goyo Cancio",
  description: "The practical playbook for building and scaling products without VC, de John Rush.",
  // Enlace que se comparte a mano: que no aparezca en buscadores.
  robots: { index: false, follow: false },
};

const DESCARGAS = [
  {
    idioma: "es",
    titulo: "Español",
    detalle: "Traducción no oficial. Los diagramas conservan sus etiquetas en inglés.",
  },
  { idioma: "en", titulo: "English", detalle: "Original version." },
];

function Descargas() {
  return (
    <>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        <em>The practical playbook for building and scaling products without VC</em>, de John
        Rush. Copia offline de{" "}
        <a href="https://guide.johnrush.me/" className="underline underline-offset-2">
          guide.johnrush.me
        </a>
        , en PDF.
      </p>

      <ul className="mt-8 flex flex-col gap-4">
        {DESCARGAS.map(({ idioma, titulo, detalle }) => (
          <li key={idioma} className="rounded border border-border p-4">
            <p className="font-medium">{titulo}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{detalle}</p>
            <a
              href={`/founder-guide/descargar/${idioma}`}
              className="mt-4 inline-flex items-center gap-2 rounded bg-accent px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <svg viewBox="0 0 16 16" aria-hidden className="h-4 w-4 fill-current">
                <path d="M8 1a.75.75 0 0 1 .75.75v6.69l2.22-2.22a.75.75 0 1 1 1.06 1.06l-3.5 3.5a.75.75 0 0 1-1.06 0l-3.5-3.5a.75.75 0 1 1 1.06-1.06l2.22 2.22V1.75A.75.75 0 0 1 8 1ZM2.75 12.5a.75.75 0 0 0 0 1.5h10.5a.75.75 0 0 0 0-1.5H2.75Z" />
              </svg>
              {idioma === "es" ? "Descargar PDF" : "Download PDF"}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function FounderGuide() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">John Rush</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">Founder Guide</h1>
        <Descargas />
      </div>
    </main>
  );
}
