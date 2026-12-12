import { ADVENTURE_SLOT_PHOTOS } from "./adventurePhotos";
import { ESCAPADAS_POSTCARD_PHOTOS } from "./verifiedPlacePhotos";
import { galleryPhotoIdentity } from "./galleryPhotoIdentity";

const T = (es, en, fr) => ({ es, en, fr });

export const BLOG_RALLY_COVER = ADVENTURE_SLOT_PHOTOS["aventura.exp.dakar-experience.image"];
export const BLOG_SAHARA_CTA_PHOTO = ADVENTURE_SLOT_PHOTOS["aventura.exp.experiencias-nomadas.image"].src;

const DROMEDARY_COVER = {
  src: "/gallery-photos/erg-chebbi-dromedary-caravan.jpg",
  focusClass: "object-[center_72%]",
  caption: T("Caravana en Erg Chebbi, Merzouga", "Caravan in Erg Chebbi, Merzouga", "Caravane à l’erg Chebbi, Merzouga"),
  alt: T(
    "Una caravana de dromedarios atraviesa las dunas anaranjadas de Erg Chebbi",
    "A dromedary caravan crosses the orange dunes of Erg Chebbi",
    "Une caravane de dromadaires traverse les dunes orangées de l’erg Chebbi",
  ),
  credit: {
    author: "Merzougaloisirs",
    source: "https://commons.wikimedia.org/wiki/File:Cavalier_de_chameaux_au_passage_dans_une_dune_de_sable_au_Maroc.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
};

// Match the reviewed RankSpot files, not just their articles: a new cover sent
// by RankSpot is accepted automatically. The editor slot still takes priority.
const RANKSPOT_COVERS = new Map([
  ["excursiones-dromedario-erg-chebbi-merzouga", {
    file: "7b66155f-4983-4042-973b-9b0160f5ec07.webp",
    photo: DROMEDARY_COVER,
  }],
  ["erg-chebbi-desde-merzouga-que-hacer-en-las-dunas", {
    file: "335dc061-4553-415b-b556-a3cd838aa846.webp",
    photo: ESCAPADAS_POSTCARD_PHOTOS.ergChebbiCamp,
  }],
]);

export function reviewedRankspotCover(slug, value) {
  const entry = RANKSPOT_COVERS.get(slug);
  if (!entry || !value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && url.hostname === "rankspot-space.sfo3.digitaloceanspaces.com"
        && url.pathname.split("/").at(-1) === entry.file) return entry.photo;
  } catch { /* Leave unrecognised sources alone. */ }
  return undefined;
}

export const blogCoverSlot = (slug) => `blog.${slug}.cover`;

export function isBlogCoverActive(photo, saved) {
  return Boolean(photo && !saved?.cleared && (!saved?.url
    || galleryPhotoIdentity(saved.url) === galleryPhotoIdentity(photo.src)));
}

// Descriptions follow the actual, reviewed file. Unidentified cover photos
// can remain background decoration instead of getting an invented alt text.
const REVIEWED_EDITOR_COVERS = new Map([
  ["musica-gnaoua-essaouira-sur", [
    "/api/files/xaluca/slots/landmark.khamlia-gnawa.gallery.0/d2db667652e048acb67137312faece33.webp",
    T("Músicos gnaoua reunidos alrededor de una hoguera", "Gnawa musicians gathered around a fire", "Des musiciens gnaoua réunis autour d’un feu"),
  ]],
  ["que-comer-sur-marruecos", [
    "/api/files/xaluca/library/965987ebe8de4088a8144cd0c7786e5b.webp",
    T("Vaso de té a la menta junto a dulces marroquíes", "A glass of mint tea beside Moroccan pastries", "Un verre de thé à la menthe à côté de pâtisseries marocaines"),
  ]],
  ["rutas-4x4-anti-atlas-draa", [
    "/api/files/xaluca/slots/viajes.atlas_desierto.programa_4n_5d.day.dia-3.image/8fb9a53ec54a464fbc682273ff9af743.webp",
    T("Un 4×4 cruza dunas anaranjadas surcadas por huellas", "A 4×4 crosses orange dunes marked by tyre tracks", "Un 4×4 traverse des dunes orangées sillonnées de traces de pneus"),
  ]],
  ["ruta-kasbahs-valle-draa", [
    "/api/files/xaluca/library/pexels_19190929_671af9b4.jpg",
    T("Edificios de tierra y torres de adobe en una ladera", "Earthen buildings and adobe towers on a hillside", "Bâtiments en terre et tours en pisé sur un versant"),
  ]],
]);

export function describeBlogCover(post, src, lang) {
  const source = galleryPhotoIdentity(src);
  if (!source) return undefined;
  const editor = REVIEWED_EDITOR_COVERS.get(post.slug);
  if (editor && source === galleryPhotoIdentity(editor[0])) return editor[1][lang];
  const photo = post.coverPhoto;
  if (photo && source === galleryPhotoIdentity(photo.src)) return photo.alt[lang];
  return undefined;
}
