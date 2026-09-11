// Contenido del curso "Tu primera webapp con Python".
// Fuente: temario y copy proporcionados por Goyo. No inventar datos aqui
// (duraciones, numero de alumnos, testimonios): si no existen, se omiten.

export const CHECKOUT_URL = "https://goyo.gumroad.com/l/tu-primera-webapp-con-python?wanted=true";
export const PRICE = "147€";
export const PRICE_NOTE = "+ IVA";
export const GUARANTEE_DAYS = 7;

// Portada del curso. Cuadrada; se recorta a 96px en las tarjetas de la home.
export const COVER = "/formaciones/tu-primera-webapp.png";

export const modules = [
    {
        code: "Intro",
        title: "Mentalidad",
        lessons: [{ n: "", title: "Mentalidad" }],
    },
    {
        code: "Módulo 0",
        title: "Setup y preparación",
        lessons: [
            { n: "0.1", title: "Presentación" },
            { n: "0.2", title: "Frontend vs Backend" },
            { n: "0.3", title: "Creando un repositorio de GitHub" },
            { n: "0.4", title: "Estructura mínima" },
            { n: "0.5", title: "Instalando dependencias" },
            { n: "0.6", title: "Push a nuestro repo" },
        ],
    },
    {
        code: "Módulo 1",
        title: "Backend con FastAPI",
        lessons: [
            { n: "1.1", title: "¿Qué vamos a hacer?" },
            { n: "1.2", title: "Endpoints" },
            { n: "1.3", title: "CORS" },
            { n: "1.4", title: "Programando nuestro backend" },
        ],
    },
    {
        code: "Módulo 2",
        title: "IA con Replicate",
        lessons: [
            { n: "2.1", title: "Introducción a Replicate" },
            { n: "2.2", title: "Cómo nos conectamos" },
            { n: "2.3", title: "API key" },
            { n: "2.4", title: "Colorizando imágenes" },
            { n: "2.5", title: "De imagen a vídeo" },
            { n: "2.6", title: "Guardando el progreso" },
        ],
    },
    {
        code: "Módulo 3",
        title: "Integrando Replicate en el backend",
        lessons: [
            { n: "3.1", title: "¿Qué vamos a hacer?" },
            { n: "3.2", title: "Volumen vs Endpoint" },
            { n: "3.3", title: "Montando el volumen /temp" },
            { n: "3.4", title: "Endpoint /colorize" },
            { n: "3.5", title: "Endpoint /generate-video" },
        ],
    },
    {
        code: "Módulo 4",
        title: "Frontend con Streamlit",
        lessons: [
            { n: "4.1", title: "¿Qué vamos a hacer?" },
            { n: "4.2", title: "Introducción a Streamlit" },
            { n: "4.3", title: "Diseñando nuestra interfaz" },
            { n: "4.4", title: "Creando la interfaz" },
            { n: "4.5", title: "Guardamos el progreso" },
        ],
    },
    {
        code: "Módulo 5",
        title: "Supabase",
        lessons: [
            { n: "5.1", title: "¿Qué vamos a hacer?" },
            { n: "5.2", title: "Autenticación con JWT" },
            { n: "5.3", title: "SQL express" },
            { n: "5.4", title: "Configurando Supabase" },
            { n: "5.5", title: "Programando: autenticación" },
            { n: "5.6", title: "Programando: registro de usuarios" },
            { n: "5.7", title: "Programando: historial" },
            { n: "5.8", title: "Guardamos el progreso" },
        ],
    },
    {
        code: "Módulo 6",
        title: "Desplegando",
        lessons: [
            { n: "6.1", title: "¿Qué vamos a hacer?" },
            { n: "6.2", title: "Despliegue del backend" },
            { n: "6.3", title: "Despliegue del frontend" },
            { n: "6.4", title: "Puliendo detalles" },
        ],
    },
    // "Módulo 7: Puliendo detalles" llego sin clases. Se anade aqui cuando existan.
];

export const lessonCount = modules.reduce((acc, m) => acc + m.lessons.length, 0);

export const outcomes = [
    "Pasas de Python “de scripts” a construir una aplicación web completa de verdad.",
    "Aprendes FastAPI para backend y APIs modernas, sin perderte en teoría.",
    "Montas una interfaz funcional con Streamlit para que tu app se vea y sea interactiva.",
    "Creas una base de datos con Supabase sin haber tocado SQL en tu vida.",
    "Implementas autenticación de usuarios: registro, login y sesiones.",
    "Containerizas con Docker para que todo funcione igual en tu PC y en producción.",
    "Aprendes despliegue real para publicar tu app y poder compartirla.",
    "Integras modelos de IA con Replicate para darle superpoderes a tu proyecto.",
    "Construyes un proyecto brutal de portfolio: revivir fotos en blanco y negro → color → vídeo animado.",
    "Terminas con el conocimiento para crear y desplegar cualquier app web con Python.",
];

