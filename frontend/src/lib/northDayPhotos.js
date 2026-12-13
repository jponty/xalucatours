import { galleryPhotoIdentity } from "./galleryPhotoIdentity";
import { ESCAPADAS_POSTCARD_PHOTOS, NORTHERN_PHOTOS, VERIFIED_PLACE_PHOTOS } from "./verifiedPlacePhotos";

const fountain = "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?fit=crop";
const marrakechSouk = "/api/files/xaluca/library/pexels_36209321_68c02463.jpg";
const MEDIA = (path) => `/api/files/xaluca/${path}`;
const RIF_78 = "viajes.norte.ciudadesimperiales_rif.programa_7n_8d.day";
const azrou = VERIFIED_PLACE_PHOTOS["poi.cedros-atlas.gallery.1"];
const copy = (es, en, fr, legacyAlt) => ({ alt: { es, en, fr }, legacyAlt });

// Scope each substitution to the audited itinerary, day, and exact file.
// The editor's saved gallery is not rewritten, and later selections win.
const corrections = {
  "viajes.norte.ciudades_imperiales.programa_6n_7d.day.1.ci-d1": [fountain, NORTHERN_PHOTOS.casablanca],
  "viajes.norte.ciudades_imperiales.programa_6n_7d.day.4.ci-d4": [fountain, ESCAPADAS_POSTCARD_PHOTOS.fezGate],
  "viajes.norte.ciudades_imperiales.programa_6n_7d.day.6.ci67-d6": [fountain, NORTHERN_PHOTOS.marrakech],
  "viajes.norte.tanger_fez.programa_4n_5d.day.5.tf45-d5": [marrakechSouk, NORTHERN_PHOTOS.fezAirport],
  "viajes.norte.tanger_fez.programa_5n_6d.day.6.tf56-d6": [marrakechSouk, NORTHERN_PHOTOS.fezAirport],
  [`${RIF_78}.6.cirf-d-fmrk`]: [MEDIA("slots/landmark.valle-ziz.gallery.2/f2ea51c84b614d3a9a127754be7fadd5.webp"), azrou],
};

// Match the reviewed lead photo by file, not just by day. If an editor
// changes a photo or orders a different one first, its own metadata wins.
const rifDescriptions = {
  [`${RIF_78}.1.cirf-d1`]: [MEDIA("slots/viajes.norte.tanger_fez.programa_5n_6d.day.tf56-d2.image/d835b525feef4136835583279461588f.webp"), copy(
    "Avenida bordeada de palmeras frente a edificios blancos, con montañas al fondo",
    "Palm-lined avenue in front of white buildings, with mountains behind",
    "Avenue bordée de palmiers devant des bâtiments blancs, avec des montagnes en arrière-plan",
    "Tánger · Cabo Espartel · Tetuán",
  )],
  [`${RIF_78}.2.cirf-d2`]: [MEDIA("library/unsplash_NncAbldgViA_f25c2e38.jpg"), copy(
    "Casas azules y blancas de Chefchaouen al pie de una ladera arbolada",
    "Blue and white houses of Chefchaouen below a wooded hillside",
    "Maisons bleues et blanches de Chefchaouen au pied d’une colline boisée",
  )],
  [`${RIF_78}.3.cirf78-d3`]: [MEDIA("library/pexels_31027334_a9303916.jpg"), copy(
    "Mausoleo de Mohammed V en Rabat, con tejado verde y columnas de piedra delante",
    "Mohammed V Mausoleum in Rabat, with its green roof and stone columns in front",
    "Mausolée Mohammed V à Rabat, avec son toit vert et des colonnes de pierre au premier plan",
  )],
  [`${RIF_78}.4.cirf78-d4`]: [MEDIA("library/unsplash_m5p9yMHr0U8_d3aa9f51.jpg"), copy(
    "Arco romano de Caracalla en Volubilis, con campos verdes al fondo",
    "Roman Arch of Caracalla at Volubilis, with green fields behind",
    "Arc romain de Caracalla à Volubilis, avec des champs verdoyants à l’arrière-plan",
  )],
  [`${RIF_78}.5.cirf-d-fez`]: [MEDIA("library/pexels_22668432_01fa597d.jpg"), copy(
    "Minarete con mosaicos verdes visto entre dos fachadas ocres",
    "Minaret with green mosaic tiles seen between two ochre façades",
    "Minaret orné de mosaïques vertes, vu entre deux façades ocre",
  )],
  [`${RIF_78}.7.cirf-d-mrk`]: [MEDIA("library/pexels_17649841_a3f7c169.jpg"), copy(
    "Minarete de la Kutubía sobre los tejados ocres de Marrakech",
    "Koutoubia minaret rising above the ochre rooftops of Marrakech",
    "Minaret de la Koutoubia au-dessus des toits ocre de Marrakech",
  )],
  [`${RIF_78}.8.cirf-d-ret`]: ["https://images.unsplash.com/photo-1570133435536-7ececf000ef6?fit=crop", copy(
    "Arco tallado que enmarca un patio con mosaicos y un estanque rectangular",
    "Carved arch framing a tiled courtyard and a rectangular pool",
    "Arc sculpté encadrant une cour ornée de mosaïques et un bassin rectangulaire",
  )],
};

export function northDayPhotoReplacement(galleryKey, src) {
  const correction = corrections[galleryKey];
  if (!correction || !src) return null;
  const [retired, photo] = correction;
  return galleryPhotoIdentity(src) === galleryPhotoIdentity(retired) ? photo : null;
}

export function northDayPhotoCopy(galleryKey, src) {
  if (!src) return null;
  const photo = corrections[galleryKey]?.[1];
  const identity = galleryPhotoIdentity(src);
  if (photo && identity === galleryPhotoIdentity(photo.src)) return photo;
  const description = rifDescriptions[galleryKey];
  return description && identity === galleryPhotoIdentity(description[0]) ? description[1] : null;
}
