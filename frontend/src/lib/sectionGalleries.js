// Editorial gallery image sets per regional/landing page section.
// Each set contains curated images themed to the surrounding EditorialBlock.
import { NORTH_HUB_IMAGES } from "./northHubImages";
import { MOROCCO_PHOTOS } from "./moroccoPhotos";
import { ESCAPADAS_MOSAIC_PHOTOS, VERIFIED_PLACE_PHOTOS } from "./verifiedPlacePhotos";

const T = (es, en, fr) => ({ es, en, fr });
const MINT_TEA = T("Té a la menta marroquí", "Moroccan mint tea", "Thé à la menthe marocain");
const U = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
const MEDIA = (path) => `https://xalucatours-media.b-cdn.net/xaluca/${path}`;
const withReviewedCopy = (image, context) => ({
  ...image,
  caption: context,
  alt: T("", "", ""),
  reviewedCopy: { editorSource: image.src, caption: image.caption, alt: image.alt },
});
const reviewedMosaicPhoto = (path, context, caption, alt) =>
  withReviewedCopy({ src: MEDIA(path), caption, alt }, context);
// The bundled offline manifest still has these shared placeholders in a few
// slots. Only retire them where they conflict with the reviewed photo.
const OLD_MOSAIC_1 = MEDIA("library/migrated_19e52ca3efba4563a981d0c9005eae34.webp");
const OLD_MOSAIC_2 = MEDIA("library/migrated_af39b14dee9d4ce4a67758e953ffd77e.webp");
const AIT_BEN_HADDOU_PANORAMA = MEDIA("slots/sur-gallery-atlas-sahara.image.4/dfbec50f1cef4f2b83251a7969bf7a39.webp");
const OLD_ESCAPADAS_MOSAIC = MEDIA("library/migrated_8bb47b4a8ae54208a9d1c442467d438b.webp");
const IMLIL_MOSAIC_PHOTO = VERIFIED_PLACE_PHOTOS["que-ver-en-Marruecos.destinations.atlas.imlil.image"];

