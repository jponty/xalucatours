import { galleryPhotoIdentity } from "./galleryPhotoIdentity";
import { NORTH_HUB_IMAGES } from "./northHubImages";
import { IMG } from "./imageBank";
import { ESSAOUIRA_PORT_PHOTO } from "./marrakechEssaouiraDayPhotos";

const T = (es, en, fr) => ({ es, en, fr });
const LICENCES = {
  "CC0": "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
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
  supersedes: retired ? [`/api/files/xaluca/library/${retired.includes(".") ? retired : `migrated_${retired}.webp`}`] : [],
  credit,
  caption,
  alt,
});

const E = (storagePath, caption, alt) => ({
  editorSource: `/api/files/xaluca/${storagePath}`,
  caption,
  alt,
});

export const SIDIALI_LAKE_PHOTOS = Object.freeze([
  P("sidiali-lake-spring", null,
    C("Sidi Ali lake.jpg", "Azamiz08", "CC BY-SA 3.0"),
    T("El lago de Sidi Ali en primavera", "Lake Sidi Ali in spring", "Le lac de Sidi Ali au printemps"),
    T("Aguas azul verdoso bajo una ladera boscosa con manchas de nieve", "Blue-green water below a wooded slope with patches of snow", "Eau bleu-vert au pied d’un versant boisé parsemé de neige"),
  ),
  P("sidiali-lake-shore", null,
    C("Aguelmam Sidi Ali.jpg", "Erwan de Kerhister"),
    T("La orilla de Sidi Ali", "The shore of Lake Sidi Ali", "La rive du lac de Sidi Ali"),
    T("Pradera junto a las aguas tranquilas del lago, con colinas al fondo", "Grassy shore beside the still lake, with hills in the distance", "Prairie au bord du lac calme, avec des collines au loin"),
  ),
  P("sidiali-lake-mountains", null,
    C("Aguelmame sidi ali.jpg", "Soukaina malak"),
    T("Sidi Ali en el Medio Atlas", "Lake Sidi Ali in the Middle Atlas", "Le lac de Sidi Ali dans le Moyen Atlas"),
    T("Orilla pedregosa frente a las aguas azules del lago y las colinas del Medio Atlas", "Rocky shore overlooking the blue lake and Middle Atlas hills", "Rive pierreuse face aux eaux bleues du lac et aux collines du Moyen Atlas"),
  ),
]);

