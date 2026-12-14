import { galleryPhotoIdentity } from "./galleryPhotoIdentity";
import { IMG } from "./imageBank";

const T = (es, en, fr) => ({ es, en, fr });
const library = (file) => `/api/files/xaluca/library/${file}`;
const photo = (file, source, supersedes, alt, focusClass) => ({
  src: `/gallery-photos/${file}.jpg`, source, supersedes, alt, focusClass,
});

const events = "https://cdn.visitxaluca.com/EVENTS/Events/generales/";
const oldArches = library("migrated_0a00b6b62f8045ac93f2be1c49dd7a95.webp");

export const BUSINESS_EVENTS_PHOTO = photo("xaluca-business-meeting",
  `${events}Eventos%20corporativos/DSC_6842.jpg`, [oldArches, IMG.kasbahArch],
  T("Asistentes a una presentación en una sala con vigas de madera", "Attendees watching a presentation in a timber-beamed room", "Participants à une présentation dans une salle aux poutres en bois"),
);

// Archive images from Grup Xaluca, not verified or cleared as documentation of the named events.
export const CASE_ILLUSTRATIONS = Object.freeze({
  "bmw-launch": photo("xaluca-offroad-convoy",
    `${events}Producciones%20audiovisuales/DSC_7991.jpg`, [oldArches, IMG.kasbahArch],
    T("Convoy de vehículos 4×4 por una pista de montaña", "Convoy of off-road vehicles on a mountain track", "Convoi de 4×4 sur une piste de montagne"),
  ),
  "vodafone-emea": photo("xaluca-event-camp-aerial",
    `${events}Eventos%20corporativos/47580748_1944557525632958_1843701478737313792_o.jpg`,
    [library("migrated_43aadb7441b540b6a5918bdf43c00bf0.webp"), IMG.dunes],
    T("Vista aérea de las hileras de haimas de un campamento en el desierto", "Aerial view of rows of tents at a desert camp", "Vue aérienne de rangées de tentes dans un campement du désert"),
  ),
  "heineken-incentive": photo("xaluca-outdoor-table",
    `${events}Bodas%20y%20celebraciones/DSC_2742.jpg`,
    [library("migrated_e45c0cf8ef324c77bae3fd8b0f3af3c7.webp"), IMG.riadFountain],
    T("Una persona prepara una mesa al aire libre junto a un paisaje desértico", "A person sets an outdoor table overlooking a desert landscape", "Une personne prépare une table en plein air face à un paysage désertique"),
  ),
});

export const CASE_ILLUSTRATION_LABEL = T("Imagen ilustrativa", "Illustrative image", "Photo d’illustration");

export const LOCAL_TEAM_PHOTO = photo("xaluca-local-driver",
  "https://static.tildacdn.net/tild3032-6134-4138-b764-656362353530/Omar_5_of_5_1.jpg",
  ["/api/files/xaluca/slots/quehacemos.pillars.equipo.image/795fa8c1d26540a58193f4e5cc86c3d9.webp"],
  T("Un hombre junto a un todoterreno blanco en el desierto", "A man standing beside a white off-road vehicle in the desert", "Un homme à côté d’un 4×4 blanc dans le désert"),
  "object-[50%_51%]",
);

const editorPhoto = (file, alt, focusClass) => ({ editorSource: library(file), alt, focusClass });

export const BESPOKE_EDITOR_PHOTOS = Object.freeze({
  aventura: editorPhoto("pexels_28804534_ae64e5ea.jpg",
    T("Carretera de montaña con curvas cerradas, vista desde un mirador rocoso", "Mountain road with hairpin bends seen from a rocky viewpoint", "Route de montagne en lacets vue depuis un promontoire rocheux")),
  pareja: editorPhoto("unsplash_sdPM_nDn3SM_79c947d9.jpg",
    T("Una pareja junta la frente bajo el cielo del atardecer", "A couple touches foreheads under the evening sky", "Un couple se touche le front sous le ciel du soir")),
  grupo: editorPhoto("unsplash_mhJml7Fusfs_db07bba8.jpg",
    T("Una caravana con viajeros atraviesa las dunas bajo un cielo nublado", "A camel caravan carrying travellers crosses the dunes under a cloudy sky", "Une caravane de voyageurs à dos de dromadaire traverse les dunes sous un ciel nuageux")),
  amigos: editorPhoto("unsplash_VF8P5iTbKQg_8202dd53.jpg",
    T("Viajeros montados en dromedarios entre palmeras", "Travellers riding camels among palm trees", "Voyageurs à dos de dromadaire au milieu des palmiers")),
  familia: editorPhoto("unsplash_PBokKdfU7ic_735ac6d6.jpg",
    T("Siluetas de una caravana de dromedarios sobre una duna de Merzouga", "Silhouettes of a camel caravan on a dune in Merzouga", "Silhouettes d’une caravane de dromadaires sur une dune de Merzouga")),
  deportivo: editorPhoto("pexels_30005513_8bd48cb5.jpg",
    T("Dos ciclistas recorren una pista de tierra en un valle de montaña", "Two cyclists ride along a dirt track in a mountain valley", "Deux cyclistes parcourent une piste en terre dans une vallée de montagne"),
    "object-[50%_75%]",
  ),
});

export function matchesEditorialSource(src, expected) {
  return Boolean(src && expected && galleryPhotoIdentity(src) === galleryPhotoIdentity(expected));
}
