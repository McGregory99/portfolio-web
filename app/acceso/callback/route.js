/**
 * Vuelta de GitHub tras autorizar. Aqui pasan estas cosas:
 *
 *   1. comprobar el `state` anti-CSRF
 *   2. canjear el codigo de GitHub por un token de la persona
 *   3. preguntarle a GitHub quien es
 *   4. comprobar que su prueba de acceso —la compra o el codigo— da derecho
 *      a entrar, e invitarla
 *
 * Todo en el servidor. El canje requiere el client secret, que en el navegador
 * permitiria a cualquiera suplantar a esta aplicacion.
 *
 * Ojo con el orden del paso 4: la identidad se averigua ANTES de comprobar la
 * prueba. Un codigo de compra puede ser de un solo uso, y un fallo al
 * identificar a la persona no puede quemarlo.
 */
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { AccesoDenegado, concederAcceso } from "@/lib/acceso";
import { canjearCodigo, quienEs } from "@/lib/github";

function alError(request, motivo) {
  return NextResponse.redirect(new URL(`/acceso?error=${motivo}`, request.url));
}

export async function GET(request) {
  const params = request.nextUrl.searchParams;

  // La persona pulso "Cancelar" en la pantalla de GitHub.
  if (params.get("error")) return alError(request, "acceso_denegado");

  const code = params.get("code");
  const state = params.get("state");
  if (!code) return alError(request, "sin_codigo");

  // Comprobacion anti-CSRF: el `state` que vuelve tiene que ser el mismo que
  // guardamos al empezar. Si no, esta peticion no la inicio esta persona aqui.
  const galletas = await cookies();
  const esperado = galletas.get("oauth_state")?.value;
  if (!state || !esperado || state !== esperado) {
    return alError(request, "estado_invalido");
  }
  // De un solo uso: se borran en cuanto se leen.
  const guardado = galletas.get("acceso_prueba")?.value;
  galletas.delete("oauth_state");
  galletas.delete("acceso_prueba");

  if (!guardado) return alError(request, "sin_prueba");

  // Formato "tipo:valor". Solo se parte por el PRIMER dos puntos: el valor
  // puede contenerlos y partirlo entero lo romperia.
  const separador = guardado.indexOf(":");
  const prueba = {
    tipo: guardado.slice(0, separador),
    valor: guardado.slice(separador + 1),
  };

  let usuario;
  try {
    const tokenPersona = await canjearCodigo(code);
    usuario = await quienEs(tokenPersona);
    // El token de la persona no se guarda en ningun sitio: ha cumplido su
    // unica funcion, que era demostrar quien es.
  } catch (e) {
    console.error(
      JSON.stringify({
        evento: "acceso_fallido",
        fase: "identificacion",
        error: e instanceof Error ? e.message : String(e),
        ts: new Date().toISOString(),
      }),
    );
    return alError(request, "fallo");
  }

  let estado;
  try {
    estado = await concederAcceso(prueba, usuario);
  } catch (e) {
    if (e instanceof AccesoDenegado) {
      // Motivo accionable: se le dice cual es para que sepa que hacer.
      console.warn(
        JSON.stringify({
          evento: "acceso_denegado",
          usuario,
          motivo: e.motivo,
          ts: new Date().toISOString(),
        }),
      );
      return alError(request, e.motivo);
    }
    // Se registra el detalle para ti y se le enseña un mensaje generico: los
    // errores de GitHub pueden traer informacion que no toca mostrar.
    console.error(
      JSON.stringify({
        evento: "acceso_fallido",
        fase: "invitacion",
        usuario,
        error: e instanceof Error ? e.message : String(e),
        ts: new Date().toISOString(),
      }),
    );
    return alError(request, "fallo");
  }

  console.log(
    JSON.stringify({
      evento: "acceso_concedido",
      usuario,
      estado,
      ts: new Date().toISOString(),
    }),
  );

  const destino = new URL("/acceso/listo", request.url);
  destino.searchParams.set("u", usuario);
  destino.searchParams.set("e", estado);
  return NextResponse.redirect(destino);
}
