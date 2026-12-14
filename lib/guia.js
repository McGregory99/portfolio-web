/**
 * Acceso a la Founder Guide: una contraseña compartida con unas pocas personas.
 *
 * Los PDF viven en un Blob privado de Vercel, no en `public/` ni en el repo
 * (que es publico). Solo se pueden bajar a traves de la ruta de descarga, y esa
 * ruta comprueba la cookie antes de leer el Blob.
 *
 * La cookie no guarda la contraseña: guarda una firma HMAC derivada de ella.
 * Asi no hace falta un secreto aparte, y cambiar `GUIA_PASSWORD` en Vercel deja
 * fuera de golpe a todo el que entro con la anterior.
 */
import crypto from "node:crypto";
import { cookies } from "next/headers";

export const COOKIE = "guia_acceso";
export const DURACION = 60 * 60 * 24 * 30; // 30 dias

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

function firma(password) {
  return crypto.createHmac("sha256", password).update("founder-guide:v1").digest("hex");
}

/**
 * Compara en tiempo constante. Se comparan los hash, no los textos, para que
 * ni siquiera la longitud de la contraseña se filtre por el tiempo de respuesta.
 */
function iguales(a, b) {
  const ha = crypto.createHash("sha256").update(String(a)).digest();
  const hb = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

/** La contraseña configurada, o null si falta: sin ella nadie entra. */
function passwordConfigurada() {
  const password = process.env.GUIA_PASSWORD;
  return password ? password : null;
}

/** Devuelve el valor de la cookie si la contraseña es correcta, o null. */
export function comprobarPassword(intento) {
  const password = passwordConfigurada();
  if (!password || typeof intento !== "string" || !intento) return null;
  return iguales(intento, password) ? firma(password) : null;
}

/** ¿La peticion actual trae una cookie valida? */
export async function tieneAcceso() {
  const password = passwordConfigurada();
  if (!password) return false;
  const valor = (await cookies()).get(COOKIE)?.value;
  return Boolean(valor) && iguales(valor, firma(password));
}
