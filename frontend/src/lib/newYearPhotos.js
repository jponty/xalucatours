import { distinctGalleryPhotos, galleryPhotoIdentity } from "./galleryPhotoIdentity";
import { moroccoPhotoCaption } from "./moroccoPhotos";
import { NEW_YEAR_ITINERARY_PHOTOS } from "./newYearItineraryPhotos";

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

const captionKey = (url) => {
  const base = url?.split(/[?#]/)[0];
  return base?.match(/(?:^|\/)xaluca\/((?:library|slots)\/[^?#]+)$/)?.[1] || base;
};
const captions = new Map(Object.entries(photos).map(([key, [, caption]]) => [captionKey(urlFor(key)), caption]));
const additionsBySource = new Map(Object.values(NEW_YEAR_ITINERARY_PHOTOS).flat()
  .map(photo => [galleryPhotoIdentity(photo.src), photo]));

export const newYearPhotoDetail = (url) => additionsBySource.get(galleryPhotoIdentity(url));

export function newYearPhotoCaption(url, lang) {
  return newYearPhotoDetail(url)?.caption?.[lang] || captions.get(captionKey(url))?.[lang] || moroccoPhotoCaption(url, lang);
}

export function newYearDefaultGallery(day, legacy) {
  // The chosen stage photo leads; an existing editorial selection is retained
  // as another slide. Preserve the remaining order, skipping the same object
  // delivered from different CDN/proxy URLs.
  const additions = (NEW_YEAR_ITINERARY_PHOTOS[day.id] || []).map(photo => photo.src);
  const sources = [...(!legacy?.cleared ? [day.image, legacy?.url] : []), ...(extraPhotos[day.id] || []), ...additions];
  return distinctGalleryPhotos(sources, (url) => url).map((url) => ({ url, alt: null }));
}
