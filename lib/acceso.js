/**
 * Quien puede entrar al repositorio privado, y por que via.
 *
 * Hay dos formas de conseguir acceso y las dos acaban en la misma llamada a
 * GitHub. Lo unico que cambia es QUIEN autoriza esa llamada:
 *
 *   Comprando       el webhook de pago del kit genera un codigo de un solo uso
 *                   y se lo manda al comprador por correo.
 *
 *   Desde Skool     un codigo de comunidad que se reparte en la comunidad y
 *                   sirve tantas veces como haga falta.
 *
 * Antes de esto, `/acceso` invitaba a cualquiera que llegase a la URL. Con una
 * pagina de venta delante eso es una puerta abierta al lado de la caja: quien
 * encontrase el enlace entraria sin pagar. Por eso ahora SIEMPRE hace falta un
 * codigo.
 *
 * Dos modos de funcionamiento, segun este desplegado el backend del kit:
 *
 *   Con KIT_API_URL   el kit valida el codigo —de compra o de comunidad— contra
 *                     su base de datos y hace el la invitacion. Es el modo
 *                     completo: es el unico que puede validar codigos de compra,
 *                     porque solo el kit sabe cuales ha emitido.
 *
 *   Sin KIT_API_URL   modo de respaldo, sin backend ni base de datos: solo vale
 *                     el codigo de comunidad, comparado contra una variable de
 *                     entorno. Sirve para que esto funcione antes de desplegar
 *                     el kit.
 */
import crypto from "node:crypto";
import { invitarAlEquipo } from "@/lib/github";

/** El codigo no da acceso. El motivo se enseña a la persona. */
export class AccesoDenegado extends Error {
  constructor(motivo) {
    super(motivo);
    this.motivo = motivo;
  }
}

/**
 * Compara sin filtrar informacion por el tiempo que tarda.
 *
 * Una comparacion normal (`a === b`) se detiene en el primer caracter que no
 * coincide, asi que tarda mas cuanto mas acierta. Con suficientes intentos eso
 * permite descubrir el codigo carácter a carácter. Aqui la comparacion tarda
 * siempre lo mismo.
 */
function iguales(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  // timingSafeEqual exige la misma longitud; compararlas antes reintroduce la
  // fuga, pero la longitud de un codigo no es el secreto: el codigo lo es.
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Convierte un codigo en acceso. Devuelve "active" o "pending".
 *
 * "pending" significa que le ha llegado la invitacion y le falta aceptarla;
 * "active", que ya estaba dentro y no hace falta nada mas.
 */
export async function concederAcceso(codigo, usuario) {
  if (!codigo) throw new AccesoDenegado("sin_codigo_acceso");

  const api = process.env.KIT_API_URL?.replace(/\/$/, "");

  // --- Modo de respaldo: sin backend, solo codigo de comunidad -------------
  if (!api) {
    const comunidad = process.env.ACCESO_CODIGO_COMUNIDAD;
    if (!comunidad) {
      // Ni backend ni codigo configurado: no hay forma de validar nada. Se
      // rechaza en vez de dejar pasar, que es el fallo que esto viene a cerrar.
      console.error(
        JSON.stringify({
          evento: "acceso_mal_configurado",
          detalle: "faltan KIT_API_URL y ACCESO_CODIGO_COMUNIDAD",
          ts: new Date().toISOString(),
        }),
      );
      throw new AccesoDenegado("no_configurado");
    }
    if (!iguales(codigo, comunidad)) throw new AccesoDenegado("codigo_invalido");
    return invitarAlEquipo(usuario);
  }

  // --- Modo completo: el kit valida e invita -------------------------------
  // La invitacion la hace el kit, no nosotros: asi el codigo se marca como
  // usado y se invita dentro de la misma transaccion. Si lo hicieramos aqui,
  // un fallo entre las dos cosas dejaria un codigo gastado sin acceso, o un
  // acceso dado sin gastar el codigo.
  let respuesta;
  try {
    respuesta = await fetch(`${api}/api/acceso`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ codigo, usuario_github: usuario }),
    });
  } catch {
    throw new AccesoDenegado("kit_no_responde");
  }

  if (respuesta.ok) {
    const datos = await respuesta.json();
    return datos.estado === "active" ? "active" : "pending";
  }

  // El kit ya distingue los casos; aqui solo se traducen a lo que se enseña.
  if (respuesta.status === 404) throw new AccesoDenegado("codigo_invalido");
  if (respuesta.status === 409) throw new AccesoDenegado("codigo_usado");
  if (respuesta.status === 410) throw new AccesoDenegado("codigo_caducado");

  console.error(
    JSON.stringify({
      evento: "acceso_kit_error",
      status: respuesta.status,
      ts: new Date().toISOString(),
    }),
  );
  throw new AccesoDenegado("fallo");
}
