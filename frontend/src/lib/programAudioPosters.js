import { ATLAS_TODRA_PHOTO } from "./atlasDayPhotos";
import { ADVENTURE_SLOT_PHOTOS } from "./adventurePhotos";
import { TIZI_PASS_PHOTO } from "./sixNightDayPhotos";
import {
  ESCAPADAS_MOSAIC_PHOTOS as MOSAIC,
  ESCAPADAS_POSTCARD_PHOTOS as POSTCARD,
  NORTHERN_PHOTOS as NORTH,
  SIDIALI_LAKE_PHOTOS as LAKE,
  TRAVEL_GUIDE_PHOTOS as GUIDE,
  VERIFIED_PLACE_PHOTOS as PLACE,
} from "./verifiedPlacePhotos";

// The original site-wide default, including the identical migrated CMS copy.
// Only these exact sources may be replaced when a poster has been saved.
export const LEGACY_AUDIO_POSTERS = Object.freeze([
  "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=2400&q=85",
  "/api/files/xaluca/library/migrated_808270e280294e75b9ecb6f911eb88e7.webp",
]);

const pexels = (slug, place, es, en, fr) => {
  const id = slug.match(/\d+$/)[0];
  return {
    src: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1920`,
    place,
    alt: { es, en, fr },
    credit: {
      source: `https://www.pexels.com/photo/${slug}/`, author: "Pexels",
      license: "Pexels License", licenseUrl: "https://www.pexels.com/license/",
    },
  };
};
const at = (place, { src, alt, credit }) => ({ place, src, alt, credit });

const ergClouds = pexels("golden-sands-of-erg-chebbi-desert-in-morocco-37441710", "Erg Chebbi",
  "Dunas del Erg Chebbi bajo un cielo nuboso", "Erg Chebbi dunes under a cloudy sky", "Dunes de l’erg Chebbi sous un ciel nuageux");
const merzougaSunset = pexels("sunset-over-merzouga-sahara-desert-dunes-29107889", "Erg Chebbi",
  "Dunas de Merzouga al atardecer", "The dunes of Merzouga at sunset", "Les dunes de Merzouga au coucher du soleil");
const merzougaTwilight = pexels("dramatic-sky-over-merzouga-sand-dunes-37441665", "Erg Chebbi",
  "Dunas de Merzouga bajo un cielo de tormenta al anochecer", "Merzouga dunes beneath a dramatic sky at dusk", "Dunes de Merzouga sous un ciel chargé au crépuscule");
const merzougaDunes = pexels("vast-sand-dunes-in-merzouga-morocco-desert-landscape-35786679", "Erg Chebbi",
  "Dunas de Merzouga con vegetación dispersa bajo un cielo azul", "Merzouga dunes with sparse vegetation under blue sky", "Dunes de Merzouga à la végétation clairsemée sous un ciel bleu");
const merzougaBlue = pexels("sand-dunes-under-blue-sky-2403629", "Erg Chebbi",
  "Dunas de Merzouga bajo un cielo iluminado por el atardecer", "Merzouga dunes under an evening sky", "Dunes de Merzouga sous un ciel éclairé par le couchant");
const caravanSunset = pexels("camel-caravan-at-sunset-in-merzouga-desert-35786470", "Erg Chebbi",
  "Silueta de una caravana de dromedarios al atardecer en Merzouga", "Silhouette of a camel caravan at sunset in Merzouga", "Silhouette d’une caravane de dromadaires au coucher du soleil à Merzouga");
const caravanCrest = pexels("sunset-camel-caravan-in-merzouga-desert-29107898", "Erg Chebbi",
  "Caravana de dromedarios recortada contra el cielo de Merzouga", "Camel caravan silhouetted against the sky in Merzouga", "Caravane de dromadaires se détachant sur le ciel de Merzouga");
const caravanDunes = pexels("camel-caravan-traversing-merzouga-dunes-29107895", "Erg Chebbi",
  "Caravana de dromedarios que atraviesa las dunas de Merzouga", "Camel caravan crossing the dunes of Merzouga", "Caravane de dromadaires traversant les dunes de Merzouga");
const aitPanorama = pexels("the-ksar-ait-ben-haddou-in-ait-ben-haddou-morocco-6771187", "Aït Ben Haddou",
  "El ksar de Aït Ben Haddou en un paisaje árido", "The ksar of Aït Ben Haddou in an arid landscape", "Le ksar d’Aït Ben Haddou dans un paysage aride");
const aitBlueSky = pexels("ksar-ait-ben-haddou-under-clear-blue-sky-29107896", "Aït Ben Haddou",
  "El ksar de Aït Ben Haddou bajo un cielo despejado", "The ksar of Aït Ben Haddou under clear sky", "Le ksar d’Aït Ben Haddou sous un ciel dégagé");
const aitVillage = pexels("scenic-view-of-ait-ben-haddou-morocco-29976840", "Aït Ben Haddou",
  "Arquitectura de tierra en Aït Ben Haddou", "Earthen architecture in Aït Ben Haddou", "Architecture en terre à Aït Ben Haddou");
