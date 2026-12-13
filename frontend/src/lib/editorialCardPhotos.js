import { galleryPhotoIdentity } from "./galleryPhotoIdentity";
import { TEAM_MEMBERS } from "./teamMembers";

const T = (es, en, fr) => ({ es, en, fr });
const media = (path) => `https://xalucatours-media.b-cdn.net/xaluca/${path}`;

export const TEAM_CARD_PHOTOS = {
  "agency-es": {
    // No verified photo of the physical Sabadell office was available. The
    // existing official portrait represents the agency without depicting a premises.
    src: TEAM_MEMBERS.find(({ id }) => id === "noemi")?.photo,
    alt: T("Noemí Aparicio, directora de Xaluca Tours", "Noemí Aparicio, director of Xaluca Tours", "Noemí Aparicio, directrice de Xaluca Tours"),
    position: "object-[center_30%]",
  },
  transport: {
    src: media("slots/equipo.group.transport.image/cbba562ce02a4666ae6beeb4bab21b89.webp"),
    alt: T("Todoterreno de frente sobre la arena del desierto", "Front view of a 4×4 on desert sand", "4×4 vu de face sur le sable du désert"),
  },
  camps: {
    src: media("slots/landmark.bivouac-luxe.gallery.0/db7a89862b22423f886987c4ddbb8dc7.webp"),
    alt: T("Tiendas del bivouac de Xaluca junto a las dunas del Erg Chebbi", "Xaluca bivouac tents beside the Erg Chebbi dunes", "Tentes du bivouac Xaluca au bord des dunes de l’erg Chebbi"),
  },
};

export const MOROCCO_EXPERIENCE_PHOTOS = {
  "4x4-route": {
    src: media("slots/viajes.atlas_desierto.programa_4n_5d.day.dia-3.image/8fb9a53ec54a464fbc682273ff9af743.webp"),
    alt: T("Todoterreno en una pista de arena con dunas y huellas de neumáticos", "4×4 on a sandy track among dunes and tyre marks", "4×4 sur une piste sablonneuse parmi les dunes et les traces de pneus"),
  },
  hammam: {
    // From the official Spa & Hammam section of Kasbah Hotel Xaluca.
    src: "/gallery-photos/xaluca-kasbah-hammam.jpg",
    source: "https://xaluca.com/es/kasbahhotelxaluca/servicios",
    alt: T("Interior del hammam de Kasbah Hotel Xaluca, con bancos y paredes de mosaico", "Inside the Kasbah Hotel Xaluca hammam, with benches and tiled walls", "Intérieur du hammam du Kasbah Hotel Xaluca, avec banquettes et murs en mosaïque"),
  },
  "stars-dinner": {
    src: media("slots/landmark.bivouac-luxe.gallery.1/4c2b86582abc4568884a565f4ef24842.webp"),
    alt: T("Mesas preparadas para cenar entre alfombras y tiendas en el desierto al atardecer", "Tables set for dinner among rugs and tents in the desert at dusk", "Tables dressées pour le dîner parmi des tapis et des tentes dans le désert au crépuscule"),
  },
};

// Only retire the previous known default. Other saved and cleared slots
// continue to be handled by EditableImage, including their authored alt.
export function editorialCardPhotoProps(photo, previous) {
  if (!photo?.src) return {};
  return {
    fallback: photo.src,
    supersedes: [previous],
    describeSource: (src, lang) => galleryPhotoIdentity(src) === galleryPhotoIdentity(photo.src)
      ? photo.alt[lang] || photo.alt.es
      : undefined,
  };
}
