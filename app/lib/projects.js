// Project status: the label shown in the hover tooltip; `logo` styles the tile image.
export const PROJECT_STATUS = {
    ready: {
        label: "Listo",
        text: "text-emerald-400",
    },
    development: {
        label: "In development",
        text: "text-amber-400",
    },
    deprecated: {
        label: "Deprecated",
        text: "text-red-400",
        logo: "grayscale",
    },
};

// Personal projects, shown as icons on the home page and on /proyectos.
// `label` renders a small caption under the icon (for logos without the name).
// `padded` adds white margin around logos that would otherwise fill the whole tile.
// `status` is a key of PROJECT_STATUS. `url: null` makes the tile non-clickable.
export const projects = [
    { name: "Barrel", image: "/projects_logo/barrel.svg", url: "https://barrel.goyocancio.es", label: "Barrel", status: "ready", blurb: "Juegos y apps de Windows en Macs con Apple Silicon. Gratis y open source." },
    { name: "0 A.D. en el navegador", image: "/projects_logo/0ad.png", url: "https://github.com/McGregory99/0ad-web", label: "0 A.D.", status: "development", blurb: "El juego de estrategia 0 A.D. portado a WebAssembly: se juega en Chrome sin instalar nada." },
    { name: "OnAir", image: "/projects_logo/onair.svg", url: "https://onair.goyocancio.es", label: "OnAir", status: "development", blurb: "App ligera de macOS para emitir en directo: cámara y pantalla, diseños en un clic y directo a YouTube." },
    { name: "Alisio", image: "/projects_logo/alisio.svg", url: "https://alisio.goyocancio.es", label: "Alisio", status: "ready", blurb: "Mundo 3D de la estación de Maspalomas con los pases reales de los satélites Sentinel, calculados en el navegador." },
    { name: "A dónde llego", image: "/projects_logo/adondellego.svg", url: "https://adondellego.goyocancio.es", padded: true, status: "ready", blurb: "Mapa de Valladolid que muestra hasta dónde llegas en autobús y andando en un tiempo dado, con datos abiertos de AUVASA." },
    { name: "Blockhead Apps", image: "/projects_logo/blockheadapp.png", url: null, status: "deprecated", blurb: "Sube una foto y conviértela en un personaje estilo Minecraft en segundos." },
];