const dadesRoad = pexels("winding-mountain-road-in-dades-gorges-morocco-28804535", "Dadès",
  "Carretera de curvas cerradas en las gargantas del Dadès", "Hairpin bends in the Dadès Gorge", "Lacets de la route dans les gorges du Dadès");
const dadesRock = pexels("dades-gorges-rock-formation-photo-14145715", "Dadès",
  "Formaciones rocosas en las gargantas del Dadès", "Rock formations in the Dadès Gorge", "Formations rocheuses dans les gorges du Dadès");
const dadesGreen = pexels("scenic-view-of-dades-valley-in-morocco-s-atlas-mountains-33898629", "Dadès",
  "Árboles y montañas del valle del Dadès", "Trees and mountains in the Dadès Valley", "Arbres et montagnes de la vallée du Dadès");
const dadesValley = pexels("scenic-view-of-the-dades-valley-in-morocco-36247407", "Dadès",
  "Vista del valle del Dadès cerca de Kalaat M’Gouna", "View of the Dadès Valley near Kalaat M’Gouna", "Vue sur la vallée du Dadès près de Kalaat M’Gouna");
const todra = pexels("gorgeous-view-of-todra-gorge-in-morocco-33530297", "Todra",
  "Acantilados rocosos en las gargantas del Todra", "Rock cliffs in the Todra Gorge", "Falaises rocheuses dans les gorges du Todra");
const todraPalms = pexels("scenic-view-of-todra-gorge-in-morocco-34728491", "Todra",
  "Palmeras al pie de las paredes rocosas del Todra", "Palm trees below the rock walls of the Todra Gorge", "Palmiers au pied des parois rocheuses des gorges du Todra");
const ziz = pexels("desert-oasis-landscape-in-errachidia-morocco-36430916", "Valle del Ziz",
  "Palmeral del valle del Ziz entre laderas áridas", "Palm grove between arid slopes in the Ziz Valley", "Palmeraie de la vallée du Ziz entre des versants arides");
const fezRoofs = pexels("panoramic-view-of-fes-medina-from-rooftop-30398390", "Fez",
  "Panorámica de la medina de Fez desde una azotea", "Panoramic rooftop view of the Fez medina", "Vue panoramique sur la médina de Fès depuis un toit");
const fezStreet = pexels("bustling-street-in-fes-medina-morocco-28582578", "Fez",
  "Calle de la medina de Fez con puestos de mercado", "Market stalls along a street in the Fez medina", "Étalages dans une rue de la médina de Fès");
const fezMinaret = pexels("bustling-fes-medina-street-with-historic-minaret-35024223", "Fez",
  "Calle concurrida de Fez con un alminar al fondo", "Busy street in Fez with a minaret in the background", "Rue animée de Fès avec un minaret en arrière-plan");
const volubilis = pexels("ruins-of-volubilis-basilica-in-morocco-18767562", "Volubilis",
  "Ruinas de la basílica romana de Volubilis", "Ruins of the Roman basilica at Volubilis", "Ruines de la basilique romaine de Volubilis");
const chefchaouen = pexels("chefchaouen-blue-cityscape-in-morocco-37098241", "Chefchaouen",
  "Casas azules de Chefchaouen entre colinas", "Blue houses of Chefchaouen amid the hills", "Maisons bleues de Chefchaouen au milieu des collines");
const chefchaouenMountains = pexels("charming-landscape-of-chefchaouen-morocco-33960050", "Chefchaouen",
  "Chefchaouen con las montañas del Rif al fondo", "Chefchaouen with the Rif mountains behind it", "Chefchaouen avec les montagnes du Rif en arrière-plan");
const asilah = pexels("scenic-view-of-asilah-beach-with-historic-fortress-34171046", "Asilah",
  "Playa de Asilah junto a la fortaleza histórica", "Asilah beach beside the historic fortress", "Plage d’Asilah à côté de la forteresse historique");
const asilahCoast = pexels("serene-coastal-walk-on-asilah-beach-morocco-30741689", "Asilah",
  "Dos personas pasean por la playa de Asilah", "Two people walking along Asilah beach", "Deux personnes se promènent sur la plage d’Asilah");
const koutoubia = pexels("koutoubia-mosque-tower-in-marrakech-garden-setting-30710070", "Marrakech",
  "El alminar de la Koutoubia entre jardines de Marrakech", "The Koutoubia minaret amid gardens in Marrakech", "Le minaret de la Koutoubia au milieu des jardins de Marrakech");
const jemaa = pexels("bustling-jemaa-el-fnaa-market-at-sunset-34793906", "Marrakech",
  "La plaza Jemaa el-Fna de Marrakech al atardecer", "Jemaa el-Fna square in Marrakech at sunset", "La place Jemaa el-Fna à Marrakech au coucher du soleil");
const bahia = pexels("bahia-palace-in-marrakesh-morocco-4220977", "Marrakech",
  "Patio del Palacio de la Bahía en Marrakech", "Courtyard of the Bahia Palace in Marrakech", "Cour du palais de la Bahia à Marrakech");