/* =====================================================================
   /viajes/surdemarruecos
===================================================================== */
export const SUR_GALLERIES = [
  // 1 · Patrimonio del sur · La ruta de las mil kasbahs
  {
    overline: T("Galería · Mil kasbahs", "Gallery · Thousand kasbahs", "Galerie · Mille kasbahs"),
    title:    T("Adobe, palmerales y caravanas.", "Adobe, palm groves and caravans.", "Adobe, palmeraies et caravanes."),
    body:     T(
      "Kasbahs centenarias, arquitectura de tierra, valles de los oasis del Drâa y herencia bereber a lo largo de la mítica ruta de las mil kasbahs.",
      "Centuries-old kasbahs, earthen architecture, Drâa oasis valleys and Berber heritage along the mythical route of a thousand kasbahs.",
      "Kasbahs séculaires, architecture en pisé, vallées des oasis du Drâa et héritage berbère le long de la mythique route des mille kasbahs.",
    ),
    accent: "#A07042",
    images: [
      { src: U("photo-1539020140153-e479b8c22e70"), caption: T("Aït Benhaddou al amanecer", "Aït Benhaddou at dawn", "Aït Benhaddou à l'aube") },
      {
        src: MEDIA("slots/sur-gallery-kasbahs.image.1/6f2c82c4450a4f7f8c56adbc489fd164.webp"),
        caption: T("Palmeral del sur de Marruecos", "Palm grove in southern Morocco", "Palmeraie du sud du Maroc"),
        alt: T("Palmeras al pie de las montañas áridas", "Palm trees at the foot of arid mountains", "Palmiers au pied de montagnes arides"),
      },
      { src: U("photo-1547234935-80c7145ec969"),    caption: T("Kasbah de Taourirt · Ouarzazate", "Taourirt Kasbah · Ouarzazate", "Kasbah Taourirt · Ouarzazate") },
      { src: MOROCCO_PHOTOS.ziz, caption: T("Palmeral del sur", "Southern palm grove", "Palmeraie du sud") },
      reviewedMosaicPhoto(
        "slots/sur-gallery-kasbahs.image.4/a53d7d5b26564b448dab4fa42e65f256.webp",
        T("Artesanía textil", "Textile crafts", "Artisanat textile"),
        T("Hilado tradicional de lana", "Traditional wool spinning", "Filage traditionnel de la laine"),
        T(
          "Artesana que hila lana con un huso delante de un telar",
          "Artisan spinning wool with a spindle in front of a loom",
          "Artisane filant la laine au fuseau devant un métier à tisser",
        ),
      ),
      { src: U("photo-1597212618440-806262de4f6b"), caption: T("Gargantas del Dades", "Dades Gorges", "Gorges du Dadès") },
      {
        // Keep the editor's panorama and its original file; only move its public placement.
        src: AIT_BEN_HADDOU_PANORAMA,
        caption: T("Ksar de Aït Ben Haddou", "Ksar of Aït Ben Haddou", "Ksar d’Aït Ben Haddou"),
        alt: T(
          "Pueblo fortificado de adobe en una colina, con un granero en la cima y árboles junto al río",
          "Fortified earthen village on a hill, with a granary on top and trees by the river",
          "Village fortifié en terre sur une colline, avec un grenier au sommet et des arbres au bord de la rivière",
        ),
        wide: true,
      },
    ],
  },
  // 2 · Puerta del desierto · Merzouga y el Erg Chebbi
  {
    overline: T("Galería · Erg Chebbi", "Gallery · Erg Chebbi", "Galerie · Erg Chebbi"),
    title:    T("La puerta del desierto.", "The gate of the desert.", "La porte du désert."),
    body:     T(
      "Las dunas de 150 m del Erg Chebbi, bivouacs de lujo, Merzouga y la luz del Sáhara que se transforma con cada hora del día.",
      "150-metre Erg Chebbi dunes, luxury bivouacs, Merzouga and Saharan light that shifts with every hour.",
      "Dunes de 150 m de l'Erg Chebbi, bivouacs de luxe, Merzouga et la lumière saharienne qui change à chaque heure.",
    ),
    accent: "#C16542",
    images: [
      { src: U("photo-1542401886-65d6c61db217"), caption: T("Camino entre dunas del Erg Chebbi", "Path through the Erg Chebbi dunes", "Sentier entre les dunes de l'Erg Chebbi") },
      { src: U("photo-1539020140153-e479b8c22e70"), caption: T("Bivouac al atardecer", "Bivouac at sunset", "Bivouac au crépuscule") },
      { src: U("photo-1570133435536-7ececf000ef6"), caption: T("Caravana de dromedarios", "Camel caravan", "Caravane de dromadaires") },
      { src: MOROCCO_PHOTOS.tea, caption: MINT_TEA },
      { src: U("photo-1570133435536-7ececf000ef6"), caption: T("Khamlia · pueblo gnaoua", "Khamlia · Gnawa village", "Khamlia · village gnaoua") },
      { src: U("photo-1570133435536-7ececf000ef6"), caption: T("Atardecer sobre el Sáhara", "Sunset over the Sahara", "Crépuscule sur le Sahara") },
    ],
  },
  // 3 · Marrakech, Atlas & Sahara
  {
    overline: T("Galería · Atlas & Sáhara", "Gallery · Atlas & Sahara", "Galerie · Atlas & Sahara"),
    title:    T("Cumbres, oasis y mares de dunas.", "Summits, oases and seas of dunes.", "Sommets, oasis et mers de dunes."),
    body:     T(
      "De la plaza Jemaa el-Fna a las cumbres del Alto Atlas, pasando por Tizi n'Tichka, las gargantas del Todra y el oasis de Skoura.",
      "From Jemaa el-Fna to the High Atlas summits via Tizi n'Tichka, the Todra Gorges and the Skoura oasis.",
      "De Jemaa el-Fna aux sommets du Haut Atlas via Tizi n'Tichka, les gorges du Todra et l'oasis de Skoura.",
    ),
    accent: "#D97742",
    images: [
      { src: U("photo-1547234935-80c7145ec969"), caption: T("Marrakech · ciudad roja", "Marrakech · the red city", "Marrakech · la ville rouge") },
      {
        src: MEDIA("slots/sur-gallery-atlas-sahara.image.1/17a2d787245649b486cb1d24fa1da10d.webp"),
        caption: T("Músico con vestimenta tradicional", "Musician in traditional dress", "Musicien en tenue traditionnelle"),
        alt: T("Músico sentado con un instrumento de cuerda", "Seated musician with a stringed instrument", "Musicien assis avec un instrument à cordes"),
      },
      { src: U("photo-1542401886-65d6c61db217"), caption: T("Gargantas del Todra", "Todra Gorges", "Gorges du Todra") },
      { src: U("photo-1542401886-65d6c61db217"), caption: T("Dunas del Sáhara", "Sahara dunes", "Dunes du Sahara") },
      {
        src: "/gallery-photos/skoura-amridil-palm-grove.jpg",
        supersedes: [AIT_BEN_HADDOU_PANORAMA],
        caption: T("La kasbah Amridil en el oasis de Skoura", "Amridil Kasbah in the Skoura oasis", "La kasbah Amridil dans l’oasis de Skoura"),
        alt: T(
          "Torres de adobe de la kasbah Amridil entre las palmeras de Skoura",
          "Earthen towers of Amridil Kasbah among the palm trees of Skoura",
          "Tours en terre de la kasbah Amridil parmi les palmiers de Skoura",
        ),
        credit: {
          author: "Maureen",
          source: "https://commons.wikimedia.org/wiki/File:Amerhidil_Qasbah_04_-_amerune.jpg",
          license: "CC BY 2.0",
          licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        },
      },
      { src: U("photo-1547234935-80c7145ec969"),    caption: T("Mercado bereber del Atlas", "Atlas Berber market", "Marché berbère de l'Atlas") },
    ],
  },
  // 4 · Marrakech & Essaouira
  {
    overline: T("Galería · Marrakech & Essaouira", "Gallery · Marrakech & Essaouira", "Galerie · Marrakech & Essaouira"),
    title:    T("Dos almas: la ciudad roja y la perla del Atlántico.", "Two souls: the red city and the Atlantic pearl.", "Deux âmes : la ville rouge et la perle de l'Atlantique."),
    body:     T(
      "Zocos, palacios y plazas vibrantes en Marrakech, contrastados con las murallas portuguesas, los gaviotas y el viento de Essaouira.",
      "Souks, palaces and vibrant squares in Marrakech, set against the Portuguese ramparts, gulls and wind of Essaouira.",
      "Souks, palais et places vibrantes à Marrakech, en contraste avec les remparts portugais, les mouettes et le vent d'Essaouira.",
    ),
    accent: "#5A7F9C",
    images: [
      { src: MOROCCO_PHOTOS.jemaa, caption: T("Plaza Jemaa el-Fna, Marrakech", "Jemaa el-Fna square, Marrakech", "Place Jemaa el-Fna, Marrakech") },
      { src: U("photo-1597212618440-806262de4f6b"), caption: T("Essaouira · murallas portuguesas", "Essaouira · Portuguese ramparts", "Essaouira · remparts portugais") },
      { src: U("photo-1597212618440-806262de4f6b"), caption: T("Especias en el zoco de Marrakech", "Spices in the Marrakech souk", "Épices dans le souk de Marrakech") },
      { src: U("photo-1539020140153-e479b8c22e70"), caption: T("Palmeral de Marrakech", "Marrakech palm grove", "Palmeraie de Marrakech") },
      { src: U("photo-1570133435536-7ececf000ef6"), caption: T("Puerto de Essaouira", "Essaouira harbour", "Port d'Essaouira") },
      {
        src: MEDIA("library/pexels_34187909_c5ff32cd.webp"),
        supersedes: [OLD_MOSAIC_1],
        caption: T("Pasaje cubierto del zoco", "Covered souk passage", "Passage couvert du souk"),
        alt: T("Callejuela cubierta del zoco con puestos a ambos lados", "Covered souk alley lined with stalls", "Ruelle couverte du souk bordée d’étals"),
      },
    ],
  },
];

