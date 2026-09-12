// Contenido de la pagina de venta de Astillero Ship Kit.
// Misma regla que en curso.js: no inventar datos aqui. Numero de clientes,
// testimonios, horas ahorradas... si no existen o no se pueden comprobar,
// se omiten. Las cifras de abajo salen del repositorio real:
//   41 tests  ->  uv run pytest backend/tests/ --collect-only -q
//   8 reglas  ->  CLAUDE.md, seccion "Reglas innegociables"
//   5 guias   ->  docs/setup/

export const PRICE = "97€";
export const PRICE_NOTE = "+ IVA";

// Enlace de pago de Stripe. OJO: es el de PRODUCCION, cobra de verdad.
// Publicar la web con esto puesto y sin el webhook en marcha significa cobrar
// sin entregar el acceso.
export const CHECKOUT_URL = "https://buy.stripe.com/3cIaEQ7Gic9Y3X18gYbMQ00";

export const REPO_URL = "https://github.com/astillero-dev/astillero-ship-kit";
export const ACCESO_URL = "/acceso";
export const GUARANTEE_DAYS = 7;

// Cifras verificables en el repositorio.
export const stats = { tests: 41, rules: 8, guides: 5, skills: 2, providers: 2 };

// --- 2. El problema -------------------------------------------------------
// Lo que hay que montar ANTES de escribir la primera linea de tu producto.
export const plumbing = [
    { title: "Autenticación", desc: "Registro, login, sesiones que se refrescan solas y rutas protegidas en el frontend." },
    { title: "Cobros", desc: "Checkout, portal del cliente y webhooks que no pierdan un pago cuando el proveedor reintente." },
    { title: "Base de datos", desc: "Migraciones versionadas y políticas de seguridad a nivel de fila." },
    { title: "Correo", desc: "Dominio verificado, SPF, DKIM y DMARC, o tus avisos acaban en spam." },
    { title: "Despliegue", desc: "Dos servicios, variables de entorno por entorno y logs que sirvan para algo." },
    { title: "Legal", desc: "Términos y privacidad antes de poder cobrarle a nadie." },
];

// --- 3. Lo que trae resuelto ----------------------------------------------
export const features = [
    { title: "Entrar y salir", desc: "Supabase Auth, con el token verificado en tu servidor sin una llamada de red por petición." },
    { title: "Cobrar", desc: "Stripe y Lemon Squeezy tras una interfaz común. Eliges por plan, sin duplicar la lógica." },
    { title: "Dar acceso", desc: "Un único sitio del código decide quién ha pagado. Ninguna ruta puede saltárselo." },
    { title: "Guardar datos", desc: "SQLModel y migraciones con Alembic, filtradas para no tocar las tablas de Supabase." },
    { title: "Proteger", desc: "Dos cerrojos: permisos de tabla y políticas RLS. Un olvido en una ruta no filtra datos ajenos." },
    { title: "Avisar", desc: "Correos transaccionales con Resend, y sin clave se registran en el log en vez de romper nada." },
    { title: "Saber qué pasó", desc: "Logs en JSON con un identificador por petición que viaja en todas sus líneas." },
    { title: "Repartir acceso", desc: "Códigos de un solo uso para dar entrada a un repositorio privado sin invitar a mano." },
];

// --- 4. La pieza en detalle: el camino del dinero -------------------------
export const money = {
    title: "El camino del dinero",
    lead: "Es la parte que, cuando falla, falla en silencio: el cliente paga y no recibe nada. Nadie se entera hasta que escribe.",
    items: [
        "Un webhook que falla devuelve 500, no 200. Un 200 le dice a Stripe «hecho» y no vuelve a intentarlo nunca.",
        "La marca de procesado y su efecto se guardan en la misma transacción, así que un reintento no se descarta como duplicado sin haberse aplicado.",
        "Clave única por (proveedor, evento): Stripe entrega al menos una vez, y sin esto un reintento ejecuta todo dos veces.",
        "El cliente manda el identificador del plan, nunca el del precio. Si pudiera mandarlo, pagaría un euro por el plan caro.",
        "Un fallo de correo no revierte el acceso: una caída de Resend no puede dejar sin producto a quien ya ha pagado.",
    ],
    note: "Cubierto por tests, y probado contra Stripe de verdad. Que es como se encontraron los tres fallos que los tests no veían.",
};

// --- 5. Las dos skills ----------------------------------------------------
export const skills = [
    {
        name: "/astillero-ship-setup",
        title: "De repo clonado a kit arrancando",
        desc: "Mira en qué punto estás, ejecuta lo mecánico y para solo donde tienes que entrar tú a un panel. Cada fase acaba en una comprobación que se ejecuta, no en un «ya debería funcionar».",
    },
    {
        name: "/astillero-ship-build",
        title: "De ahí a tu producto",
        desc: "Traduce las funciones de tu proyecto a ficheros concretos: tus planes, tus tablas con sus políticas, tus rutas con el nivel de acceso que decidas. Una función cada vez, hasta verla funcionar.",
    },
];

