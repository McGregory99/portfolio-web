/**
 * Founder Guide: PDFs que se descargan desde /founder-guide.
 *
 * Viven en un Blob privado de Vercel, no en `public/` ni en el repo (que es
 * publico). La ruta de descarga los lee del Blob y los sirve.
 */

/** Cada idioma: donde esta en el Blob privado y con que nombre se descarga. */
export const GUIAS = {
  en: {
    pathname: "founder-guide/founder-guide-en.pdf",
    archivo: "Founder-Guide-John-Rush-EN.pdf",
  },
  es: {
    pathname: "founder-guide/founder-guide-es.pdf",
    archivo: "Founder-Guide-John-Rush-ES.pdf",
  },
};