export const ESCAPADAS_POSTCARD_PHOTOS = Object.freeze({
  fezGate: P("fez-blue-gate", null,
    C("Fes Bab Bou Jeloud 2011.jpg", "Bjørn Christian Tørrissen", "CC BY-SA 3.0"),
    T("La Puerta Azul de Fez", "The Blue Gate of Fez", "La Porte bleue de Fès"),
    T("Fachada de Bab Bou Jeloud con mosaicos azules y tres arcos", "Bab Bou Jeloud façade with blue mosaic tiles and three arches", "Façade de Bab Bou Jeloud avec des mosaïques bleues et trois arches"),
  ),
  fezChouara: P("fez-chouara", null,
    C("Tannerie Chouara, Fes.jpg", "SALHI Kaouthar"),
    T("Entrada a la curtiduría Chouara, Fez", "Entrance to Chouara Tannery, Fez", "Entrée de la tannerie Chouara, Fès"),
    T("Cartel de azulejos de la curtiduría Chouara junto a su entrada", "Tiled sign for Chouara Tannery beside its entrance", "Plaque en céramique de la tannerie Chouara près de son entrée"),
  ),
  fezSunset: P("fez-sunset", null,
    C("Sunset at Fez Morocco (16917515315).jpg", "Esin Üstün", "CC BY 2.0"),
    T("La medina de Fez al atardecer", "The medina of Fez at sunset", "La médina de Fès au coucher du soleil"),
    T("Luz anaranjada sobre los edificios y las murallas de Fez", "Orange evening light across the buildings and walls of Fez", "Lumière orangée sur les bâtiments et les remparts de Fès"),
  ),
  highAtlas: P("high-atlas-toubkal", null,
    C("Toubkal, high atlas mountains.jpg", "amine iken"),
    T("El macizo del Toubkal, Alto Atlas", "The Toubkal massif, High Atlas", "Le massif du Toubkal, Haut Atlas"),
    T("Crestas rocosas cubiertas de nieve en el macizo del Toubkal", "Snow-covered rocky ridges in the Toubkal massif", "Crêtes rocheuses enneigées dans le massif du Toubkal"),
  ),
  ergChebbiCamp: P("erg-chebbi-camp", null,
    C("Berber camp, Erg Chebbi, Sahara Desert, Morocco.jpg", "cattan2011", "CC BY 2.0"),
    T("Campamento bereber en Erg Chebbi", "Berber camp in Erg Chebbi", "Campement berbère à l’erg Chebbi"),
    T("Refugio de cañas y tela al pie de las dunas anaranjadas de Erg Chebbi", "Reed-and-cloth shelter below the orange dunes of Erg Chebbi", "Abri de roseaux et de toile au pied des dunes orangées de l’erg Chebbi"),
  ),
  agafay: P("agafay-high-atlas", null,
    C("Agafay Desert, Morocco, 20250125 1751 7274.jpg", "Jakub Hałun", "CC BY 4.0"),
    T("Agafay con el Alto Atlas al fondo", "Agafay with the High Atlas in the distance", "Agafay avec le Haut Atlas à l’horizon"),
    T("Una caravana cruza la llanura pedregosa de Agafay con montañas al fondo", "A camel train crosses Agafay’s stony plain with mountains in the distance", "Une caravane traverse la plaine pierreuse d’Agafay avec les montagnes au loin"),
  ),
  agafayCamp: P("agafay-camp", null,
    C("Agafay.jpg", "Josephhassane", "CC0"),
    T("Campamento en el desierto de Agafay", "Camp in the Agafay desert", "Campement dans le désert d’Agafay"),
    T("Tiendas y toldos en una llanura pedregosa entre las colinas de Agafay", "Tents and canopies on a stony plain amid the Agafay hills", "Tentes et auvents sur une plaine pierreuse entre les collines d’Agafay"),
  ),
});

export const ESCAPADAS_MOSAIC_PHOTOS = Object.freeze({
  asniMarket: P("asni-weekly-market", null,
    C("Asni, Morocco (8141945828).jpg", "yeowatzup", "CC BY 2.0"),
    T("El zoco semanal de Asni", "The weekly souk in Asni", "Le souk hebdomadaire d’Asni"),
    T("Vendedores entre cajas de uvas y verduras en el mercado de Asni", "Vendors among crates of grapes and vegetables at Asni market", "Vendeurs parmi des caisses de raisins et de légumes au marché d’Asni"),
  ),
  benYoussef: P("ben-youssef-madrasa-courtyard", null,
    C("Ben Youssef Madrasa DSCF5986.jpg", "R Prazeres"),
    T("Patio de la madraza Ben Youssef", "Courtyard of the Ben Youssef Madrasa", "Cour de la médersa Ben Youssef"),
    T("Estanque rectangular frente a un arco tallado y muros de azulejos en la madraza Ben Youssef", "Rectangular pool in front of a carved arch and tiled walls at the Ben Youssef Madrasa", "Bassin rectangulaire devant une arche sculptée et des murs ornés de zelliges à la médersa Ben Youssef"),
  ),
});

