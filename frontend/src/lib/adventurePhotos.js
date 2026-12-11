import { galleryPhotoIdentity } from "./galleryPhotoIdentity";

const T = (es, en, fr) => ({ es, en, fr });
const media = (path) => `/api/files/xaluca/${path}`;
const lib = (file) => media(`library/${file}.webp`);
const local = (file) => `/gallery-photos/${file}.jpg`;
const commons = (file, author, license, licenseUrl) => ({
  source: `https://commons.wikimedia.org/wiki/File:${file}`,
  author, license, licenseUrl,
});
const photo = (src, caption, alt, credit) => ({ src, caption, alt, credit });

// Original Xaluca editorial series used in the two published Enduro itineraries.
// The copies describe the actual scenes without assigning a specific piste to an unlabelled frame.
export const ENDURO_PHOTOS = Object.freeze({
  track: photo(lib("cc189b49e6a24e7f91cd79e1ee65a98b"),
    T("Enduro por el sur de Marruecos", "Enduro riding in southern Morocco", "Enduro dans le sud du Maroc"),
    T("Un motorista baja por una ladera de tierra a contraluz", "A backlit motorcyclist rides down a dirt slope", "Un motard descend une pente de terre à contre-jour")),
  sunset: photo(lib("aeaf9ac92d4146d8b3240358e3273c6a"),
    T("Enduro al atardecer", "Enduro riding at sunset", "Enduro au coucher du soleil"),
    T("Silueta de un motorista de enduro sobre una cresta al ponerse el sol", "Silhouette of an enduro rider on a ridge at sunset", "Silhouette d’un motard d’enduro sur une crête au coucher du soleil")),
  slope: photo(lib("159a24685e2a43988f5c197467b2c976"),
    T("En moto por el desierto", "Riding through the desert", "À moto dans le désert"),
    T("Un motorista sube una pendiente de tierra levantando polvo", "A motorcyclist kicks up dust while climbing a dirt slope", "Un motard soulève de la poussière en gravissant une pente de terre")),
});

const slotPhoto = (image, ...supersedes) => ({ ...image, supersedes });

