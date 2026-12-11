import { galleryPhotoIdentity } from "./galleryPhotoIdentity";

const T = (es, en, fr) => ({ es, en, fr });
const LICENCES = {
  "CC0": "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "Public Domain Mark 1.0": "https://creativecommons.org/publicdomain/mark/1.0/",
};
const C = (file, author, license = "CC BY-SA 4.0") => ({
  source: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`,
  author,
  license,
  licenseUrl: LICENCES[license],
});
const P = (file, retired, credit, caption, alt) => ({
  src: `/gallery-photos/${file}.jpg`,
  supersedes: [`/api/files/xaluca/library/${retired.includes(".") ? retired : `migrated_${retired}.webp`}`],
  credit,
  caption,
  alt,
});

const E = (storagePath, caption, alt) => ({
  editorSource: `/api/files/xaluca/${storagePath}`,
  caption,
  alt,
});

// Keep these saved editorial photos; only describe the exact image inspected.
// The copy is not carried over if the editor replaces or clears that image.
export const VERIFIED_EDITOR_PHOTO_COPY = Object.freeze({
  "landmark.khettaras.gallery.0": E(
    "library/pexels_17444741_64c24b21.jpg",
    T("Tornos de madera junto a un pozo", "Wooden windlasses beside a well", "Treuils en bois près d’un puits"),
    T("Una persona junto a dos tornos de madera sobre un montículo de tierra", "A person beside two wooden windlasses on an earthen mound", "Une personne près de deux treuils en bois sur un monticule de terre"),
  ),
  "landmark.errachidia-airport.gallery.0": E(
    "slots/landmark.errachidia-airport.gallery.0/5c31c0c5873a4f1394bec0207aafb5ed.webp",
    T("La terminal de Errachidia desde la plataforma", "Errachidia terminal from the apron", "L’aérogare d’Errachidia vue depuis le tarmac"),
    T("Avión blanco estacionado delante de la terminal de Errachidia", "White aircraft parked in front of the Errachidia terminal", "Avion blanc stationné devant l’aérogare d’Errachidia"),
  ),
  "landmark.errachidia-airport.gallery.1": E(
    "slots/landmark.errachidia-airport.gallery.1/e4525b3c8b58410297360cffa912e842.webp",
    T("Entrada al aeropuerto Moulay Ali Cherif", "Entrance to Moulay Ali Cherif Airport", "Entrée de l’aéroport Moulay Ali Cherif"),
    T("Fachada de la terminal de Errachidia con el nombre del aeropuerto sobre el tejado", "Façade of the Errachidia terminal with the airport name on the roof", "Façade de l’aérogare d’Errachidia avec le nom de l’aéroport sur le toit"),
  ),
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
  "poi.heri-es-souani.gallery.2": P(
    "souani-noria", "777153e3ed114535a55939d4095b9780",
    C("Heri es-Souani DSCF6025.jpg", "Robert Prazeres"),
    T("La Casa de las Diez Norias, Heri es-Souani", "The House of the Ten Norias, Heri es-Souani", "La maison des Dix Norias, Heri es-Souani"),
    T("Noria bajo una cúpula en el recinto de Heri es-Souani, Meknès", "Waterwheel beneath a dome at Heri es-Souani in Meknes", "Noria sous une coupole du complexe de Heri es-Souani, à Meknès"),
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
  "poi.errachidia.gallery.0": P(
    "errachidia-overview", "unsplash_oXNUbXuEpbQ_fd37969b.jpg",
    C("Errachidia north view.jpg", "HSTG1"),
    T("Vista panorámica de Errachidia", "Panoramic view of Errachidia", "Vue panoramique d’Errachidia"),
    T("Edificios de tonos ocres en Errachidia, con una montaña rocosa al fondo", "Ochre buildings in Errachidia with a rocky mountain in the background", "Bâtiments ocre à Errachidia avec une montagne rocheuse à l’arrière-plan"),
  ),
  "poi.errachidia.gallery.1": P(
    "errachidia-ziz-oasis", "74c7439d42d44160913d23a2142e41bb",
    C("Route errachidia.jpg", "Cepxipixamid"),
    T("Oasis del río Ziz, en la región de Errachidia", "Ziz River oasis in the Errachidia region", "Oasis de l’oued Ziz, dans la région d’Errachidia"),
    T("Franja de vegetación junto al río Ziz, entre laderas áridas", "Strip of greenery along the Ziz River between arid slopes", "Bande de végétation le long de l’oued Ziz, entre des versants arides"),
  ),
  "poi.boutaghrar.gallery.1": P(
    "boutaghrar-village", "74c7439d42d44160913d23a2142e41bb",
    C("Bou Tharar 3.jpg", "Catatine"),
    T("Arquitectura de tierra en Boutaghrar", "Earthen architecture in Boutaghrar", "Architecture en terre à Boutaghrar"),
    T("Puerta azul y torres de tierra en una calle de Boutaghrar", "Blue door and earthen towers on a street in Boutaghrar", "Porte bleue et tours en terre dans une rue de Boutaghrar"),
  ),
  "que-ver-en-Marruecos.destinations.atlas.imlil.image": P(
    "imlil-village", "74c7439d42d44160913d23a2142e41bb",
    C("Imlil village, High Atlas Mountains.jpg", "Mounir Neddi"),
    T("El pueblo de Imlil, en el Alto Atlas", "The village of Imlil in the High Atlas", "Le village d’Imlil, dans le Haut Atlas"),
    T("Casas de Imlil en la ladera, sobre terrazas de cultivo y rodeadas de montañas", "Houses in Imlil perched above terraced fields and surrounded by mountains", "Maisons d’Imlil à flanc de montagne, au-dessus des cultures en terrasses"),
  ),
  "landmark.khettaras.gallery.1": P(
    "tafilalet-khettara-tunnel", "pexels_30447650_4647b0de.jpg",
    C("Galerie de la khettara.jpg", "Emilien Lebourgeois", "Public Domain Mark 1.0"),
    T("Interior de una khettara cerca de Erfoud", "Inside a khettara near Erfoud", "Intérieur d’une khettara près d’Erfoud"),
    T("Túnel estrecho excavado en la tierra, iluminado por pequeñas lámparas", "Narrow tunnel cut into the earth and lit by small lamps", "Tunnel étroit creusé dans la terre et éclairé par de petites lampes"),
  ),
  "landmark.khettaras.gallery.2": P(
    "tafilalet-khettara-shaft", "pexels_17444741_64c24b21.jpg",
    C("Khettara.jpg", "Bernard Gagnon", "CC BY-SA 3.0"),
    T("Pozo de acceso a una khettara cerca de Erfoud", "Access shaft to a khettara near Erfoud", "Puits d’accès à une khettara près d’Erfoud"),
    T("Boca de un pozo vertical de khettara excavado en el terreno", "Opening of a vertical khettara shaft dug into the earth", "Ouverture d’un puits vertical de khettara creusé dans le sol"),
  ),
  "landmark.errachidia-airport.gallery.2": P(
    "errachidia-airport-aircraft", "1dcc8dc4666b4b0a9b9fad8940428429",
    C("Aéroport Errachidia Moulay Ali Cherif.jpg", "Jorge Franganillo", "CC BY 2.0"),
    T("Atardecer en el aeropuerto de Errachidia", "Sunset at Errachidia Airport", "Coucher de soleil à l’aéroport d’Errachidia"),
    T("Ala y motor de un avión estacionado en la plataforma de Errachidia al atardecer", "Wing and engine of an aircraft parked on the Errachidia apron at sunset", "Aile et moteur d’un avion stationné sur le tarmac d’Errachidia au coucher du soleil"),
  ),
});

export function isVerifiedPlacePhotoActive(photo, saved) {
  if (!photo || saved?.cleared) return false;
  if (photo.editorSource) {
    return !!saved?.url && galleryPhotoIdentity(saved.url) === galleryPhotoIdentity(photo.editorSource);
  }
  if (!saved?.url) return true;
  const identity = galleryPhotoIdentity(saved.url);
  return identity === galleryPhotoIdentity(photo.src)
    || photo.supersedes.some((source) => galleryPhotoIdentity(source) === identity);
}