export const forYou = [
    "Ya sabes lo básico de Python pero nunca has construido una app web real.",
    "Eres analista de datos y quieres aprender a convertir tus ideas en una app usable.",
    "Has hecho cursos sueltos, pero te falta un proyecto completo que una todas las piezas.",
    "Quieres un enfoque práctico y salir del bucle infinito de ver tutoriales teóricos.",
];

export const notForYou = [
    "Estás empezando desde cero y aún no manejas lo básico de Python.",
    "Buscas un curso súper teórico.",
    "No quieres programar: esto es hands-on.",
];

export const includes = [
    { title: "Vídeos grabados paso a paso", desc: "Siguiendo el proyecto de principio a fin." },
    { title: "Repositorio con el código de cada paso", desc: "Para avanzar sin atascarte y comparar tu progreso." },
    { title: "Proyecto completo", desc: "Revivir imágenes en blanco y negro → colorearlas con IA → convertirlas en un vídeo animado." },
];

export const technologies = ["FastAPI", "Streamlit", "Supabase", "Docker", "Despliegue", "Replicate"];

// Vacio a proposito: solo testimonios reales, con nombre y permiso de la persona.
export const testimonials = [];

export const faq = [
    { q: "¿Necesito experiencia previa?", a: "Necesitas lo básico de Python. Si estás empezando desde cero, este curso todavía no es para ti. No hace falta haber construido nunca una app web: eso es justo lo que vas a hacer aquí." },
    { q: "¿Cuánto tiempo tengo acceso?", a: "De por vida. Es un pago único, sin suscripción, y avanzas a tu ritmo." },
    { q: "¿Y si no encaja conmigo?", a: `Tienes ${GUARANTEE_DAYS} días de garantía. Me escribes y te devuelvo el dinero. Sin preguntas.` },
    { q: "¿Cómo se paga?", a: "A través de Gumroad, en un solo pago. El acceso es inmediato tras la compra." },
];

// --- Bloques derivados del temario para la estructura tipo codefa.st ---
// Hitos del recorrido. Sin inventar dias intermedios: se etiquetan por modulos.
export const timeline = [
    { label: "Módulos 0-1", title: "Setup y backend", desc: "Repositorio, estructura mínima y tu primera API con FastAPI." },
    { label: "Módulos 2-3", title: "IA con Replicate", desc: "Colorizas imágenes y las conviertes en vídeo desde tu backend." },
    { label: "Módulos 4-5", title: "Interfaz y usuarios", desc: "Interfaz con Streamlit. Registro, login e historial con Supabase." },
    { label: "Módulo 6", title: "Despliegue", desc: "Backend y frontend publicados. Tu app, accesible en internet." },
];

// Comparativa "mirar videos" vs "construir", con el copy propio del curso.
export const comparison = {
    against: { title: "Mirar vídeos", items: ["Teoría de relleno", "Explicaciones de dos horas por concepto", "Cursos sueltos que no unen las piezas", "El bucle infinito de tutoriales"] },
    favor: { title: "Construir", items: ["Cero teoría relleno", "Programas desde el primer módulo", "Un proyecto completo de principio a fin", "Sales con una app terminada y un stack reutilizable"] },
};

// Ciclo de aprendizaje.
export const flywheel = ["Aprende lo que necesitas", "Constrúyelo en tu app", "Despliégalo", "Reutiliza el stack"];

export const steps = [
    { title: "Subida de imagen B&W", desc: "El usuario sube una foto antigua. Tu app la recibe, valida y almacena en Supabase Storage." },
    { title: "Colorización con IA", desc: "Replicate ejecuta un modelo que coloriza la imagen. FastAPI orquesta la llamada." },
    { title: "Animación en vídeo", desc: "Un segundo modelo convierte la imagen en un vídeo animado. El usuario lo descarga desde Streamlit." },
];

// Comunidad. El curso va incluido en la suscripcion anual.
// annualPrice: null hasta que exista un precio publico (no se inventa).
export const community = {
    name: "El Astillero",
    url: "https://www.skool.com/astillero/about",
    image: "/formaciones/el-astillero.jpg",
    annualPrice: null,
    priceNote: "al año",
    perks: [
        "Roadmap paso a paso: de la idea al despliegue y la monetización",
        "Metodología por proyectos, con avances semanales en el tuyo",
        "Plantillas, ideas de proyecto y GPTs entrenados",
        "Retos mensuales con premios y feedback",
        "Masterclasses, sesiones de preguntas y comunidad privada",
    ],
};
