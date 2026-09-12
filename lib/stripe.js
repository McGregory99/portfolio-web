/**
 * Comprobacion de una compra contra Stripe.
 *
 * Cuando alguien termina de pagar, Stripe lo devuelve a nuestra pagina con el
 * identificador de esa compra en la URL:
 *
 *     /acceso?s=cs_live_a1b2C3...
 *
 * Ese identificador NO es una contraseña ni hay que fiarse de el: es solo un
 * numero de recibo. Lo que da acceso es preguntarle a Stripe si ese recibo
 * existe y esta pagado. Por eso no se puede falsificar — quien se invente uno
 * simplemente recibe un "no existe".
 *
 * Es la alternativa sencilla al webhook: no hace falta backend propio, ni base
 * de datos, ni correos. A cambio no queda registro de la compra en nuestro
 * lado, y una URL de vuelta compartida sirve mas de una vez. Es un trato
 * aceptado a conciencia.
 *
 * La clave deberia ser una RESTRINGIDA de Stripe con permiso de solo lectura
 * sobre Checkout Sessions. Si se filtrara, no serviria para cobrar ni para
 * mover dinero: solo para consultar.
 */

const API = "https://api.stripe.com/v1";

export class CompraNoValida extends Error {
  constructor(motivo) {
    super(motivo);
    this.motivo = motivo;
  }
}

/**
 * Los identificadores de sesion de Stripe empiezan por `cs_` y siguen con
 * caracteres seguros para una URL. Comprobarlo antes de llamar evita mandar
 * basura a la API y cierra la puerta a que alguien intente colar algo raro
 * dentro de la ruta de la peticion.
 */
function pareceSesion(id) {
  return typeof id === "string" && /^cs_[A-Za-z0-9_]{10,200}$/.test(id);
}

/**
 * Confirma que esa compra existe, esta pagada y es la del kit.
 *
 * Devuelve el correo del comprador, que sirve para el registro. Lanza
 * CompraNoValida en cualquier otro caso.
 */
export async function verificarCompra(sessionId) {
  const clave = process.env.STRIPE_SECRET_KEY;
  if (!clave) {
    console.error(
      JSON.stringify({
        evento: "acceso_mal_configurado",
        detalle: "falta STRIPE_SECRET_KEY",
        ts: new Date().toISOString(),
      }),
    );
    throw new CompraNoValida("no_configurado");
  }

  if (!pareceSesion(sessionId)) throw new CompraNoValida("compra_invalida");

  // line_items no viene por defecto: hay que pedirlo para poder comprobar QUE
  // se compro, y no solo que se pago algo.
  const url = `${API}/checkout/sessions/${sessionId}?expand[]=line_items`;

  let respuesta;
  try {
    respuesta = await fetch(url, {
      headers: { Authorization: `Bearer ${clave}` },
    });
  } catch {
    throw new CompraNoValida("stripe_no_responde");
  }

  if (respuesta.status === 404) throw new CompraNoValida("compra_invalida");
  if (!respuesta.ok) {
    console.error(
      JSON.stringify({
        evento: "acceso_stripe_error",
        status: respuesta.status,
        ts: new Date().toISOString(),
      }),
    );
    throw new CompraNoValida("fallo");
  }

  const sesion = await respuesta.json();

  // Las dos condiciones son distintas y hacen falta las dos: `complete` dice
  // que el proceso termino, `paid` que el dinero entro. Una sesion puede estar
  // completa con el pago pendiente —una transferencia, por ejemplo— y eso
  // todavia no es una compra.
  if (sesion.status !== "complete" || sesion.payment_status !== "paid") {
    throw new CompraNoValida("compra_sin_pagar");
  }

  // Que se haya pagado algo no basta: hay que comprobar que lo pagado es el
  // kit. Sin esto, el recibo de cualquier otra cosa que vendamos por Stripe
  // serviria para entrar aqui.
  const esperado = process.env.STRIPE_PRICE_ID;
  if (esperado) {
    const precios = (sesion.line_items?.data ?? []).map((l) => l.price?.id);
    if (!precios.includes(esperado)) throw new CompraNoValida("compra_de_otra_cosa");
  }

  return { email: sesion.customer_details?.email ?? null };
}
