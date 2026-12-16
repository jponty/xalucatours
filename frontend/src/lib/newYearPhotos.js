import { distinctGalleryPhotos } from "./galleryPhotoIdentity";
import { moroccoPhotoCaption } from "./moroccoPhotos";

export const NEW_YEAR_ROUTE_ID = "tourFinDeAno2025";
export const newYearPhotoSlot = (dayId) => `findeano.day.${dayId}.image`;

const MEDIA = "https://xalucatours-media.b-cdn.net/xaluca/";
const T = (es, en, fr) => ({ es, en, fr });
const belleEtoile = (n) => new URL(
  `https://cdn.visitxaluca.com/10. CAMPAMENTO LA BELLE ETOILE DELUXE MINI/1. Generales/Campamento La Belle Etoile Deluxe Mini - Generales - LeoGerzon-${n}.jpg?width=1280&quality=80`,
).href;
const photos = {
  dadesHotel: ["slots/landmark.xaluca-dades.gallery.1/2a003d2b0cf84cec87abf2c1f8a74da0.webp",
    T("Terraza del Hotel Xaluca Dadès", "Terrace at Hotel Xaluca Dadès", "Terrasse de l’hôtel Xaluca Dadès")],
  amskar: ["library/migrated_7305e8992bb54a13bffb15e588faf7b0.webp",
    T("Valle y campos de Amskar", "Valley and fields near Amskar", "Vallée et champs près d’Amskar")],
  erfoud: ["library/2e5b59ca16f64847a3be55e448218f34.webp",
    T("Entrada iluminada de Kasbah Xaluca, Erfoud", "Illuminated entrance to Kasbah Xaluca, Erfoud", "Entrée éclairée de la Kasbah Xaluca, Erfoud")],
  todraWalk: ["library/pexels_23551283_9171fb9a.jpg",
    T("Sendero entre las paredes del Todra", "Path between the walls of the Todra Gorge", "Sentier entre les parois des gorges du Todra")],
  belleEtoile: [belleEtoile(24),
    T("Haimas de La Belle Étoile en el Erg Chebbi", "La Belle Étoile tents in Erg Chebbi", "Tentes de La Belle Étoile dans l’Erg Chebbi")],
  tracks: [belleEtoile(25),
    T("Un 4×4 de Xaluca entre las haimas", "A Xaluca 4×4 among the tents", "Un 4×4 Xaluca entre les tentes")],
  caravan: ["slots/landmark.merdani.gallery.2/9ee133f4e1a64efbaaedad0024c24ebd.webp",
    T("Caravana de dromedarios entre las dunas", "Camel caravan among the dunes", "Caravane de dromadaires dans les dunes")],
  bivouacEvening: ["slots/landmark.bivouac-luxe.gallery.1/4c2b86582abc4568884a565f4ef24842.webp",
    T("Haimas y alfombras en el campamento al atardecer", "Tents and rugs at the desert camp at dusk", "Tentes et tapis au campement à la tombée du jour")],
  gnawa: ["slots/landmark.khamlia-gnawa.gallery.0/d2db667652e048acb67137312faece33.webp",
    T("Músicos con tambores junto al fuego", "Musicians playing drums by the fire", "Musiciens jouant du tambour autour du feu")],
  rissani: ["slots/landmark.rissani-mercado.gallery.1/80a9b578882440b7a6cc0fe05f1a2bc7.webp",
    T("Puestos del mercado de Rissani", "Market stalls in Rissani", "Étals du marché de Rissani")],
  duneView: ["slots/landmark.mirador-desierto.gallery.0/92b73998a4254aa682b681e6815a05c1.webp",
    T("Panorámica de las dunas del Erg Chebbi", "Panoramic view of the Erg Chebbi dunes", "Vue panoramique sur les dunes de l’Erg Chebbi")],
  night: ["library/pexels_1703316_fe362842.jpg",
    T("Dunas del Sáhara marroquí bajo un cielo estrellado", "Dunes of the Moroccan Sahara under a starry sky", "Dunes du Sahara marocain sous un ciel étoilé")],
  adobe: ["library/pexels_3878114_0b214e19.jpg",
    T("Arquitectura de tierra en el sur de Marruecos", "Earthen architecture in southern Morocco", "Architecture en terre dans le sud du Maroc")],
};

const urlFor = (key) => photos[key][0].startsWith("https://") ? photos[key][0] : MEDIA + photos[key][0];
export const NEW_YEAR_COVER = urlFor("night");
export const NEW_YEAR_POSTER = urlFor("bivouacEvening");
export const NEW_YEAR_CONTACT = urlFor("duneView");
export const NEW_YEAR_BIVOUAC = urlFor("belleEtoile");

