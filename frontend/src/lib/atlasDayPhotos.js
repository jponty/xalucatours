import { galleryPhotoIdentity } from "./galleryPhotoIdentity";
import { MOROCCO_PHOTOS } from "./moroccoPhotos";
import { SIDIALI_LAKE_PHOTOS, VERIFIED_PLACE_PHOTOS } from "./verifiedPlacePhotos";

const T = (es, en, fr) => ({ es, en, fr });
const media = (path) => `/api/files/xaluca/${path}`;
const me78 = "viajes.marrakech_ergchebbi.programa_7n_8d.day.";
const mgounKey = `${me78}4.dia-4`;
const todraKey = `${me78}5.dia-5`;
const sidiAliKey = "viajes.gransur.ozz_sidiali_fez.programa_6n_7d.day.5.ozf67-d5";
const mgoun = VERIFIED_PLACE_PHOTOS["poi.gargantas-mgoun.gallery.0"];
const boutaghrar = VERIFIED_PLACE_PHOTOS["poi.boutaghrar.gallery.1"];
const sidiAli = SIDIALI_LAKE_PHOTOS[1];
export const ATLAS_TODRA_PHOTO = {
  src: "/gallery-photos/todra-gorge-road.jpg",
  caption: T("Gargantas del Todra", "Todra Gorges", "Gorges du Todra"),
  alt: T(
    "Carretera y palmeras entre las laderas rocosas de las gargantas del Todra",
    "Road and palm trees between the rocky slopes of the Todra Gorges",
    "Route et palmiers entre les versants rocheux des gorges du Todra",
  ),
  credit: {
    source: "https://commons.wikimedia.org/wiki/File:Road_through_Todgha_Gorge.jpg",
    author: "ThartmannWiki",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
};
const khamlia = {
  src: media("slots/landmark.khamlia-gnawa.gallery.0/d2db667652e048acb67137312faece33.webp"),
  caption: T("Música gnaoua junto al fuego", "Gnawa music by the fire", "Musique gnaoua au coin du feu"),
  alt: T(
    "Músicos gnaoua con tambores y crótalos junto a una hoguera",
    "Gnawa musicians with drums and metal castanets beside a fire",
    "Musiciens gnaoua avec tambours et crotales près d’un feu",
  ),
};
const ziz = {
  // This editor upload is another copy of the same Pexels original (36430916)
  // already identified as the Ziz palm grove in the destination photo bank.
  src: media("library/pexels_36430916_81fc2607.jpg"),
  caption: T("Palmeral del valle del Ziz", "Palm grove in the Ziz Valley", "Palmeraie de la vallée du Ziz"),
  alt: T(
    "Palmeral del Ziz y edificios de color ocre vistos desde una ladera rocosa",
    "Ziz palm grove and ochre buildings seen from a rocky slope",
    "Palmeraie du Ziz et bâtiments ocre vus depuis un versant rocheux",
  ),
};
const caravan = media("slots/poi.kasbah-tombouctou.gallery.0/5b59d766057147429f647577be21971a.webp");
const identity = galleryPhotoIdentity;
const matches = (src, expected) => Boolean(src) && identity(src) === identity(expected);
const replacements = new Map([
  [mgounKey, [khamlia.src, mgoun]],
  [todraKey, [ziz.src, ATLAS_TODRA_PHOTO]],
  [sidiAliKey, [caravan, sidiAli]],
]);

// Exact fingerprint of the published Khamlia/Erfoud gallery copied into
// M’Goun. A partial match is not enough to replace an editor's gallery.
const copiedKhamliaGallery = [
  khamlia.src,
  media("slots/landmark.khamlia-gnawa.gallery.1/a539a1ee5647446aa9eec36c512fe257.webp"),
  media("slots/landmark.khamlia-gnawa.gallery.2/8f15dd2b891b4c40ae083ca6cd473f07.webp"),
  media("slots/landmark.khamlia-gnawa.gallery.1/a67192a4cd86400395f4f522bf8515a6.webp"),
  caravan,
  media("slots/sur-gallery-kasbahs.image.3/f7279c630350497c8df127c208014bc0.webp"),
  media("slots/poi.kasbah-xaluca-erfoud.gallery.1/7d10f82ccc5441dfaeb609d1d515ad01.webp"),
  media("slots/landmark.kasbah-xaluca.gallery.1/5aa07813e7a14470ae90af16a253fd64.webp"),
  media("slots/poi.kasbah-xaluca-erfoud.gallery.1/3ba8e97f9f464cf699d8074ab681694b.webp"),
  media("slots/landmark.kasbah-xaluca.gallery.0/3a1802acbcb7473ca7d219db02b7d519.webp"),
].map(identity);

export function atlasClonedGalleryReplacement(key, images) {
  if (key !== mgounKey || images?.length !== copiedKhamliaGallery.length) return null;
  return images.every((image, i) => identity(image?.url) === copiedKhamliaGallery[i]) ? [mgoun, boutaghrar] : null;
}

export function atlasDayPhotoReplacement(key, src) {
  const [retired, photo] = replacements.get(key) || [];
  return photo && matches(src, retired) ? photo : null;
}

export function atlasDayPhotoCopy(key, src) {
  const primary = replacements.get(key)?.[1];
  if (primary && matches(src, primary.src)) return primary;
  if (key === mgounKey && matches(src, boutaghrar.src)) return boutaghrar;
  if (key === `${me78}7.dia-4` && matches(src, khamlia.src)) return khamlia;
  if (key === `${me78}8.dia-5` && (matches(src, ziz.src) || matches(src, MOROCCO_PHOTOS.ziz))) return ziz;
  return null;
}
