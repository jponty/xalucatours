import { galleryPhotoIdentity } from "./galleryPhotoIdentity";

const root = "viajes.marrakech_essaouira.programa_6n_7d.day.";
const koutoubia = "/api/files/xaluca/library/unsplash_bzFHhYKdIa0_87f2f7d1.jpg";

const koutoubiaCopy = {
  caption: { es: "La Kutubía, Marrakech", en: "The Koutoubia, Marrakech", fr: "La Koutoubia, Marrakech" },
  alt: {
    es: "Minarete de la Kutubía con un coche de caballos al pie",
    en: "Koutoubia minaret with a horse-drawn carriage in front",
    fr: "Minaret de la Koutoubia avec une calèche au premier plan",
  },
};

// Keep the editor's two distinct coastal images; describe what each shows
// instead of repeating the Spanish itinerary title in every language.
const retainedPhotos = new Map([
  [`${root}3.dia-3`, { src: koutoubia, retiredAlt: "Marrakech → Essaouira", ...koutoubiaCopy }],
  [`${root}5.dia-4`, {
    src: "/api/files/xaluca/library/pexels_12494695_c03030e9.jpg",
    retiredAlt: "Día libre en Essaouira",
    caption: { es: "La fortificación del puerto de Essaouira", en: "Essaouira’s harbour fortifications", fr: "Les fortifications du port d’Essaouira" },
    alt: {
      es: "Barcas azules amarradas junto a la torre del puerto de Essaouira",
      en: "Blue fishing boats moored beside Essaouira’s harbour tower",
      fr: "Barques de pêche bleues amarrées près de la tour du port d’Essaouira",
    },
  }],
  [`${root}6.dia-6`, {
    src: "/api/files/xaluca/library/unsplash_ibisQEDxODo_8b72929d.jpg",
    retiredAlt: "Segundo día libre en Essaouira",
    caption: { es: "Paseo entre las murallas de Essaouira", en: "A walk along Essaouira’s ramparts", fr: "Promenade le long des remparts d’Essaouira" },
    alt: {
      es: "Cestos de mimbre junto a las arcadas de piedra de un paseo de Essaouira",
      en: "Wicker baskets beside stone arches along a walkway in Essaouira",
      fr: "Paniers en osier devant les arcades en pierre d’une promenade à Essaouira",
    },
  }],
]);

export const ESSAOUIRA_PORT_PHOTO = {
  src: "/gallery-photos/essaouira-fishing-port.jpg",
  caption: { es: "Puerto pesquero de Essaouira", en: "Essaouira fishing port", fr: "Port de pêche d’Essaouira" },
  alt: {
    es: "Barcas azules y redes en el puerto pesquero de Essaouira",
    en: "Blue boats and nets in Essaouira’s fishing port",
    fr: "Barques bleues et filets dans le port de pêche d’Essaouira",
  },
  credit: {
    source: "https://commons.wikimedia.org/wiki/File:The_fishing_port_of_Essaouira,_Morocco.jpg",
    author: "Goldfinchshuffle",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
};

const matches = (src, expected) => src && galleryPhotoIdentity(src) === galleryPhotoIdentity(expected);

export function marrakechEssaouiraReplacement(key, src) {
  return key === `${root}4.dia-3` && matches(src, koutoubia) ? ESSAOUIRA_PORT_PHOTO : null;
}

export function marrakechEssaouiraPhotoCopy(key, src) {
  const photo = retainedPhotos.get(key);
  if (photo && matches(src, photo.src)) return photo;
  if (key === `${root}4.dia-3` && matches(src, ESSAOUIRA_PORT_PHOTO.src)) return ESSAOUIRA_PORT_PHOTO;
  return null;
}

export function isRetiredMarrakechEssaouiraAlt(key, src, alt) {
  const photo = retainedPhotos.get(key);
  return Boolean(photo && alt === photo.retiredAlt && matches(src, photo.src));
}