const extraPhotos = {
  "27-dic": [urlFor("dadesHotel")],
  "28-dic": [urlFor("amskar")],
  "29-dic": [urlFor("todraWalk"), urlFor("erfoud")],
  "30-dic": [urlFor("tracks"), urlFor("caravan"), NEW_YEAR_POSTER],
  "31-dic": [urlFor("gnawa"), urlFor("rissani")],
  "1-ene": [urlFor("duneView")],
};

// Original photo layers from the Xaluca Tours Canva programme, not rendered
// brochure pages. Keep these after the existing galleries' slides.
const canvaPhotos = {
  "27-dic": [ // Canva pages 6–15
    ["01-atlas-nevado", T("Cumbres nevadas del Alto Atlas", "Snow-covered peaks of the High Atlas", "Sommets enneigés du Haut Atlas")],
    ["01-ait-ben-haddou", T("El ksar de Aït Ben Haddou junto al cauce del río", "The ksar of Aït Ben Haddou beside the riverbed", "Le ksar d’Aït Ben Haddou au bord du lit de la rivière")],
  ],
  "28-dic": [ // Canva pages 16–25
    ["02-laderas-alto-atlas", T("Laderas rojizas sobre un valle del Alto Atlas", "Red slopes above a High Atlas valley", "Versants rougeâtres au-dessus d’une vallée du Haut Atlas")],
    ["02-pista-entre-montanas", T("Carretera entre montañas del Alto Atlas", "Road between mountains in the High Atlas", "Route entre les montagnes du Haut Atlas")],
  ],
  "29-dic": [ // Canva pages 26–35
    ["03-curvas-dades", T("Curvas de la carretera de las gargantas del Dadès", "Hairpin bends on the road through the Dadès Gorge", "Lacets de la route des gorges du Dadès")],
    ["03-palmeral-ruta-erfoud", T("Palmeral y casas de tierra en la ruta hacia Erfoud", "Palm grove and earthen houses on the way to Erfoud", "Palmeraie et maisons en terre sur la route d’Erfoud")],
  ],
  "30-dic": [ // Canva pages 36–44
    ["04-fosiles-marinos", T("Fósiles marinos en la roca del desierto", "Marine fossils in desert rock", "Fossiles marins dans la roche du désert")],
    ["04-faroles-campamento", T("Faroles encendidos en el campamento del desierto", "Glowing lanterns at the desert camp", "Lanternes allumées dans le campement du désert")],
  ],
  "31-dic": [ // Canva pages 45–54
    ["05-musicos-khamlia", T("Músicos gnawa en Khamlia", "Gnawa musicians in Khamlia", "Musiciens gnawa à Khamlia")],
    ["05-merdani", T("Ruinas de adobe del antiguo poblado de Merdani", "Adobe ruins of the old village of Merdani", "Ruines en terre de l’ancien village de Merdani")],
  ],
  "1-ene": [ // Canva pages 55–57
    ["06-rio-y-palmeral", T("Un río junto a un palmeral, entre laderas áridas", "A river and palm grove between dry hillsides", "Un cours d’eau et une palmeraie entre des versants arides")],
    ["06-pueblo-entre-palmeras", T("Pueblo de tierra al pie de una ladera, entre palmeras", "Earthen village among palms at the foot of a hillside", "Village en terre au pied d’un versant, parmi les palmiers")],
  ],
};
const canvaUrl = (name) => `/gallery-photos/findeano2026-canva/${name}.webp`;

const captionKey = (url) => {
  const base = url?.split(/[?#]/)[0];
  return base?.match(/(?:^|\/)xaluca\/((?:library|slots)\/[^?#]+)$/)?.[1] || base;
};
const captions = new Map(Object.entries(photos).map(([key, [, caption]]) => [captionKey(urlFor(key)), caption]));
for (const [name, caption] of Object.values(canvaPhotos).flat()) captions.set(canvaUrl(name), caption);
export function newYearPhotoCaption(url, lang) {
  return captions.get(captionKey(url))?.[lang] || moroccoPhotoCaption(url, lang);
}

export function newYearDefaultGallery(day, legacy) {
  // The chosen stage photo leads; an existing editorial selection is retained
  // as another slide. Preserve the remaining order, skipping the same object
  // delivered from different CDN/proxy URLs.
  const sources = [
    ...(!legacy?.cleared ? [day.image, legacy?.url] : []),
    ...(extraPhotos[day.id] || []),
    ...(canvaPhotos[day.id] || []).map(([name]) => canvaUrl(name)),
  ];
  return distinctGalleryPhotos(sources, (url) => url).map((url) => ({ url, alt: null }));
}