export const NORTHERN_PHOTOS = Object.freeze({
  volubilis: {
    src: NORTH_HUB_IMAGES.galleryImperial[2],
    caption: T("Mosaicos romanos de Volubilis", "Roman mosaics at Volubilis", "Mosaïques romaines de Volubilis"),
    alt: T("Mosaico en el suelo de las ruinas de Volubilis, con columnas de piedra al fondo", "Floor mosaic among the ruins of Volubilis, with stone columns in the distance", "Mosaïque au sol dans les ruines de Volubilis, avec des colonnes de pierre au loin"),
  },
  oudayas: P("rabat-oudayas-gate", null,
    C("Kasbah of the Udayas, Rabat - Bab Oudaia gate.jpg", "Aemazy"),
    T("Entrada a la kasbah de los Oudayas, Rabat", "Entrance to the Kasbah of the Udayas, Rabat", "Entrée de la kasbah des Oudayas, Rabat"),
    T("Escalinata entre palmeras que sube hasta la puerta de piedra de la kasbah", "Steps between palm trees leading up to the stone gate of the kasbah", "Escalier bordé de palmiers menant à la porte en pierre de la kasbah"),
  ),
  asilah: {
    src: NORTH_HUB_IMAGES.galleryRif[4],
    caption: T("Murallas de Asilah", "The ramparts of Asilah", "Les remparts d’Asilah"),
    alt: T("Casas blancas detrás de las murallas de piedra de Asilah, junto a la costa", "White houses behind the stone ramparts of Asilah on the coast", "Maisons blanches derrière les remparts en pierre d’Asilah, sur la côte"),
  },
  tetouan: {
    src: NORTH_HUB_IMAGES.galleryRif[1],
    caption: T("Tetuán, la ciudad blanca", "Tetouan, the white city", "Tétouan, la ville blanche"),
    alt: T("Una plaza de Tetuán con arcos blancos y casas que suben por la ladera", "A square in Tetouan with white arches and houses climbing the hillside", "Une place de Tétouan avec des arcades blanches et des maisons à flanc de colline"),
  },
  fezAirport: P("fez-saiss-airport", null,
    C("Fes Airport.jpg", "Flower.brp"),
    T("Aeropuerto de Fez-Saïss", "Fez–Saïss Airport", "Aéroport de Fès-Saïss"),
    T("Fachada geométrica de la terminal de Fez-Saïss al amanecer", "The geometric façade of the Fez–Saïss terminal at dawn", "Façade aux motifs géométriques de l’aérogare de Fès-Saïss à l’aube"),
  ),
  casablanca: P("casablanca-hassan-ii", null,
    C("Mezquita Hassan II (reflejo en agua).jpg", "Fraguando"),
    T("Mezquita Hassan II, Casablanca", "Hassan II Mosque, Casablanca", "Mosquée Hassan II, Casablanca"),
    T("El alminar de la mezquita Hassan II reflejado en el agua entre las rocas de la costa", "The minaret of the Hassan II Mosque reflected in water among coastal rocks", "Le minaret de la mosquée Hassan II se reflète dans l’eau entre les rochers du littoral"),
  ),
  marrakech: P("marrakech-koutoubia", null,
    C("Kutubiyya Mosque Minaret in Marrakech medina along with palm tree and lamp.jpg", "FuriousYogi"),
    T("La Koutoubia, Marrakech", "The Koutoubia, Marrakech", "La Koutoubia, Marrakech"),
    T("Alminar de la Koutoubia junto a una palmera bajo un cielo azul", "The Koutoubia minaret beside a palm tree under a blue sky", "Minaret de la Koutoubia à côté d’un palmier sous un ciel bleu"),
  ),
});

// Keep these saved editorial photos; only describe the exact image inspected.
// The copy is not carried over if the editor replaces or clears that image.
export const VERIFIED_EDITOR_PHOTO_COPY = Object.freeze({
  "poi.agafay.gallery.2": E(
    "library/unsplash_jMb3w4jsorA_9fded996.jpg",
    T("Entre colinas pedregosas", "Among the stony hills", "Entre les collines pierreuses"),
    T("Pistas de tierra entre colinas áridas", "Dirt tracks among dry hills", "Pistes de terre entre des collines arides"),
  ),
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
  "poi.cedros-atlas.gallery.0": E(
    "library/pexels_35503956_938b0cde.jpg",
    T("Un cedro entre el follaje", "A cedar among the foliage", "Un cèdre dans le sous-bois"),
    T("Tronco y ramas extendidas de un gran cedro", "Trunk and spreading branches of a large cedar", "Tronc et branches étalées d’un grand cèdre"),
  ),
  "poi.cedros-atlas.gallery.2": E(
    "library/pexels_12117907_b4832f4d.jpg",
    T("Un macaco de Berbería", "A Barbary macaque", "Un macaque de Barbarie"),
    T("Macaco de Berbería agarrado al tronco de un árbol", "Barbary macaque clinging to a tree trunk", "Macaque de Barbarie agrippé au tronc d’un arbre"),
  ),
  "poi.sidiali.gallery.0": E(
    "slots/poi.sidiali.gallery.0/f260678203934ef480bf793167512bda.webp",
    T("La terraza frente al lago de Sidi Ali", "Terrace overlooking Lake Sidi Ali", "Terrasse face au lac de Sidi Ali"),
    T("Terraza de madera con mesas y vistas al lago de Sidi Ali", "Wooden terrace with tables overlooking Lake Sidi Ali", "Terrasse en bois avec des tables et vue sur le lac de Sidi Ali"),
  ),
  "poi.sidiali.gallery.1": E(
    "slots/poi.sidiali.gallery.1/79df65e3d0d348ec9ea267ddde5230ce.webp",
    T("El hotel Xaluca junto al lago", "The Xaluca hotel by the lake", "L’hôtel Xaluca au bord du lac"),
    T("Fachada de piedra del hotel Xaluca bajo una ladera rojiza", "Stone façade of the Xaluca hotel below a red hillside", "Façade en pierre de l’hôtel Xaluca au pied d’un versant rougeâtre"),
  ),
  "poi.sidiali.gallery.2": E(
    "slots/poi.sidiali.gallery.2/5274daa2d93b4f8db63116cd6c088251.webp",
    T("Sidi Ali con nieve", "Snow at Lake Sidi Ali", "Neige au lac de Sidi Ali"),
    T("Camino junto al lago con nieve en las laderas de la orilla opuesta", "Lakeside road with snow on the slopes across the water", "Route au bord du lac avec de la neige sur les versants de l’autre rive"),
  ),
});