const bahiaCourtyard = pexels("courtyard-of-aged-moroccan-palace-on-sunny-day-6306312", "Marrakech",
  "Arcadas en un patio soleado del Palacio de la Bahía", "Arcades in a sunlit courtyard of the Bahia Palace", "Arcades dans une cour ensoleillée du palais de la Bahia");
const koutoubiaReflection = pexels("koutoubia-mosque-reflection-in-marrakech-36658849", "Marrakech",
  "Reflejo de la Koutoubia y las palmeras en el agua", "Reflection of the Koutoubia and palm trees in water", "Reflet de la Koutoubia et des palmiers dans l’eau");

// Curated per programme against its itinerary, not inferred from the generic
// tour category. Similar programmes can showcase different stops or views.
export const PROGRAM_AUDIO_POSTERS = Object.freeze({
  tourDesiertoAtlas45: caravanDunes,
  tourDesiertoAtlas56: at("Erg Chebbi", GUIDE["climate.season.autumn"]),
  tourDesiertoAtlas67: at("Errachidia", PLACE["poi.errachidia.gallery.0"]),
  tourAtlasDesierto45: at("Todra", ATLAS_TODRA_PHOTO),
  tourAtlasDesierto56: at("Boutaghrar", PLACE["poi.boutaghrar.gallery.1"]),
  tourAtlasDesierto67: ergClouds,

  tourMarrakechErg45: aitBlueSky,
  tourMarrakechErg56: jemaa,
  tourMarrakechErg67: caravanSunset,
  tourMarrakechErg78: dadesValley,
  tourErgMarrakech45: dadesRoad,
  tourErgMarrakech56: merzougaSunset,
  tourErgMarrakech67: aitPanorama,
  tourErgMarrakech78: koutoubia,

  tourMarrakechLoop23: aitVillage,
  tourMarrakechLoop34: todra,
  tourMarrakechLoop45: merzougaDunes,
  tourMarrakechLoop56: bahiaCourtyard,
  tourMarrakechLoop67: caravanCrest,
  tourMarrakechLoop78: dadesRock,

  tourMarrakechEss67: at("Essaouira", GUIDE["que-ver.map-detail.essaouira.image"]),
  tourFezAtlasErr56: ziz,

  tourFezRak67: at("cedros", PLACE["poi.cedros-atlas.gallery.1"]),
  tourFezRak78: fezRoofs,
  tourFezRak89: dadesGreen,
  tourFezRak910: merzougaTwilight,
  tourFezSidialiRak78: at("Sidi Ali", LAKE[0]),
  tourFezSidialiRak89: at("Marrakech", NORTH.marrakech),
  tourFezSidialiRak910: koutoubiaReflection,
  tourMarrakechFez67: at("Tizi n'Tichka", TIZI_PASS_PHOTO),
  tourMarrakechFez78: at("Fez", POSTCARD.fezSunset),
  tourMarrakechFez89: fezMinaret,
  tourMarrakechFez910: at("Valle del Ziz", PLACE["poi.errachidia.gallery.1"]),
  tourFezSidialiOzz67: merzougaBlue,
  tourFezSidialiOzz78: at("Fez", POSTCARD.fezChouara),
  tourOzzSidialiFez56: fezStreet,
  tourOzzSidialiFez67: todraPalms,
  tourOzzSidialiFez78: at("Erg Chebbi", ADVENTURE_SLOT_PHOTOS["aventura.exp.experiencias-nomadas.image"]),
  tourTangerRak89: at("Tánger", GUIDE["que-ver.map-detail.tanger.image"]),
  tourTangerRak910: bahia,

  tourCiudadesImperiales45: at("Casablanca", NORTH.casablanca),
  tourCiudadesImperiales67: at("Meknes", PLACE["poi.heri-es-souani.gallery.1"]),
  tourCiudadesImperialesRif67: chefchaouen,
  tourCiudadesImperialesRif78: at("Rabat", NORTH.oudayas),
  tourTangerFez45: chefchaouenMountains,
  tourTangerFez56: asilah,
  tourFezTanger56: volubilis,
  tourFezTanger67: asilahCoast,

  tourEscapadaDesierto34: at("Erg Chebbi", POSTCARD.ergChebbiCamp),
  tourEscapadaAtlas34: at("M'Goun", PLACE["poi.gargantas-mgoun.gallery.0"]),
  tourEscapadaFez23: at("Fez", POSTCARD.fezGate),
  tourEscapadaFez34: at("Meknès", PLACE["poi.moulay-ismail-mausoleo.gallery.1"]),
  tourEscapadaFezSidiali34: at("Sidi Ali", LAKE[1]),
  tourEscapadaFezSidiali45: at("Sidi Ali", LAKE[2]),
  tourEscapadaMarrakech23: at("Marrakech", MOSAIC.benYoussef),
  tourEscapadaRakAgafay34: at("Agafay", POSTCARD.agafay),
});
