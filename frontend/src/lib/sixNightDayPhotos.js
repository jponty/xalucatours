import { galleryPhotoIdentity } from "./galleryPhotoIdentity";
import { ATLAS_TODRA_PHOTO } from "./atlasDayPhotos";
import { VERIFIED_PLACE_PHOTOS } from "./verifiedPlacePhotos";

const T = (es, en, fr) => ({ es, en, fr });
const media = (path) => `https://xalucatours-media.b-cdn.net/xaluca/${path}`;
const photo = (path, caption, alt, legacyAlt) => ({ src: media(path), caption, alt, legacyAlt });
const identity = galleryPhotoIdentity;
const known = (urls) => new Set(urls.map(identity));

export const SIX_NIGHT_DAY_KEYS = {
  atlas: "viajes.marrakech_ergchebbi.programa_6n_7d.day.4.dia-4",
  erg: "viajes.marrakech_ergchebbi.programa_6n_7d.day.6.dia-4",
  todra: "viajes.ergchebbi_marrakech.programa_6n_7d.day.4.dia-todra-dades",
  mgoun: "viajes.ergchebbi_marrakech.programa_6n_7d.day.5.dia-atlas-mgoun",
  arrival: "viajes.marrakech_ergchebbi_marrakech.programa_6n_7d.day.1.dia-1",
  crossing: "viajes.marrakech_ergchebbi_marrakech.programa_6n_7d.day.3.dia-1",
};
const days = SIX_NIGHT_DAY_KEYS;
const oman = media("library/unsplash_12IHVEFRacQ_096a5556.jpg"); // Giorgio Parravicini, Muscat (Unsplash 12IHVEFRacQ).
const todraEditor = photo("library/pexels_33530297_3a0f2088.jpg",
  T("Gargantas del Todra", "Todra Gorges", "Gorges du Todra"),
  T("Visitantes junto al río, entre las paredes rojizas de las gargantas del Todra", "Visitors by the river between the red rock walls of the Todra Gorges", "Visiteurs au bord de la rivière entre les parois rougeâtres des gorges du Todra"),
);
const mgoun = VERIFIED_PLACE_PHOTOS["poi.gargantas-mgoun.gallery.0"];
const boutaghrar = VERIFIED_PLACE_PHOTOS["poi.boutaghrar.gallery.1"];
const dades = photo("library/pexels_28804535_91cddd0a.jpg",
  T("Carretera del Dadès", "Dadès road", "Route du Dadès"),
  T("Curvas cerradas de la carretera entre las laderas ocres del Dadès", "Tight bends in the road between the ochre slopes of the Dadès", "Lacets serrés de la route entre les versants ocre du Dadès"),
);
const ergChebbi = photo("slots/landmark.erg-chebbi-duna.gallery.0/4b75b467f54b4d2d842cb5b7921eeaea.webp",
  T("El sol bajo sobre el Erg Chebbi", "Low sun over Erg Chebbi", "Soleil bas sur l’erg Chebbi"),
  T("Dos siluetas sobre una duna del Erg Chebbi, con el sol bajo en el horizonte", "Two silhouettes on an Erg Chebbi dune, with the sun low on the horizon", "Deux silhouettes sur une dune de l’erg Chebbi, avec le soleil bas sur l’horizon"),
);
export const TIZI_PASS_PHOTO = {
  src: "/gallery-photos/tizi-ntichka-road.jpg",
  caption: T("Paso del Tizi n’Tichka", "Tizi n’Tichka pass", "Col du Tizi n’Tichka"),
  alt: T("Carretera de montaña que serpentea por las laderas ocres del Alto Atlas", "Mountain road winding through the ochre slopes of the High Atlas", "Route de montagne serpentant sur les versants ocre du Haut Atlas"),
  credit: {
    source: "https://commons.wikimedia.org/wiki/File:Tizi_n%27Tichka.jpg",
    author: "AbdelCharaf",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
};

const marrakech = [
  photo("library/add7ee6bd6e54bc592f6ea9964b45e6b.webp",
    T("La Kutubía de Marrakech", "The Koutoubia in Marrakech", "La Koutoubia à Marrakech"),
    T("Minarete de la Kutubía entre palmeras, reflejado en un estanque", "Koutoubia minaret among palm trees, reflected in a pool", "Minaret de la Koutoubia parmi les palmiers, reflété dans un bassin"),
    "Marrakech · Tizi n'Tichka · Aït Ben Haddou · Boumalne Dades",
  ),
  photo("library/aab4816042934ae6a0aec7c45709eabf.webp",
    T("Babuchas en el zoco", "Slippers in the souk", "Babouches au souk"),
    T("Hileras de babuchas de colores en un puesto del zoco", "Rows of colourful slippers on a souk stall", "Rangées de babouches colorées sur un étal du souk"),
  ),
  photo("library/80e0a51871414a7482b5eb43b323821c.webp",
    T("Escena de la plaza", "A scene in the square", "Une scène sur la place"),
    T("Dos hombres sentados junto a serpientes y cestas en la plaza", "Two men sitting beside snakes and baskets in the square", "Deux hommes assis près de serpents et de paniers sur la place"),
  ),
  photo("library/748ac22ce5b948cbbcbfd0b4b34d0733.webp",
    T("Jemaa el-Fna iluminada", "Jemaa el-Fna after dark", "Jemaa el-Fna illuminée"),
    T("Puestos iluminados de Jemaa el-Fna, con la Kutubía al fondo", "Lit stalls in Jemaa el-Fna, with the Koutoubia behind", "Étals illuminés de Jemaa el-Fna, avec la Koutoubia en arrière-plan"),
  ),
];
const highAtlas = [
  photo("library/unsplash_jVGJLtuxCyg_fb0eb485.jpg",
    T("Aït Ben Haddou y el valle", "Aït Ben Haddou and the valley", "Aït Ben Haddou et la vallée"),
    T("Ksar de Aït Ben Haddou sobre una colina, con árboles en el fondo del valle", "Ksar of Aït Ben Haddou on a hill above the trees on the valley floor", "Ksar d’Aït Ben Haddou sur une colline, au-dessus des arbres du fond de vallée"),
  ),
  photo("library/unsplash_vE8IwqYHCb4_78db0f99.jpg",
    T("Construcciones de tierra de Aït Ben Haddou", "Earthen buildings of Aït Ben Haddou", "Constructions en terre d’Aït Ben Haddou"),
    T("Casas y torres de tierra agrupadas en una ladera de Aït Ben Haddou", "Earthen houses and towers clustered on a hillside in Aït Ben Haddou", "Maisons et tours en terre regroupées sur un versant d’Aït Ben Haddou"),
  ),
];
const dadesHotel = [
  photo("slots/poi.xaluca-dades.gallery.1/b6a1de75562849f5960aef40999b50d2.webp",
    T("Vista hacia el Dadès", "View towards the Dadès", "Vue vers le Dadès"),
    T("Edificios ocres al pie de las montañas, vistos entre árboles", "Ochre buildings at the foot of the mountains, seen through the trees", "Bâtiments ocre au pied des montagnes, vus entre les arbres"),
  ),
  photo("slots/landmark.xaluca-dades.gallery.1/2a003d2b0cf84cec87abf2c1f8a74da0.webp",
    T("Terraza del Hotel Xaluca Dadès", "Terrace at Hotel Xaluca Dadès", "Terrasse de l’hôtel Xaluca Dadès"),
    T("Sillas en una terraza frente a unas laderas iluminadas por el sol", "Chairs on a terrace overlooking sunlit slopes", "Chaises sur une terrasse face à des versants ensoleillés"),
  ),
  photo("slots/landmark.xaluca-dades.gallery.0/946d733516dd40d4821db98c693162dc.webp",
    T("Edificios del Dadès", "Buildings in the Dadès", "Bâtiments du Dadès"),
    T("Edificios de tierra en la ladera, iluminados por una luz dorada", "Earthen buildings on the hillside in golden light", "Bâtiments en terre à flanc de colline dans une lumière dorée"),
  ),
  photo("slots/landmark.xaluca-dades.gallery.0/bea01c71611047219479bb380d7a4827.webp",
    T("Hotel Xaluca Dadès", "Hotel Xaluca Dadès", "Hôtel Xaluca Dadès"),
    T("Entrada entre palmeras a un edificio ocre con torres almenadas", "Entrance flanked by palms leading to an ochre building with crenellated towers", "Entrée bordée de palmiers devant un bâtiment ocre aux tours crénelées"),
  ),
];
const copiedErgPhotos = [
  oman,
  ...[
    "library/6d7f554a88b6429ab654fb5b867542fa.webp",
    "library/3df4585d406448f98e3de2caae39835c.webp",
    "slots/landmark.khamlia-gnawa.gallery.2/8f15dd2b891b4c40ae083ca6cd473f07.webp",
    "slots/landmark.khamlia-gnawa.gallery.0/d2db667652e048acb67137312faece33.webp",
    "slots/landmark.khamlia-gnawa.gallery.1/a67192a4cd86400395f4f522bf8515a6.webp",
    "slots/poi.kasbah-xaluca-erfoud.gallery.1/7d10f82ccc5441dfaeb609d1d515ad01.webp",
    "slots/poi.kasbah-xaluca-erfoud.gallery.1/3ba8e97f9f464cf699d8074ab681694b.webp",
    "slots/landmark.kasbah-xaluca.gallery.0/b39c943787ea439ba25ebf185d1c1ec3.webp",
  ].map(media),
];
const rules = {
  [days.atlas]: { retire: known(copiedErgPhotos), insert: [boutaghrar, dades, ATLAS_TODRA_PHOTO] },
  [days.erg]: { retire: known([oman]), insert: [ergChebbi] },
  [days.mgoun]: { retire: known([todraEditor.src]), insert: [mgoun] },
  [days.arrival]: { retire: known([...highAtlas, ...dadesHotel].map(({ src }) => src)), insert: [], empty: marrakech[0] },
  [days.crossing]: { retire: known(marrakech.map(({ src }) => src)), insert: [TIZI_PASS_PHOTO] },
};
const reviews = {
  [days.atlas]: rules[days.atlas].insert,
  [days.erg]: [ergChebbi],
  [days.todra]: [todraEditor],
  [days.mgoun]: [mgoun],
  [days.arrival]: marrakech,
  [days.crossing]: [TIZI_PASS_PHOTO, ...highAtlas, ...dadesHotel],
};

// Render only: leave every stored photo and its metadata intact. Remove
// known misplaced files for this day even if a newer selection was added.
export function correctSixNightDayGallery(key, images) {
  const rule = rules[key];
  if (!rule || !images?.some(({ url }) => rule.retire.has(identity(url)))) return images;
  const keep = images.filter(({ url }) => !rule.retire.has(identity(url)));
  const existing = known(keep.map(({ url }) => url));
  const insert = rule.insert.filter(({ src }) => !existing.has(identity(src))).map(({ src }) => ({ url: src }));
  let inserted = false;
  const updated = images.flatMap((image) => {
    if (!rule.retire.has(identity(image.url))) return [image];
    if (inserted) return [];
    inserted = true;
    return insert;
  });
  return updated.length || !rule.empty ? updated : [{ url: rule.empty.src }];
}

export function sixNightDayPhotoCopy(key, src) {
  return src ? reviews[key]?.find((p) => identity(p.src) === identity(src)) : null;
}