// Use the same exact slots in the itinerary mosaic and the map's place cards.
// The old source is retired only in the listed slot: it may be valid elsewhere.
export const VERIFIED_PLACE_PHOTOS = Object.freeze({
  "poi.agafay.gallery.0": P(
    "agafay-hills", null,
    C("Agafay Desert, Morocco, 20250125 1847 7294.jpg", "Jakub Hałun", "CC BY 4.0"),
    T("Las colinas de Agafay", "The hills of Agafay", "Les collines d’Agafay"),
    T("Colinas pedregosas y redondeadas con el Alto Atlas en el horizonte", "Rounded stony hills with the High Atlas on the horizon", "Collines pierreuses arrondies avec le Haut Atlas à l’horizon"),
  ),
  "poi.agafay.gallery.1": P(
    "agafay-dromedaries", null,
    C("Dromedaries in the Agafay Desert, Morocco, 20250125 1751 7271.jpg", "Jakub Hałun", "CC BY 4.0"),
    T("Dromedarios en Agafay", "Dromedaries in Agafay", "Dromadaires à Agafay"),
    T("Dos dromedarios ensillados en una llanura de piedra, con una caravana al fondo", "Two saddled dromedaries on a stony plain, with a camel train in the distance", "Deux dromadaires sellés sur une plaine pierreuse, avec une caravane au loin"),
  ),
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
  "poi.cedros-atlas.gallery.1": P(
    "azrou-cedar-forest", "pexels_18614213_ac1d1793.jpg",
    C("Cédraie Azrou.jpg", "Reda Abouakil", "CC BY-SA 3.0"),
    T("Bosque de cedros cerca de Azrou", "Cedar forest near Azrou", "Cédraie près d’Azrou"),
    T("Cedros altos sobre un suelo pedregoso cubierto de vegetación", "Tall cedars above rocky ground covered in greenery", "Grands cèdres sur un sol pierreux couvert de végétation"),
  ),
  "poi.sidiali.gallery.0": SIDIALI_LAKE_PHOTOS[0],
  "poi.sidiali.gallery.1": SIDIALI_LAKE_PHOTOS[1],
  "poi.sidiali.gallery.2": SIDIALI_LAKE_PHOTOS[2],
});

const withRetiredSources = (photo, ...sources) => ({
  ...photo, supersedes: [...(photo.supersedes || []), ...sources],
});

const tangierBay = withRetiredSources(P("tangier-kasbah-bay", "becb33a339df4adda3af03391813de7b",
  C("Panorama Tanger Bay Tangier Marokko.jpg", "Herbert wie"),
  T("La bahía de Tánger desde la kasbah", "Tangier Bay from the kasbah", "La baie de Tanger depuis la kasbah"),
  T("Azoteas de la medina de Tánger frente al puerto y la bahía", "Rooftops of Tangier’s medina overlooking the port and bay", "Toits de la médina de Tanger devant le port et la baie"),
), IMG.essaouiraPort);

