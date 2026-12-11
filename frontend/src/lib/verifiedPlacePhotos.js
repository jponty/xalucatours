import { galleryPhotoIdentity } from "./galleryPhotoIdentity";

const T = (es, en, fr) => ({ es, en, fr });
const C = (file, author, license = "CC BY-SA 4.0") => ({
  source: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`,
  author,
  license,
  licenseUrl: license === "CC0"
    ? "https://creativecommons.org/publicdomain/zero/1.0/"
    : "https://creativecommons.org/licenses/by-sa/4.0/",
});
const P = (file, retired, credit, caption, alt) => ({
  src: `/gallery-photos/${file}.jpg`,
  supersedes: [`/api/files/xaluca/library/migrated_${retired}.webp`],
  credit,
  caption,
  alt,
});

// Use the same exact slots in the itinerary mosaic and the map's place cards.
// The old source is retired only in the listed slot: it may be valid elsewhere.
export const VERIFIED_PLACE_PHOTOS = Object.freeze({
  "poi.habs-qara.gallery.0": P(
    "qara-entrance", "e771481a57a34488bda6ae8bd51a0386",
    C("Prison Qara , vue de l'exterieur.jpg", "Charchay"),
    T("Entrada a Habs Qara", "Entrance to Habs Qara", "Entrée de Habs Qara"),
    T("Entrada de ladrillo bajo un muro almenado en Habs Qara, Meknès", "Brick entrance beneath a crenellated wall at Habs Qara, Meknes", "Entrée en brique sous un mur crénelé à Habs Qara, Meknès"),
  ),
  "poi.habs-qara.gallery.1": P(
    "qara-interior", "304471113a6748f1aeb17a582496c0c4",
    C("Prison Qara de l'interieur.jpg", "Charchay"),
    T("Pasillo subterráneo de Habs Qara", "Underground passage at Habs Qara", "Couloir souterrain de Habs Qara"),
    T("Pasillo oscuro de Habs Qara con pequeños puntos de luz en la bóveda", "Dark passage at Habs Qara with small points of light along the vaulted ceiling", "Couloir sombre de Habs Qara éclairé par de petits points lumineux dans la voûte"),
  ),
  "poi.habs-qara.gallery.2": P(
    "qara-vaults", "69e7e438664c49388c3ef4a947911287",
    C("QaraPrison3.jpg", "Jklamo"),
    T("Arcos de Habs Qara", "Arches of Habs Qara", "Arches de Habs Qara"),
    T("Sucesión de arcos iluminados en las galerías subterráneas de Habs Qara", "A series of lit arches in the underground galleries of Habs Qara", "Enfilade d’arches éclairées dans les galeries souterraines de Habs Qara"),
  ),
  "poi.heri-es-souani.gallery.0": P(
    "souani-entrance", "e771481a57a34488bda6ae8bd51a0386",
    C("Entrance to Heri es-Souani, Meknes.jpg", "Dahbi fatima zahrae"),
    T("Entrada de los graneros de Heri es-Souani", "Entrance to the Heri es-Souani granaries", "Entrée des greniers de Heri es-Souani"),
    T("Puerta en arco en el muro de tierra de Heri es-Souani, con una bandera marroquí", "Arched doorway in the earthen wall of Heri es-Souani beside a Moroccan flag", "Porte en arc dans le mur en terre de Heri es-Souani, à côté d’un drapeau marocain"),
  ),
  "poi.heri-es-souani.gallery.1": P(
    "souani-granary", "304471113a6748f1aeb17a582496c0c4",
    C("Meknes (5685102088).jpg", "puffin11k", "CC0"),
    T("Arcadas de Heri es-Souani", "Arcades at Heri es-Souani", "Arcades de Heri es-Souani"),
    T("Fila de arcos al aire libre del conjunto de Heri es-Souani en Meknès", "A row of open-air arches at the Heri es-Souani complex in Meknes", "Enfilade d’arches à ciel ouvert du complexe de Heri es-Souani à Meknès"),
  ),
  "poi.moulay-ismail-mausoleo.gallery.0": P(
    "ismail-entrance", "5f8d6a6021474f939e30ed5770263577",
    C("Mausoleum-Moulay-Ismail-1-CTH.JPG", "CTHOE"),
    T("Entrada al mausoleo de Moulay Ismail", "Entrance to the Mausoleum of Moulay Ismail", "Entrée du mausolée de Moulay Ismaïl"),
    T("Puerta roja en un arco tallado de la entrada del mausoleo de Moulay Ismail, Meknès", "Red door set in a carved arch at the entrance to the Mausoleum of Moulay Ismail, Meknes", "Porte rouge sous un arc sculpté à l’entrée du mausolée de Moulay Ismaïl à Meknès"),
  ),
  "poi.moulay-ismail-mausoleo.gallery.1": P(
    "ismail-courtyard", "e771481a57a34488bda6ae8bd51a0386",
    C("Entrée du mausolée de Moulay Ismail (Meknès, Maroc) (15722802316).jpg", "Carlos ZGZ", "CC0"),
    T("Patio del mausoleo de Moulay Ismail", "Courtyard of the Mausoleum of Moulay Ismail", "Cour du mausolée de Moulay Ismaïl"),
    T("Fuente baja, mosaicos y tres arcos en el patio del mausoleo de Moulay Ismail", "Low fountain, mosaic tiles and three arches in the courtyard of the Mausoleum of Moulay Ismail", "Fontaine basse, mosaïques et trois arches dans la cour du mausolée de Moulay Ismaïl"),
  ),
  "poi.moulay-ismail-mausoleo.gallery.2": P(
    "ismail-tomb", "b5e4f5b70042431ba6b9cc85fc9a4cf6",
    C("Mausoleum of moulay ismail DSCF5917.jpg", "Robert Prazeres"),
    T("Techo de la cámara funeraria de Moulay Ismail", "Ceiling of Moulay Ismail’s tomb chamber", "Plafond de la chambre funéraire de Moulay Ismaïl"),
    T("Techo tallado y ventanas en arco de la cámara funeraria de Moulay Ismail", "Carved ceiling and arched windows in Moulay Ismail’s tomb chamber", "Plafond sculpté et fenêtres en arc dans la chambre funéraire de Moulay Ismaïl"),
  ),
  "poi.gargantas-mgoun.gallery.0": P(
    "mgoun-canyon", "c2f7c282eb544d4ba3ea205edad6b7cd",
    C("Hiking in Mgoun Canyon.jpg", "Moroccoimages"),
    T("El río en las gargantas del M’Goun", "The river in the M’Goun Gorge", "La rivière dans les gorges du M’Goun"),
    T("Senderistas vadean el río entre paredes rocosas en las gargantas del M’Goun", "Hikers wade through the river between rock walls in the M’Goun Gorge", "Randonneurs traversant la rivière entre les parois rocheuses des gorges du M’Goun"),
  ),
});

export function isVerifiedPlacePhotoActive(photo, saved) {
  if (!photo || saved?.cleared) return false;
  if (!saved?.url) return true;
  const identity = galleryPhotoIdentity(saved.url);
  return identity === galleryPhotoIdentity(photo.src)
    || photo.supersedes.some((source) => galleryPhotoIdentity(source) === identity);
}
