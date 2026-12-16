import { ATLAS_TODRA_PHOTO } from "./atlasDayPhotos";
import { MOROCCO_EXPERIENCE_PHOTOS } from "./editorialCardPhotos";
import { CASE_ILLUSTRATIONS } from "./serviceEditorialPhotos";
import { VERIFIED_EDITOR_PHOTO_COPY, VERIFIED_PLACE_PHOTOS } from "./verifiedPlacePhotos";

const T = (es, en, fr) => ({ es, en, fr });
const commons = (file, author, version) => ({
  source: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`,
  author,
  license: `CC BY-SA ${version}`,
  licenseUrl: `https://creativecommons.org/licenses/by-sa/${version}/`,
});
const photo = (slug, caption, alt, credit, fit) => ({
  src: `/gallery-photos/${slug}.jpg`, thumbnail: `/gallery-photos/${slug}-thumb.jpg`, caption, alt, credit, fit,
});
const airport = VERIFIED_EDITOR_PHOTO_COPY["landmark.errachidia-airport.gallery.1"];

// Add two different subjects to each day. These only extend the default
// galleries; any gallery managed or cleared in the editor stays authoritative.
export const NEW_YEAR_ITINERARY_PHOTOS = {
  "27-dic": [
    photo("ouarzazate-taourirt",
      T("Ouarzazate, ciudad de llegada · Kasbah de Taourirt", "Ouarzazate, the city of arrival · Taourirt Kasbah", "Ouarzazate, ville d’arrivée · Kasbah de Taourirt"),
      T("Muralla y torres de tierra de la kasbah de Taourirt junto a una avenida de Ouarzazate", "Earthen wall and towers of Taourirt Kasbah beside an avenue in Ouarzazate", "Muraille et tours en terre de la kasbah de Taourirt le long d’une avenue de Ouarzazate"),
      commons("Casbah of Taourirt, Ouarzazate (3126233370).jpg", "Antony Stanley", "2.0")),
    {
      src: "https://xalucatours-media.b-cdn.net/xaluca/slots/landmark.xaluca-dades.gallery.0/bea01c71611047219479bb380d7a4827.webp",
      caption: T("Entrada del Hotel Xaluca Dadès", "Entrance to Hotel Xaluca Dadès", "Entrée de l’hôtel Xaluca Dadès"),
      alt: T("Entrada entre palmeras a un edificio ocre con torres almenadas", "Entrance flanked by palms leading to an ochre building with crenellated towers", "Entrée bordée de palmiers devant un bâtiment ocre aux tours crénelées"),
    },
  ],
  "28-dic": [
    VERIFIED_PLACE_PHOTOS["poi.gargantas-mgoun.gallery.0"],
    VERIFIED_PLACE_PHOTOS["poi.boutaghrar.gallery.1"],
  ],
  "29-dic": [
    photo("dades-monkey-fingers",
      T("Las «Patas de Mono» de Tamlalt, valle del Dadès", "The Monkey Fingers rock formations at Tamlalt, Dadès Valley", "Les « Pattes de Singe » de Tamlalt, vallée du Dadès"),
      T("Formaciones redondeadas de roca rojiza encima de una franja de árboles en el valle del Dadès", "Rounded red rock formations above a band of trees in the Dadès Valley", "Formations rocheuses rouges et arrondies au-dessus d’une bande d’arbres dans la vallée du Dadès"),
      commons("Monkey Fingers Dades Gorge.jpg", "Elena Tatiana Chis", "4.0")),
    ATLAS_TODRA_PHOTO,
  ],
  "30-dic": [
    photo("erfoud-orthoceras",
      T("Fósil hallado cerca de Erfoud · detalle de un ortoceras", "Fossil found near Erfoud · close-up of an orthoceras", "Fossile trouvé près d’Erfoud · détail d’un orthocère"),
      T("Fósil alargado y segmentado sobre un fondo oscuro", "Long, segmented fossil on a dark background", "Fossile allongé et segmenté sur un fond sombre"),
      { source: "https://delso.photo", author: "Diego Delso, delso.photo", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
      "contain"),
    {
      ...MOROCCO_EXPERIENCE_PHOTOS["4x4-route"],
      caption: T("Travesía en 4×4 por el desierto", "Crossing the desert by 4×4", "Traversée du désert en 4×4"),
    },
  ],
  "31-dic": [
    {
      src: "https://xalucatours-media.b-cdn.net/xaluca/slots/poi.kasbah-xaluca-erfoud.gallery.1/3ba8e97f9f464cf699d8074ab681694b.webp",
      caption: T("La piscina de Kasbah Hotel Xaluca al anochecer", "The pool at Kasbah Hotel Xaluca at dusk", "La piscine de la Kasbah Hôtel Xaluca à la tombée du jour"),
      alt: T("Palmeras y edificios iluminados junto a la piscina al anochecer", "Palm trees and lit buildings beside the pool at dusk", "Palmiers et bâtiments éclairés près de la piscine à la tombée de la nuit"),
    },
    {
      ...CASE_ILLUSTRATIONS["heineken-incentive"],
      caption: T("Preparativos de una mesa en el desierto · foto de archivo ilustrativa", "Setting a table in the desert · illustrative archive photo", "Préparation d’une table dans le désert · photo d’archives illustrative"),
    },
  ],
  "1-ene": [
    VERIFIED_PLACE_PHOTOS["poi.errachidia.gallery.1"],
    { ...airport, src: airport.editorSource },
  ],
};
