// Tools built for clients with Velko Solutions, shown on /proyectos.
// Title renders as "client: tagline". `media` is a silent looping GIF of the tool in use.
export const clientProjects = [
    {
        client: "SyS Oenological",
        tagline: "El almacén que sabe qué caduca antes",
        sector: "Distribución enológica · Valladolid",
        description: [
            "SyS Oenological reparte productos enológicos, consumibles y maquinaria a bodegas desde Valladolid, y buena parte de lo que vende va por lotes con fecha de caducidad.",
            "Su plataforma de almacén y ventas lleva el stock en tiempo real por producto, formato y lote. Los albaranes sirven primero lo que antes caduca y se saltan lo caducado, y con el código de un lote se ve a qué clientes llegó, en qué albarán y cuánto queda en almacén. Si entra mercancía o sale un albarán, los saldos se actualizan solos en la pantalla de todos.",
            "Del presupuesto al pedido y al albarán sin reescribir nada, con entregas parciales y PDF numerado. Cada perfil ve solo lo que le toca: el almacén no ve importes, la comercial no ve márgenes y gerencia tiene su panel con ventas, caducidades y mejores clientes.",
        ],
        media: { src: "/clients/sys-oenological.gif", width: 960, height: 565 },
        url: "https://sys-oenological.vercel.app",
    },
    {
        client: "Grupo Campo",
        tagline: "Diez mil contactos, una sola ficha",
        sector: "Medios agrarios y eventos · Valladolid",
        description: [
            "Grupo Campo edita Revista Campo y MásCyL y organiza eventos con Máxima Comunicación. Entre las tres marcas suman entre 10.000 y 15.000 contactos repartidos en los Excel de cada departamento.",
            "Su panel comercial los une en una ficha única por persona y empresa: la misma persona puede ser agricultor, suscriptor y asistente a un congreso, con su historial y quién la atiende en cada área. Los segmentos por perfil, cultivo y territorio excluyen solos a quien no dio permiso, y al invitar a un evento avisa de quién ya tiene invitación.",
            "Las propuestas se montan desde el catálogo de tarifas de cada marca y quedan en la ficha de la empresa. Dirección ve la facturación por origen frente al año anterior, y cada perfil entra con sus propios permisos.",
        ],
        media: { src: "/clients/grupo-campo.gif", width: 960, height: 567 },
        url: "https://grupo-campo-demo.vercel.app",
    },
];
