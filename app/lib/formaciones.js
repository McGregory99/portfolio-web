import { CHECKOUT_URL, COVER, PRICE, PRICE_NOTE, community } from "./curso";

// Las dos formaciones, en el orden en que se muestran. El contenido vive en
// curso.js; aqui solo se compone lo que necesitan las tarjetas.
export const formaciones = [
    {
        key: "el-astillero",
        eyebrow: "Comunidad",
        title: community.name,
        description: "Roadmap por proyectos, retos mensuales, masterclasses y feedback en una comunidad privada.",
        image: community.image,
        href: community.url,
        external: true,
        // Sin precio hasta que community.annualPrice exista.
        price: community.annualPrice,
        priceNote: community.priceNote,
        cta: "Entrar en Skool →",
    },
    {
        key: "maestro-webapps",
        eyebrow: "Python Web Dev",
        title: "Tu Primera WebApp con Python",
        description: "FastAPI · Streamlit · Supabase · Docker · IA. Proyecto completo en 14 días.",
        image: COVER,
        href: "/maestro-webapps",
        external: false,
        price: PRICE,
        priceNote: PRICE_NOTE,
        // Enrolment is closed: the card is greyed out and not clickable.
        closed: true,
        cta: "Cerrado",
    },
];

export { CHECKOUT_URL };