const essaouiraSkala = withRetiredSources(P("essaouira-skala-du-port", "becb33a339df4adda3af03391813de7b",
  C("Skala du Port Essaouira Morocco.jpg", "CastlesCatalog · castlescatalog.com"),
  T("La Skala del puerto de Essaouira", "The Skala du Port in Essaouira", "La Skala du Port à Essaouira"),
  T("Barcas pesqueras azules bajo la torre de piedra del puerto de Essaouira", "Blue fishing boats below the stone tower in Essaouira’s harbour", "Barques de pêche bleues au pied de la tour en pierre du port d’Essaouira"),
), IMG.essaouiraPort);

const springToubkal = P("toubkal-spring-blossom", null,
  C("Spring blossom Toubkal National Park.jpg", "Toni Wöhrl"),
  T("Primavera en el valle de Imlil, parque nacional del Toubkal", "Spring in the Imlil Valley, Toubkal National Park", "Printemps dans la vallée d’Imlil, parc national du Toubkal"),
  T("Árboles en flor en el valle de Imlil con montañas nevadas al fondo", "Blossoming trees in the Imlil Valley with snow-covered mountains behind them", "Arbres en fleurs dans la vallée d’Imlil sur fond de montagnes enneigées"),
);

// Only exact, reviewed sources are retired. Other editor selections and clears stay in effect.
export const TRAVEL_GUIDE_PHOTOS = Object.freeze({
  "que-ver-en-Marruecos.destinations.norte.tanger.image": tangierBay,
  "que-ver-en-Marruecos.destinations.costa.essaouira.image": essaouiraSkala,
  "que-ver.map-detail.tanger.image": tangierBay,
  "que-ver.map-detail.essaouira.image": essaouiraSkala,
  "when-travel.season.spring.image": withRetiredSources(springToubkal, "https://images.unsplash.com/photo-1559925523-10de9e23cf90?fit=crop"),
  "when-travel.season.summer.image": P("essaouira-atlantic-coast", "pexels_27912197_3c048dc1.webp",
    C("Essaouira Coastline, Morocco.jpg", "Mustang Joe", "CC0"),
    T("La costa atlántica de Essaouira", "Essaouira’s Atlantic coast", "La côte atlantique d’Essaouira"),
    T("Rocas batidas por el Atlántico frente a Essaouira", "Waves washing over rocks off Essaouira", "Vagues de l’Atlantique sur les rochers au large d’Essaouira"),
  ),
  "when-travel.season.summer.reco.0": withRetiredSources(ESSAOUIRA_PORT_PHOTO, IMG.essaouiraPort),
  "when-travel.season.winter.image": withRetiredSources(P("oukaimeden-winter", null,
    C("Oukaimeden enneigé.jpg", "WafaaBerrada"),
    T("El Oukaïmeden nevado, visto desde Marrakech", "Snow-covered Oukaimeden seen from Marrakech", "L’Oukaïmeden enneigé, vu de Marrakech"),
    T("Montañas nevadas del Oukaïmeden tras las azoteas de Marrakech", "Snow-covered slopes of Oukaimeden beyond the rooftops of Marrakech", "Pentes enneigées de l’Oukaïmeden derrière les toits de Marrakech"),
  ), "https://images.unsplash.com/photo-1547234935-80c7145ec969?fit=crop"),
  "when-travel.season.winter.reco.2": withRetiredSources(ESCAPADAS_POSTCARD_PHOTOS.highAtlas, "/api/files/xaluca/library/pexels_37684083_cfd07c4d.webp"),
  "climate.season.spring": withRetiredSources(springToubkal, IMG.atlasSnowy),
  "climate.season.autumn": withRetiredSources(P("erg-chebbi-golden-dunes", null,
    C("Erg Chebbi sunset.jpg", "Thomas Fuhrmann · SnowmanStudios"),
    T("Atardecer en las dunas de Erg Chebbi", "Sunset over the Erg Chebbi dunes", "Coucher de soleil sur les dunes de l’erg Chebbi"),
    T("Surcos en la arena naranja de Erg Chebbi con el sol en el horizonte", "Ripples in Erg Chebbi’s orange sand with the sun on the horizon", "Ondulations dans le sable orangé de l’erg Chebbi avec le soleil à l’horizon"),
  ), "https://images.unsplash.com/photo-1549140600-78c9b8275e9d?fit=crop"),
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