// Correct only the audited choice in each slot; later or unrelated editor
// selections (including explicit clears) continue to take precedence.
export const ADVENTURE_SLOT_PHOTOS = Object.freeze({
  "aventura.exp.trekking-atlas.image": slotPhoto(photo(local("toubkal-hikers"),
    T("Senderismo frente al Toubkal", "Hiking opposite Mount Toubkal", "Randonnée face au Toubkal"),
    T("Senderistas en una ladera pedregosa frente al macizo nevado del Toubkal", "Hikers on a rocky slope opposite the snow-covered Toubkal massif", "Des randonneurs sur un versant pierreux face au massif enneigé du Toubkal"),
    commons("Jebel_Toubkal_and_a_group_of_hikers.jpg", "Kurinurm", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/")),
    media("library/pexels_38314744_84cf2fee.webp")),
  "aventura.exp.experiencias-nomadas.image": slotPhoto(photo(local("merzouga-nomad-camp"),
    T("Campamento nómada en Merzouga", "Nomadic camp in Merzouga", "Campement nomade à Merzouga"),
    T("Una persona entre tiendas de tela y palmeras en Merzouga", "A person among canvas tents and palm trees in Merzouga", "Une personne entre des tentes en toile et des palmiers à Merzouga"),
    { source: "https://www.pexels.com/photo/nomadic-camp-in-merzouga-desert-morocco-36205808/", author: "Pavel Morillo", license: "Pexels", licenseUrl: "https://www.pexels.com/license/" }),
    media("slots/poi.khamlia.gallery.2/da64527dd86c48848b72aca2724ee47f.webp")),
  "aventura.exp.campamentos-dunas.image": slotPhoto(photo(local("erg-chigaga-camp"),
    T("Vivac en Erg Chigaga · imagen de referencia", "Bivouac in Erg Chigaga · reference photo", "Bivouac à l’erg Chigaga · photo d’illustration"),
    T("Una tienda oscura al pie de una duna de Erg Chigaga, con dromedarios sobre la cresta", "A dark tent below a dune in Erg Chigaga, with camels along the crest", "Une tente sombre au pied d’une dune de l’erg Chigaga et des dromadaires sur la crête"),
    commons("Camp_in_Erg_Chegaga_-_panoramio.jpg", "Angela Stefanoni", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0/")),
    media("slots/landmark.bivouac-luxe.gallery.0/db7a89862b22423f886987c4ddbb8dc7.webp")),
  "aventura.exp.dakar-experience.image": slotPhoto(photo(local("merzouga-rally"),
    T("Archivo: Rally de Merzouga 2014", "From the archive: 2014 Merzouga Rally", "Archives : rallye de Merzouga 2014"),
    T("Dos pilotos de rally en moto sobre una duna de Merzouga, uno en pleno salto", "Two rally motorcyclists on a dune in Merzouga, one airborne", "Deux pilotes de rallye à moto sur une dune de Merzouga, dont l’un en plein saut"),
    commons("Laia_Sanz_apripista.jpg", "Merzouga Rally", "Public Domain Mark 1.0", "https://creativecommons.org/publicdomain/mark/1.0/")),
    media("library/pexels_37296422_a6f8bb40.webp")),
  "viajes.aventura.editorial.tu-aventura.image": slotPhoto(ENDURO_PHOTOS.slope,
    "https://images.unsplash.com/photo-1570133435536-7ececf000ef6?fit=crop"),
  "trip.tourEnduroAventura34.hero": slotPhoto(ENDURO_PHOTOS.track,
    lib("migrated_931026ddfe254e67a665d4f7c196790d")),
  "trip.tourEnduroAventura45.hero": slotPhoto(ENDURO_PHOTOS.sunset,
    lib("migrated_2b1e6c55ba5f4df8a622db95f2c8b720")),
});

const dayPhotos = [
  ENDURO_PHOTOS.track, ENDURO_PHOTOS.sunset, ENDURO_PHOTOS.slope,
  photo(lib("d7c144462a7b4fa0b08429a85e91591e"),
    T("Dunas del sur de Marruecos", "Dunes in southern Morocco", "Dunes du sud du Maroc"),
    T("Dunas iluminadas de lado, con una planta seca en primer plano", "Side-lit dunes with a dry plant in the foreground", "Dunes éclairées de côté, avec une plante sèche au premier plan")),
  photo(lib("4d005ae452184ea4a4b4e5d216f9aa06"),
    T("Kasbah Hotel Xaluca, Erfoud", "Kasbah Hotel Xaluca, Erfoud", "Kasbah Hotel Xaluca, Erfoud"),
    T("Letras luminosas de Xaluca junto a unas palmeras de noche", "Illuminated Xaluca letters beside palm trees at night", "Lettres lumineuses de Xaluca près de palmiers de nuit")),
  photo(media("slots/viajes.atlas_desierto.programa_4n_5d.day.dia-3.image/8fb9a53ec54a464fbc682273ff9af743.webp"),
    T("Travesía en 4×4 por las dunas", "Crossing the dunes by 4×4", "Traversée des dunes en 4×4"),
    T("Un vehículo 4×4 cruza dunas anaranjadas surcadas por huellas", "A 4×4 crosses orange dunes marked by tyre tracks", "Un 4×4 traverse des dunes orangées sillonnées de traces de pneus")),
  photo(media("slots/landmark.errachidia-airport.gallery.1/e4525b3c8b58410297360cffa912e842.webp"),
    T("Aeropuerto Moulay Ali Cherif, Errachidia", "Moulay Ali Cherif Airport, Errachidia", "Aéroport Moulay Ali Cherif, Errachidia"),
    T("Fachada de la terminal de Errachidia con el nombre del aeropuerto sobre el tejado", "Errachidia terminal façade with the airport name on the roof", "Façade de l’aérogare d’Errachidia portant le nom de l’aéroport sur le toit")),
  photo(media("library/pexels_4869960_20b19e0e.jpg"),
    T("Caravana en las dunas de Merzouga", "Camel caravan in the dunes of Merzouga", "Caravane de dromadaires dans les dunes de Merzouga"),
    T("Una hilera de dromedarios con jinetes cruza las dunas anaranjadas", "A line of camels with riders crosses the orange dunes", "Une file de dromadaires montés traverse les dunes orangées")),
];

const bySource = new Map(dayPhotos.map((p) => [galleryPhotoIdentity(p.src), p]));
const enduroKey = /^viajes\.aventura\.enduro\.programa_(?:3n_4d|4n_5d)\.day\.\d+\.dia-\d+$/;
export const isEnduroDayGallery = (key) => enduroKey.test(key);
export const ENDURO_RETURN_GALLERY_KEY = "viajes.aventura.enduro.programa_4n_5d.day.5.dia-5";
const airport = galleryPhotoIdentity(dayPhotos[6].src);
const retiredLead = galleryPhotoIdentity(media("slots/landmark.mirador-desierto.gallery.1/fc093d3636374e9ea8f25545369d0ff2.webp"));
const camelReupload = galleryPhotoIdentity(lib("pexels_4869960_922b5d94"));
const camelOriginal = galleryPhotoIdentity(dayPhotos[7].src);
const retiredReturnSources = new Set([retiredLead, camelReupload, camelOriginal]);

export function enduroDayPhotoCopy(key, src) {
  return isEnduroDayGallery(key) ? bySource.get(galleryPhotoIdentity(src)) : undefined;
}

export function enduroAuthoredAlt(value) {
  // These audited editor defaults are titles or automatic filenames, not alt text.
  return typeof value === "string" && !/\.(?:avif|gif|heic|heif|jpe?g|png|tiff?|webp)$/i.test(value.trim())
    && !["Regreso", "Ruta por las Grandes Dunas · Erg Chebbi – Merzouga – Erfoud"].includes(value.trim())
    ? value.trim() : "";
}

// Keep the curated airport photo and the relative order of all other valid
// photos. Only promote the airport if the known bad photo was the lead.
export function correctEnduroDayGallery(key, items, source) {
  if (key !== ENDURO_RETURN_GALLERY_KEY) return items;
  const identity = (item) => galleryPhotoIdentity(source(item));
  const lead = items.find((item) => source(item));
  const keep = items.filter((item) => !retiredReturnSources.has(identity(item)));
  if (!lead || identity(lead) !== retiredLead) return keep;
  const airportIndex = keep.findIndex((item) => identity(item) === airport);
  if (airportIndex < 1) return keep;
  return [keep[airportIndex], ...keep.slice(0, airportIndex), ...keep.slice(airportIndex + 1)];
}