// --- 6. Stack -------------------------------------------------------------
export const technologies = ["Python 3.12+", "FastAPI", "Next.js", "Supabase", "PostgreSQL", "Stripe", "Alembic", "shadcn/ui"];

// --- 7. Tres pasos --------------------------------------------------------
export const steps = [
    { title: "Clona el repositorio", desc: "Acceso inmediato, con las skills dentro. No hay nada que instalar aparte." },
    { title: "Deja que se configure", desc: "La skill de arranque te pide las claves una a una y las escribe por ti. Tú solo entras a Supabase." },
    { title: "Construye lo tuyo", desc: "Con el kit ya funcionando, la segunda skill convierte tu idea en tablas, rutas y pantallas." },
];

// --- 8. Para quién es -----------------------------------------------------
export const forYou = [
    "Sabes Python y no quieres aprender el ecosistema de JavaScript solo para poder cobrar.",
    "Tienes una idea y no quieres gastar las primeras semanas montando login y pagos otra vez.",
    "Has montado esto antes y sabes lo fácil que es dejarse un fallo en el webhook.",
    "Trabajas con un agente de IA y quieres que genere código que encaje, no un estilo nuevo por fichero.",
];

export const notForYou = [
    "Estás empezando con Python: primero el lenguaje, luego esto.",
    "Quieres una plantilla bonita: el kit no trae identidad visual a propósito.",
    "Buscas código abierto para redistribuir: la licencia es propietaria.",
];

// --- 9. Comparativa -------------------------------------------------------
export const comparison = {
    against: {
        title: "Montarlo tú",
        items: [
            "Semanas antes de la primera línea de producto",
            "Los fallos del camino del dinero se descubren cobrando",
            "Cada proyecto nuevo, otra vez desde cero",
            "El agente de IA inventa un estilo distinto en cada fichero",
        ],
    },
    favor: {
        title: "Empezar con el kit",
        items: [
            "El primer día escribes tu producto, no la fontanería",
            "Los fallos caros ya están cerrados y cubiertos por tests",
            "El mismo stack en todos tus proyectos",
            "Convenciones escritas que el agente sigue",
        ],
    },
};

// --- 10. Precio -----------------------------------------------------------
// Dos vias de acceso, a proposito: la comunidad lo tiene incluido.
export const access = {
    community: {
        title: "Desde El Astillero",
        price: "Incluido",
        desc: "Si estás en la comunidad, el kit entra con tu suscripción.",
        items: [
            "Acceso al repositorio privado y a sus actualizaciones",
            "Las dos skills de arranque y construcción",
            "Todo lo demás de la comunidad",
        ],
        cta: "Ver El Astillero",
    },
    direct: {
        title: "Solo el kit",
        desc: "Un pago. El repositorio es tuyo y las actualizaciones también.",
        items: [
            "Acceso al repositorio privado, para siempre",
            "Las dos skills de arranque y construcción",
            "Las 5 guías de configuración paso a paso",
            "Proyectos ilimitados, tuyos o de clientes",
        ],
        cta: "Conseguir el kit",
    },
};

// Vacio a proposito: solo testimonios reales, con nombre y permiso.
export const testimonials = [];

export const faq = [
    { q: "¿Qué es exactamente lo que compro?", a: "Acceso a un repositorio privado de GitHub con el kit completo: backend en FastAPI, frontend en Next.js, las guías de configuración y las dos skills que te guían al montarlo. Se clona y se empieza a trabajar encima." },
    { q: "¿Por qué Python y no Next.js como todos?", a: "Porque casi todos los boilerplates que existen son de JavaScript, y mucha gente que sabe Python acaba aprendiendo otro ecosistema entero solo para poder cobrar. Aquí el backend es FastAPI. El frontend sí es Next.js, porque para una interfaz web es la herramienta correcta, pero es la parte que menos vas a tocar." },
    { q: "¿Hace falta saber FastAPI o Supabase?", a: "No de antemano. Las guías explican cada servicio paso a paso y las skills hacen contigo la configuración. Sí hace falta saber Python: el kit acelera a quien programa, no sustituye el aprender." },
    { q: "¿Trae diseño?", a: "No, y es deliberado. Trae shadcn/ui con sus valores por defecto y ningún color escrito en los componentes: los colores salen de un fichero de tokens. Cualquier identidad que trajera sería lo primero que tendrías que arrancar." },
    { q: "¿Puedo usarlo en varios proyectos?", a: "Sí, en todos los que quieras, tuyos o de clientes, y puedes vender lo que construyas. Lo que no puedes es redistribuir el kit en sí. El código que escribas tú es enteramente tuyo." },
    { q: "¿Recibo actualizaciones?", a: "Sí. Mantienes el acceso al repositorio, así que las traes con un git pull cuando te interesen." },
];

// Se reutiliza el bloque de comunidad del curso: es la misma comunidad.
export { community } from "./curso";