/* =====================================================================
   /viajes/marruecos (Gran Sur · landing)
===================================================================== */
export const MARRUECOS_GALLERIES = [
  // Intro · Gran Sur · Una travesía total
  {
    overline: T("Galería · Marruecos integral", "Gallery · Whole Morocco", "Galerie · Maroc intégral"),
    title:    T("Una sola travesía, todos los Marruecos.", "One journey, every Morocco.", "Une seule traversée, tous les Maroc."),
    body:     T(
      "Norte imperial, Medio Atlas, dunas del Sáhara, ruta de las mil kasbahs, Alto Atlas y ciudad roja — cada paisaje y cada cultura del país en una misma ruta.",
      "Imperial north, Middle Atlas, Sahara dunes, route of a thousand kasbahs, High Atlas and the red city — every landscape and culture of the country in a single route.",
      "Nord impérial, Moyen Atlas, dunes du Sahara, route des mille kasbahs, Haut Atlas et ville rouge — tous les paysages et cultures du pays en un seul itinéraire.",
    ),
    accent: "#A07042",
    images: [
      { src: U("photo-1539020140153-e479b8c22e70"), caption: T("Fez · medina UNESCO", "Fez · UNESCO medina", "Fès · médina UNESCO") },
      {
        src: MEDIA("library/pexels_12117907_b4832f4d.jpg"),
        caption: T("Macaco de Berbería", "Barbary macaque", "Macaque de Barbarie"),
        alt: T("Macaco de Berbería sentado entre las ramas de un árbol", "Barbary macaque sitting among tree branches", "Macaque de Barbarie assis dans les branches d’un arbre"),
      },
      { src: U("photo-1542401886-65d6c61db217"), caption: T("Erg Chebbi · mar de dunas", "Erg Chebbi · sea of dunes", "Erg Chebbi · mer de dunes") },
      { src: U("photo-1539020140153-e479b8c22e70"), caption: T("Aït Benhaddou · UNESCO", "Aït Benhaddou · UNESCO", "Aït Benhaddou · UNESCO") },
      { src: MOROCCO_PHOTOS.tizi, caption: T("Tizi n'Tichka · paso del Alto Atlas", "Tizi n'Tichka · High Atlas pass", "Tizi n'Tichka · col du Haut Atlas") },
      { src: U("photo-1547234935-80c7145ec969"), caption: T("Marrakech · ciudad roja", "Marrakech · the red city", "Marrakech · la ville rouge") },
    ],
  },
];

