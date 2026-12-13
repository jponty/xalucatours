import { galleryPhotoIdentity } from "./galleryPhotoIdentity";

const root = "viajes.marrakech_essaouira.programa_6n_7d.day.";
const koutoubia = "/api/files/xaluca/library/unsplash_bzFHhYKdIa0_87f2f7d1.jpg";
const transferAlt = "Marrakech → Essaouira";

const koutoubiaCopy = {
  caption: { es: "La Kutubía, Marrakech", en: "The Koutoubia, Marrakech", fr: "La Koutoubia, Marrakech" },
  alt: {
    es: "Minarete de la Kutubía con un coche de caballos al pie",
    en: "Koutoubia minaret with a horse-drawn carriage in front",
    fr: "Minaret de la Koutoubia avec une calèche au premier plan",
  },
};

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
  if (key === `${root}3.dia-3` && matches(src, koutoubia)) return koutoubiaCopy;
  if (key === `${root}4.dia-3` && matches(src, ESSAOUIRA_PORT_PHOTO.src)) return ESSAOUIRA_PORT_PHOTO;
  return null;
}

export function isRetiredMarrakechEssaouiraAlt(key, src, alt) {
  return key === `${root}3.dia-3` && matches(src, koutoubia) && alt === transferAlt;
}
