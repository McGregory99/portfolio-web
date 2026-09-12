/**
 * Quien puede entrar al repositorio privado, y por que via.
 *
 * Hay dos formas de conseguir acceso y las dos acaban en la misma llamada a
 * GitHub. Lo unico que cambia es QUE se comprueba antes:
 *
 *   Comprando     Stripe devuelve al comprador con el identificador de su
 *                 compra en la URL, y aqui se le pregunta a Stripe si esa
 *                 compra existe y esta pagada. No hay nada que adivinar: el
 *                 identificador no es una contraseña, es un numero de recibo.
 *
 *   Desde Skool   un codigo de comunidad, compartido, que se reparte en la
 *                 comunidad y sirve tantas veces como haga falta.
 *
 * Antes de esto, `/acceso` invitaba a cualquiera que llegase a la URL. Con una
 * pagina de venta delante eso es una puerta abierta al lado de la caja: quien
 * encontrase el enlace entraria sin pagar. Por eso ahora SIEMPRE hace falta
 * una de las dos pruebas.
 *
 * La via de compra no necesita backend propio, ni base de datos, ni correos:
 * Stripe es quien guarda el registro y quien responde. A cambio, una URL de
 * vuelta compartida sirve mas de una vez. Si algun dia eso molesta, el kit
 * trae el camino completo —webhook, codigo de un solo uso y correo— y se
 * cambia sin tocar nada de esto.
 *
 * Para el codigo de comunidad hay dos modos, segun este desplegado el backend:
 *
 *   Con KIT_API_URL   el kit valida el codigo contra su base de datos y hace
 *                     la invitacion, para que gastar el codigo e invitar
 *                     ocurran en la misma transaccion.
 *
 *   Sin KIT_API_URL   modo de respaldo, sin backend: se compara contra una
 *                     variable de entorno.
 */
import crypto from "node:crypto";
import { invitarAlEquipo } from "@/lib/github";
import { CompraNoValida, verificarCompra } from "@/lib/stripe";

/** El intento no da acceso. El motivo se enseña a la persona. */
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
 * permite descubrir el codigo caracter a caracter. Aqui tarda siempre lo mismo.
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

/** Via de compra: lo autoriza Stripe, no nosotros. */
async function porCompra(sessionId, usuario) {
  let compra;
  try {
    compra = await verificarCompra(sessionId);
  } catch (e) {
    // Se traduce a un solo tipo de error para que quien llama no tenga que
    // conocer los dos.
    if (e instanceof CompraNoValida) throw new AccesoDenegado(e.motivo);
    throw e;
  }

  const estado = await invitarAlEquipo(usuario);
  console.log(
    JSON.stringify({
      evento: "acceso_por_compra",
      usuario,
      email: compra.email,
      estado,
      ts: new Date().toISOString(),
    }),
  );
  return estado;
}

/** Via de comunidad: un codigo compartido. */
async function porCodigo(codigo, usuario) {
  const api = process.env.KIT_API_URL?.replace(/\/$/, "");

  // --- Modo de respaldo: sin backend -------------------------------------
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

    const estado = await invitarAlEquipo(usuario);
    console.log(
      JSON.stringify({
        evento: "acceso_por_comunidad",
        usuario,
        estado,
        ts: new Date().toISOString(),
      }),
    );
    return estado;
  }

  // --- Modo completo: el kit valida e invita -----------------------------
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

/**
 * Convierte una prueba de acceso en acceso. Devuelve "active" o "pending".
 *
 * "pending" significa que le ha llegado la invitacion y le falta aceptarla;
 * "active", que ya estaba dentro y no hace falta nada mas.
 */
export async function concederAcceso(prueba, usuario) {
  if (!prueba?.valor) throw new AccesoDenegado("sin_prueba");
  if (prueba.tipo === "s") return porCompra(prueba.valor, usuario);
  return porCodigo(prueba.valor, usuario);
}