/* =====================================================================
   /viajes/nortedemarruecos
===================================================================== */
export const NORTE_GALLERIES = [
  // 1 · El alma del Norte (after first editorial block)
  {
    overline: T("Galería · Ciudades imperiales", "Gallery · Imperial cities", "Galerie · Cités impériales"),
    title:    T("Mil años de legado.", "A thousand years of legacy.", "Mille ans d'héritage."),
    body:     T(
      "Las medinas de Fez y Meknès, los mosaicos romanos de Volubilis y Rabat — el alma cultural del norte de Marruecos.",
      "The medinas of Fez and Meknes, the Roman mosaics of Volubilis and Rabat — the cultural soul of northern Morocco.",
      "Les médinas de Fès et Meknès, les mosaïques romaines de Volubilis et Rabat — l'âme culturelle du nord du Maroc.",
    ),
    accent: "#C16542",
    images: [
      { src: NORTH_HUB_IMAGES.galleryImperial[0], caption: T("Tenerías Chouara · Fez", "Chouara tanneries · Fez", "Tanneries Chouara · Fès") },
      { src: NORTH_HUB_IMAGES.galleryImperial[1], caption: T("Bab al Mansour · Meknès", "Bab al Mansour · Meknes", "Bab al Mansour · Meknès") },
      { src: NORTH_HUB_IMAGES.galleryImperial[2], caption: T("Volubilis · mosaicos romanos", "Volubilis · Roman mosaics", "Volubilis · mosaïques romaines") },
      { src: NORTH_HUB_IMAGES.galleryImperial[3], caption: T("Rabat · Torre Hassan", "Rabat · Hassan Tower", "Rabat · Tour Hassan") },
      { src: NORTH_HUB_IMAGES.galleryImperial[4], caption: T("Madraza Bou Inania", "Bou Inania Madrasa", "Médersa Bou Inania") },
      { src: NORTH_HUB_IMAGES.galleryImperial[5], caption: T("Caligrafía y geometría", "Calligraphy and geometry", "Calligraphie et géométrie") },
    ],
  },
  // 2 · Mosaico del Norte (after second editorial block)
  {
    overline: T("Galería · Rif & Mediterráneo", "Gallery · Rif & Mediterranean", "Galerie · Rif & Méditerranée"),
    title:    T("Del añil del Rif al azul del Mediterráneo.", "From Rif indigo to Mediterranean blue.", "De l'indigo du Rif au bleu méditerranéen."),
    body:     T(
      "Chefchaouen, las cascadas de Akchour, la medina andalusí de Tetuán y las murallas portuguesas de Asilah.",
      "Chefchaouen, the Akchour waterfalls, the Andalusian medina of Tetouan and the Portuguese ramparts of Asilah.",
      "Chefchaouen, les cascades d'Akchour, la médina andalouse de Tétouan et les remparts portugais d'Asilah.",
    ),
    accent: "#5A7F9C",
    images: [
      { src: NORTH_HUB_IMAGES.galleryRif[0], caption: T("Chefchaouen · pueblo azul", "Chefchaouen · blue town", "Chefchaouen · village bleu") },
      { src: NORTH_HUB_IMAGES.galleryRif[1], caption: T("Tetuán · medina andalusí", "Tetouan · Andalusian medina", "Tétouan · médina andalouse") },
      withReviewedCopy({
        src: NORTH_HUB_IMAGES.galleryRif[2],
        caption: T("Un pequeño dique en Akchour", "A small weir in Akchour", "Un petit seuil à Akchour"),
        alt: T(
          "Agua que cae sobre un dique bajo entre dos bloques de hormigón en Akchour",
          "Water spilling over a low weir between two concrete blocks in Akchour",
          "Eau qui s’écoule par-dessus un seuil entre deux blocs de béton à Akchour",
        ),
      }, T("Paisajes del Rif", "Landscapes of the Rif", "Paysages du Rif")),
      { src: NORTH_HUB_IMAGES.galleryRif[3], caption: T("Tánger · Cabo Espartel", "Tangier · Cape Spartel", "Tanger · Cap Spartel") },
      { src: NORTH_HUB_IMAGES.galleryRif[4], caption: T("Asilah · murallas portuguesas", "Asilah · Portuguese ramparts", "Asilah · remparts portugais") },
      { src: NORTH_HUB_IMAGES.galleryRif[5], caption: T("Mediterráneo del Rif", "Rif Mediterranean", "Méditerranée du Rif") },
    ],
  },
];

