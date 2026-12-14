import { get } from "@vercel/blob";
import { GUIAS, tieneAcceso } from "@/lib/guia";

// La comprobacion va aqui, en la propia ruta, y no en un middleware: es lo que
// recomienda Vercel para servir Blobs privados.
export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  if (!(await tieneAcceso())) {
    return Response.redirect(new URL("/founder-guide", request.url), 303);
  }

  const { idioma } = await params;
  const guia = GUIAS[idioma];
  if (!guia) return new Response("No encontrado", { status: 404 });

  const resultado = await get(guia.pathname, { access: "private" });
  if (resultado?.statusCode !== 200) {
    console.error(JSON.stringify({ evento: "guia_no_encontrada", idioma, ts: new Date().toISOString() }));
    return new Response("No encontrado", { status: 404 });
  }

  return new Response(resultado.stream, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Length": String(resultado.blob.size),
      "Content-Disposition": `attachment; filename="${guia.archivo}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex",
    },
  });
}
