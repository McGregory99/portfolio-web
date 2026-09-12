// La pagina es un componente de cliente y no puede exportar `metadata`, asi
// que el titulo y la descripcion propios viven aqui. Importan mas que en el
// resto del sitio: esta es la URL que se pega en un mensaje o en un tuit, y
// sin esto hereda el titulo generico del portfolio.
//
// PENDIENTE: una imagen para compartir (openGraph.images). No se declara
// ninguna a proposito mientras no exista el fichero: una ruta rota da peor
// resultado que ninguna imagen.

export const metadata = {
    title: "Astillero Ship Kit — Lanza tu SaaS con Python",
    description:
        "Starter kit de SaaS en Python: FastAPI, Supabase y Stripe, con la autenticación, los cobros y el despliegue ya resueltos. Para empezar por tu producto y no por los cimientos.",
    openGraph: {
        title: "Astillero Ship Kit — Lanza tu SaaS con Python",
        description:
            "FastAPI, Supabase y Stripe con las decisiones caras ya tomadas y el camino del dinero cubierto por tests.",
        type: "website",
    },
};

export default function Layout({ children }) {
    return children;
}