/* =====================================================================
   /viajes/escapadas — one gallery per escapada (5)
===================================================================== */
export const ESCAPADAS_GALLERIES = [
  // 0 · Desierto
  {
    overline: T("Galería · Escapada al desierto", "Gallery · Desert escape", "Galerie · Escapade au désert"),
    title:    T("Sáhara en tres días.", "Sahara in three days.", "Sahara en trois jours."),
    body:     T(
      "Dunas del Erg Chebbi, bivouac bajo las estrellas, Khamlia y la magia del desierto más cercano a Europa.",
      "Erg Chebbi dunes, bivouac under the stars, Khamlia and the magic of Europe's closest desert.",
      "Dunes de l'Erg Chebbi, bivouac sous les étoiles, Khamlia et la magie du désert le plus proche de l'Europe.",
    ),
    accent: "#C16542",
    images: [
      { src: U("photo-1542401886-65d6c61db217"), caption: T("Erg Chebbi · al amanecer", "Erg Chebbi · at dawn", "Erg Chebbi · à l'aube") },
      reviewedMosaicPhoto(
        "slots/landmark.bivouac-luxe.gallery.1/4c2b86582abc4568884a565f4ef24842.webp",
        T("Escapada al desierto", "Desert escape", "Escapade dans le désert"),
        T("Campamento en el desierto al atardecer", "Desert camp at sunset", "Campement dans le désert au coucher du soleil"),
        T(
          "Tiendas del campamento y alfombras bajo la luz del atardecer",
          "Camp tents and rugs in the evening light",
          "Tentes du campement et tapis dans la lumière du soir",
        ),
      ),
      { src: U("photo-1542401886-65d6c61db217"), caption: T("Caravana de dromedarios", "Camel caravan", "Caravane de dromadaires") },
      { src: U("photo-1570133435536-7ececf000ef6"), caption: T("Khamlia · ritmos gnaoua", "Khamlia · Gnawa rhythms", "Khamlia · rythmes gnaoua") },
      { src: MOROCCO_PHOTOS.tea, caption: MINT_TEA },
      { src: U("photo-1570133435536-7ececf000ef6"), caption: T("Atardecer sahariano", "Saharan sunset", "Crépuscule saharien") },
    ],
  },
  // 1 · Atlas
  {
    overline: T("Galería · Escapada al Atlas", "Gallery · Atlas escape", "Galerie · Escapade en Atlas"),
    title:    T("Cumbres y valles del Alto Atlas.", "High Atlas summits and valleys.", "Sommets et vallées du Haut Atlas."),
    body:     T(
      "Imlil, Tizi n'Tichka, gargantas y pueblos bereberes donde el tiempo parece detenerse.",
      "Imlil, Tizi n'Tichka, gorges and Berber villages where time seems to stand still.",
      "Imlil, Tizi n'Tichka, gorges et villages berbères où le temps semble suspendu.",
    ),
    accent: "#5A6B4F",
    images: [
      withReviewedCopy({
        ...IMLIL_MOSAIC_PHOTO,
        supersedes: [
          MEDIA("library/pexels_7346526_219f2708.webp"),
          MEDIA("library/migrated_eaf61f9bedff4737be616a9619f2b74b.webp"),
        ],
        caption: T("El valle de Imlil, en el Alto Atlas", "The Imlil Valley in the High Atlas", "La vallée d’Imlil dans le Haut Atlas"),
        alt: T(
          "Casas en una ladera del valle de Imlil, sobre terrazas de cultivo y rodeadas de montañas",
          "Houses on a slope in the Imlil Valley, above terraced fields and surrounded by mountains",
          "Maisons à flanc de montagne dans la vallée d’Imlil, au-dessus des cultures en terrasses",
        ),
      }, T("Paisajes del Alto Atlas", "High Atlas landscapes", "Paysages du Haut Atlas")),
      { src: U("photo-1597212618440-806262de4f6b"), caption: T("Gargantas del Todra", "Todra Gorges", "Gorges du Todra") },
      {
        src: MEDIA("library/pexels_9038209_46ff67ac.webp"),
        supersedes: [OLD_MOSAIC_2],
        caption: T("Retrato con tocado tradicional", "Portrait with a traditional headdress", "Portrait avec une coiffe traditionnelle"),
        alt: T("Mujer con un tocado adornado de colores", "Woman wearing a colourful decorated headdress", "Femme portant une coiffe aux ornements colorés"),
      },
      withReviewedCopy({
        ...ESCAPADAS_MOSAIC_PHOTOS.asniMarket,
        supersedes: [MEDIA("library/pexels_30227666_c3b1631a.webp"), OLD_ESCAPADAS_MOSAIC],
      }, T("Vida local en el Alto Atlas", "Local life in the High Atlas", "La vie locale dans le Haut Atlas")),
      {
        src: MEDIA("library/pexels_37700545_c213fe92.webp"),
        supersedes: [MEDIA("library/migrated_81c17041174f4e468c4d77acd45a2126.webp")],
        caption: T("Carretera de montaña en el Atlas", "Mountain road in the Atlas", "Route de montagne dans l’Atlas"),
        alt: T("Carretera asfaltada entre laderas rocosas del Atlas", "Paved road between rocky slopes in the Atlas Mountains", "Route goudronnée entre les versants rocheux de l’Atlas"),
      },
      {
        src: MEDIA("library/pexels_34938525_5fbc4397.webp"),
        caption: T("Escapada al Alto Atlas", "High Atlas escape", "Escapade dans le Haut Atlas"),
        alt: T("", "", ""),
        reviewedCopy: {
          editorSource: MEDIA("library/pexels_34938525_5fbc4397.webp"),
          caption: T("Pan sobre una plancha", "Flatbread on a griddle", "Pain plat sur une plaque de cuisson"),
          alt: T(
            "Tres panes planos redondos sobre una plancha metálica",
            "Three round flatbreads on a metal griddle",
            "Trois pains plats ronds sur une plaque de cuisson métallique",
          ),
        },
      },
    ],
  },
  // 2 · Fez
  {
    overline: T("Galería · Escapada a Fez", "Gallery · Fez escape", "Galerie · Escapade à Fès"),
    title:    T("Fez el-Bali, el laberinto vivo.", "Fez el-Bali, the living labyrinth.", "Fès el-Bali, le labyrinthe vivant."),
    body:     T(
      "Medina UNESCO, tenerías Chouara, Al-Qarawiyyin y los gremios artesanales más antiguos del Magreb.",
      "UNESCO medina, Chouara tanneries, Al-Qarawiyyin and the oldest artisan guilds in the Maghreb.",
      "Médina UNESCO, tanneries Chouara, Al-Qarawiyyin et les plus anciennes corporations d'artisans du Maghreb.",
    ),
    accent: "#A07042",
    images: [
      { src: U("photo-1597212618440-806262de4f6b"), caption: T("Tenerías Chouara", "Chouara tanneries", "Tanneries Chouara") },
      { src: U("photo-1597212618440-806262de4f6b"), caption: T("Madraza Bou Inania", "Bou Inania Madrasa", "Médersa Bou Inania") },
      { src: U("photo-1570133435536-7ececf000ef6"), caption: T("Callejuelas de Fez el-Bali", "Fez el-Bali alleys", "Ruelles de Fès el-Bali") },
      { src: U("photo-1547234935-80c7145ec969"),    caption: T("Artesanos del latón", "Brass artisans", "Artisans du laiton") },
      {
        src: MEDIA("library/pexels_38112569_e638d0f0.webp"),
        supersedes: [OLD_MOSAIC_2],
        caption: T("Callejuela de la medina de Fez", "Alley in the Fez medina", "Ruelle de la médina de Fès"),
        alt: T("Pasaje estrecho con puestos en la medina de Fez", "Narrow passage with stalls in the Fez medina", "Passage étroit avec des étals dans la médina de Fès"),
      },
      { src: U("photo-1539020140153-e479b8c22e70"), caption: T("Patio de un riad", "Riad courtyard", "Patio d'un riad") },
    ],
  },
  // 3 · Marrakech
  {
    overline: T("Galería · Escapada a Marrakech", "Gallery · Marrakech escape", "Galerie · Escapade à Marrakech"),
    title:    T("La ciudad roja sin prisas.", "The red city, unhurried.", "La ville rouge, sans hâte."),
    body:     T(
      "Jemaa el-Fna al atardecer, palacio Bahía, jardines Majorelle y los zocos más vibrantes del país.",
      "Jemaa el-Fna at sunset, Bahia Palace, Majorelle Gardens and the country's most vibrant souks.",
      "Jemaa el-Fna au coucher du soleil, palais Bahia, jardins Majorelle et les souks les plus vibrants du pays.",
    ),
    accent: "#D97742",
    images: [
      withReviewedCopy({
        src: MEDIA("library/pexels_17649841_3e1004fa.webp"),
        supersedes: [OLD_ESCAPADAS_MOSAIC],
        caption: T("Los tejados de Marrakech y la Kutubía", "Marrakech rooftops and the Koutoubia", "Les toits de Marrakech et la Koutoubia"),
        alt: T(
          "Minarete de la Kutubía al fondo, sobre los tejados ocres de la medina",
          "Koutoubia minaret rising above the ochre rooftops of the medina",
          "Minaret de la Koutoubia au loin, au-dessus des toits ocre de la médina",
        ),
      }, T("Marrakech", "Marrakech", "Marrakech")),
      { src: U("photo-1597212618440-806262de4f6b"), caption: T("Especias del zoco", "Souk spices", "Épices du souk") },
      {
        src: MEDIA("library/pexels_15360707_382e0dfb.webp"),
        supersedes: [OLD_MOSAIC_1],
        caption: T("Pabellón de la Menara", "Menara Pavilion", "Pavillon de la Ménara"),
        alt: T("Pabellón de la Menara junto al estanque de Marrakech", "Menara Pavilion beside its reflecting basin in Marrakech", "Pavillon de la Ménara au bord du bassin à Marrakech"),
      },
      { src: U("photo-1539020140153-e479b8c22e70"), caption: T("Jardines Majorelle", "Majorelle Gardens", "Jardins Majorelle") },
      { src: U("photo-1539020140153-e479b8c22e70"), caption: T("Koutoubia al atardecer", "Koutoubia at sunset", "Koutoubia au coucher du soleil") },
      withReviewedCopy({
        ...ESCAPADAS_MOSAIC_PHOTOS.benYoussef,
        supersedes: [MEDIA("library/pexels_30818253_3822f87e.webp"), OLD_ESCAPADAS_MOSAIC],
      }, T("Arquitectura de Marrakech", "Architecture of Marrakech", "Architecture de Marrakech")),
    ],
  },
  // 4 · Tánger
  {
    overline: T("Galería · Escapada a Tánger", "Gallery · Tangier escape", "Galerie · Escapade à Tanger"),
    title:    T("Donde el Atlántico besa el Mediterráneo.", "Where the Atlantic meets the Mediterranean.", "Où l'Atlantique embrasse la Méditerranée."),
    body:     T(
      "Cabo Espartel, las Grutas de Hércules, Tetuán «la Paloma Blanca» y el azul vibrante de Chefchaouen.",
      "Cape Spartel, the Caves of Hercules, Tetouan «the White Dove» and the vibrant blue of Chefchaouen.",
      "Cap Spartel, Grottes d'Hercule, Tétouan « la Colombe Blanche » et le bleu vibrant de Chefchaouen.",
    ),
    accent: "#5A7F9C",
    images: [
      {
        src: NORTH_HUB_IMAGES.galleryRif[3],
        supersedes: [MEDIA("library/pexels_2404046_fd0b6c35.webp"), OLD_MOSAIC_1],
        caption: T("Faro de Cabo Espartel", "Cape Spartel lighthouse", "Phare du cap Spartel"),
        alt: T("Faro de Cabo Espartel sobre el litoral de Tánger", "Cape Spartel lighthouse overlooking the Tangier coast", "Phare du cap Spartel dominant le littoral de Tanger"),
      },
      { src: U("photo-1539020140153-e479b8c22e70"), caption: T("Chefchaouen · añil", "Chefchaouen · indigo", "Chefchaouen · indigo") },
      { src: U("photo-1547234935-80c7145ec969"),    caption: T("Tetuán · medina andalusí", "Tetouan · Andalusian medina", "Tétouan · médina andalouse") },
      {
        src: NORTH_HUB_IMAGES.galleryRif[4],
        supersedes: [OLD_MOSAIC_2],
        caption: T("Asilah · costa atlántica", "Asilah · Atlantic coast", "Asilah · côte atlantique"),
        alt: T("Murallas y casas blancas de Asilah junto al litoral rocoso", "Ramparts and white houses of Asilah beside the rocky shore", "Remparts et maisons blanches d’Asilah le long de la côte rocheuse"),
      },
      { src: U("photo-1570133435536-7ececf000ef6"), caption: T("Grutas de Hércules", "Caves of Hercules", "Grottes d'Hercule") },
      { src: MOROCCO_PHOTOS.tea, caption: MINT_TEA },
    ],
  },
];
