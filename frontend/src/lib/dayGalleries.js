// Editorial image galleries shown on each day of the program detail page.
// Each key is a `day.route_id`. Each gallery has up to 10 images with optional caption.
import { MOROCCO_PHOTOS } from "./moroccoPhotos";
import { IMG } from "./imageBank";
// kind: paisaje | hotel | gastronomia | cultura | ruta | actividad

const T = (es, en, fr) => ({ es, en, fr });

export const DAY_GALLERIES = {
  // Day 1 — Ouarzazate → Boumalne Dades
  "ad-ouarzazate-dades": [
    { src: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=2000&q=85",
      kind: "paisaje", caption: T("Cumbres del Alto Atlas al amanecer", "High Atlas summits at dawn", "Sommets du Haut Atlas à l'aube") },
    { src: "https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&w=1600&q=85",
      kind: "ruta", caption: T("Carretera serpenteante de las Gargantas del Dadès", "Winding road of the Dades Gorges", "Route sinueuse des Gorges du Dadès") },
    { src: "https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&w=1600&q=85",
      kind: "paisaje", caption: T("Valle del Dadès al atardecer", "Dades Valley at sunset", "Vallée du Dadès au coucher du soleil") },
    { src: "https://images.unsplash.com/photo-1559925523-10de9e23cf90?auto=format&fit=crop&w=1600&q=85",
      kind: "hotel", caption: T("Hotel Xaluca Dades 4★", "Hotel Xaluca Dades 4★", "Hôtel Xaluca Dadès 4★") },
    { src: "https://images.unsplash.com/photo-1519594445471-0e5f86b3fb09?auto=format&fit=crop&w=1600&q=85",
      kind: "cultura", caption: T("Campos de rosa damascena del Valle de las Rosas", "Damask rose fields in the Rose Valley", "Champs de rose de Damas dans la Vallée des Roses") },
    { src: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1600&q=85",
      kind: "paisaje", caption: T("Mercado semanal de Boumalne Dades", "Boumalne Dades weekly market", "Marché hebdomadaire de Boumalne Dadès") },
    { src: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1600&q=85",
      kind: "ruta", caption: T("Kasbah de Aït Ben Haddou · Patrimonio UNESCO", "Aït Ben Haddou Kasbah · UNESCO heritage", "Kasbah d'Aït Ben Haddou · patrimoine UNESCO") },
    { src: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=1600&q=85",
      kind: "cultura", caption: T("Estudios de cine de Ouarzazate", "Ouarzazate film studios", "Studios de cinéma de Ouarzazate") },
    { src: "https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&w=1600&q=85",
      kind: "paisaje", caption: T("«Dedos de mono» · formaciones rocosas del Dadès", "«Monkey Fingers» · Dades rock formations", "« Doigts de singe » · formations rocheuses du Dadès") },
    { src: "https://images.unsplash.com/photo-1542401886-65d6c61db217?auto=format&fit=crop&w=1600&q=85",
      kind: "gastronomia", caption: T("Tajín bereber humeante en ruta", "Steaming Berber tagine on the road", "Tajine berbère fumant en route") },
  ],

  // Day 2 — Boumalne Dades → Erfoud
  "ad-todra-erfoud": [
    { src: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=2000&q=85",
      kind: "ruta", caption: T("Pistas del Alto Atlas Central en 4x4", "Off-road tracks of the Central High Atlas", "Pistes 4x4 du Haut Atlas Central") },
    { src: "https://images.unsplash.com/photo-1542401886-65d6c61db217?auto=format&fit=crop&w=1600&q=85",
      kind: "cultura", caption: T("Pueblo bereber de Boutaghrar", "Berber village of Boutaghrar", "Village berbère de Boutaghrar") },
    { src: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=1600&q=85",
      kind: "paisaje", caption: T("Gargantas del Todra · paredes de 160 m", "Todra Gorges · 160 m vertical walls", "Gorges du Todra · falaises de 160 m") },
    { src: "https://images.unsplash.com/photo-1519594445471-0e5f86b3fb09?auto=format&fit=crop&w=1600&q=85",
      kind: "paisaje", caption: T("Palmeral de Tinerhir", "Tinerhir palm grove", "Palmeraie de Tinerhir") },
    { src: "https://images.unsplash.com/photo-1542401886-65d6c61db217?auto=format&fit=crop&w=1600&q=85",
      kind: "paisaje", caption: T("Erfoud · la puerta del desierto", "Erfoud · the gateway to the desert", "Erfoud · la porte du désert") },
    { src: "https://images.unsplash.com/photo-1559925523-10de9e23cf90?auto=format&fit=crop&w=1600&q=85",
      kind: "hotel", caption: T("Kasbah Hotel Xaluca · arquitectura única en Marruecos", "Kasbah Hotel Xaluca · unique architecture in Morocco", "Kasbah Hôtel Xaluca · architecture unique au Maroc") },
    { src: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=1600&q=85",
      kind: "actividad", caption: T("Senderismo entre las paredes del Todra", "Hiking between the Todra walls", "Randonnée entre les parois du Todra") },
    { src: "https://images.unsplash.com/photo-1519594445471-0e5f86b3fb09?auto=format&fit=crop&w=1600&q=85",
      kind: "cultura", caption: T("Cooperativa de alfombras bereberes", "Berber rug cooperative", "Coopérative de tapis berbères") },
    { src: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1600&q=85",
      kind: "paisaje", caption: T("Oasis y kasbahs del valle", "Oasis and kasbahs of the valley", "Oasis et kasbahs de la vallée") },
    { src: "https://images.unsplash.com/photo-1542401886-65d6c61db217?auto=format&fit=crop&w=1600&q=85",
      kind: "paisaje", caption: T("Atardecer dorado desde la terraza", "Golden sunset from the terrace", "Coucher de soleil doré depuis la terrasse") },
  ],

  // Day 3 — Erfoud → Erg Chebbi (Total Desert)
  "desert-bivouac": [
    { src: MOROCCO_PHOTOS.ergChebbi,
      kind: "paisaje", caption: T("Amanecer en las dunas del Erg Chebbi", "Sunrise over the Erg Chebbi dunes", "Lever du soleil sur les dunes de l’Erg Chebbi") },
    { src: IMG.camelCaravan,
      kind: "actividad", caption: T("Caravana de dromedarios entre las dunas", "Camel caravan among the dunes", "Caravane de dromadaires dans les dunes") },
    { src: "https://images.unsplash.com/photo-1542401886-65d6c61db217?auto=format&fit=crop&w=1600&q=85",
      kind: "ruta", caption: T("Pistas históricas del Rally Dakar", "Historic Dakar Rally tracks", "Pistes historiques du Rallye Dakar") },
    { src: "https://images.unsplash.com/photo-1570133435536-7ececf000ef6?auto=format&fit=crop&w=1600&q=85",
      kind: "cultura", caption: T("Fósiles devónicos de 360 millones de años", "360-million-year-old Devonian fossils", "Fossiles dévoniens de 360 millions d'années") },
    { src: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1600&q=85",
      kind: "gastronomia", caption: T("Picnic en un oasis auténtico", "Picnic in an authentic oasis", "Pique-nique dans une oasis authentique") },
    { src: "https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&w=1600&q=85",
      kind: "hotel", caption: T("Bivouac de Luxe · cena bajo las estrellas", "Bivouac de Luxe · dinner under the stars", "Bivouac de Luxe · dîner sous les étoiles") },
    { src: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1600&q=85",
      kind: "paisaje", caption: T("Cielo absolutamente estrellado del Sahara", "Absolute Saharan starry sky", "Ciel étoilé absolu du Sahara") },
    { src: MOROCCO_PHOTOS.merzougaQuad,
      kind: "actividad", caption: T("Quads en las dunas de Merzouga", "Quad bikes in the Merzouga dunes", "Quads dans les dunes de Merzouga") },
    { src: "https://images.unsplash.com/photo-1542401886-65d6c61db217?auto=format&fit=crop&w=1600&q=85",
      kind: "cultura", caption: T("Té de bienvenida en el campamento", "Welcome tea at the camp", "Thé de bienvenue au campement") },
    { src: "https://images.unsplash.com/photo-1570133435536-7ececf000ef6?auto=format&fit=crop&w=1600&q=85",
      kind: "paisaje", caption: T("Primeras luces sobre el mar de dunas", "First light over the sea of dunes", "Premières lueurs sur la mer de dunes") },
  ],

  // Day 4 — Sunrise + Khamlia + Rissani + Erfoud
  "khamlia-rissani": [
    { src: "https://images.unsplash.com/photo-1542401886-65d6c61db217?auto=format&fit=crop&w=2000&q=85",
      kind: "paisaje", caption: T("Amanecer sobre las dunas del Erg Chebbi", "Sunrise over the Erg Chebbi dunes", "Lever du soleil sur les dunes de l'Erg Chebbi") },
    { src: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=1600&q=85",
      kind: "cultura", caption: T("Música Gnawa en Khamlia · Patrimonio UNESCO", "Gnawa music in Khamlia · UNESCO heritage", "Musique Gnawa à Khamlia · patrimoine UNESCO") },
    { src: "https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&w=1600&q=85",
      kind: "paisaje", caption: T("Pueblo abandonado de Merdani", "Abandoned village of Merdani", "Village abandonné de Merdani") },
    { src: "https://images.unsplash.com/photo-1519594445471-0e5f86b3fb09?auto=format&fit=crop&w=1600&q=85",
      kind: "cultura", caption: T("Mercado de Rissani · «parking de burros»", "Rissani market · the «donkey parking»", "Marché de Rissani · le « parking d'ânes »") },
    { src: "https://images.unsplash.com/photo-1542401886-65d6c61db217?auto=format&fit=crop&w=1600&q=85",
      kind: "gastronomia", caption: T("Té a la menta tradicional", "Traditional mint tea", "Thé à la menthe traditionnel") },
    { src: "https://images.unsplash.com/photo-1559925523-10de9e23cf90?auto=format&fit=crop&w=1600&q=85",
      kind: "hotel", caption: T("Piscina climatizada de Kasbah Xaluca", "Heated pool at Kasbah Xaluca", "Piscine chauffée de la Kasbah Xaluca") },
    { src: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1600&q=85",
      kind: "cultura", caption: T("Ksar de Rissani · arquitectura de adobe", "Ksar of Rissani · adobe architecture", "Ksar de Rissani · architecture en adobe") },
    { src: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=1600&q=85",
      kind: "cultura", caption: T("Mausoleo de Moulay Ali Cherif", "Mausoleum of Moulay Ali Cherif", "Mausolée de Moulay Ali Chérif") },
    { src: "https://images.unsplash.com/photo-1542401886-65d6c61db217?auto=format&fit=crop&w=1600&q=85",
      kind: "gastronomia", caption: T("Madfouna · la «pizza bereber»", "Madfouna · the «Berber pizza»", "Madfouna · la « pizza berbère »") },
    { src: "https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&w=1600&q=85",
      kind: "actividad", caption: T("Ruta en 4x4 por el desierto negro", "4x4 route across the black desert", "Circuit 4x4 à travers le désert noir") },
  ],

  // Day 5 — Erfoud → Errachidia (return)
  "ad-ziz-return": [
    { src: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=2000&q=85",
      kind: "paisaje", caption: T("Mirador del Valle del Ziz", "Ziz Valley viewpoint", "Mirador de la Vallée du Ziz") },
    { src: "https://images.unsplash.com/photo-1519594445471-0e5f86b3fb09?auto=format&fit=crop&w=1600&q=85",
      kind: "paisaje", caption: T("Más de un millón de palmeras datileras del Tafilalet", "Over a million Tafilalet date palms", "Plus d'un million de palmiers dattiers du Tafilalet") },
    { src: "https://images.unsplash.com/photo-1570133435536-7ececf000ef6?auto=format&fit=crop&w=1600&q=85",
      kind: "cultura", caption: T("Khettaras · canales subterráneos medievales", "Khettaras · medieval underground channels", "Khettaras · canaux souterrains médiévaux") },
    { src: "https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&w=1600&q=85",
      kind: "ruta", caption: T("Carretera panorámica al aeropuerto de Errachidia", "Scenic road to Errachidia airport", "Route panoramique vers l'aéroport d'Errachidia") },
    { src: "https://images.unsplash.com/photo-1570133435536-7ececf000ef6?auto=format&fit=crop&w=1600&q=85",
      kind: "gastronomia", caption: T("Dátiles medjoul del oasis del Ziz", "Medjool dates from the Ziz oasis", "Dattes medjoul de l'oasis du Ziz") },
    { src: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1600&q=85",
      kind: "cultura", caption: T("Ksour fortificados a lo largo del Ziz", "Fortified ksour along the Ziz", "Ksour fortifiés le long du Ziz") },
    { src: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=1600&q=85",
      kind: "paisaje", caption: T("Garganta del Ziz · «túnel del Legionario»", "Ziz Gorge · the «Legionnaire's tunnel»", "Gorge du Ziz · le « tunnel du Légionnaire »") },
    { src: "https://images.unsplash.com/photo-1559925523-10de9e23cf90?auto=format&fit=crop&w=1600&q=85",
      kind: "hotel", caption: T("Café con vistas al oasis antes del vuelo", "Coffee with oasis views before the flight", "Café avec vue sur l'oasis avant le vol") },
    { src: "https://images.unsplash.com/photo-1542401886-65d6c61db217?auto=format&fit=crop&w=1600&q=85",
      kind: "paisaje", caption: T("Naranjos y olivos del Tafilalet", "Orange and olive groves of Tafilalet", "Orangers et oliviers du Tafilalet") },
  ],
};

// Generic fallback gallery shown on every itinerary day that has no curated
// gallery yet, so the "Galería del día" section appears on ALL trip pages.
// Each cell stays CMS-editable per day via its page-namespaced slot.
export const DEFAULT_DAY_GALLERY = [
  { src: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=2000&q=85",
    kind: "paisaje", caption: T("Paisajes de Marruecos en ruta", "Moroccan landscapes along the way", "Paysages du Maroc en chemin") },
  { src: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1600&q=85",
    kind: "cultura", caption: T("Medina histórica y vida local", "Historic medina and local life", "Médina historique et vie locale") },
  { src: "https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&w=1600&q=85",
    kind: "ruta", caption: T("Carreteras escénicas entre etapas", "Scenic roads between stages", "Routes panoramiques entre les étapes") },
  { src: "https://images.unsplash.com/photo-1542401886-65d6c61db217?auto=format&fit=crop&w=1600&q=85",
    kind: "paisaje", caption: T("Montañas y valles del Atlas", "Atlas mountains and valleys", "Montagnes et vallées de l'Atlas") },
  { src: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=1600&q=85",
    kind: "cultura", caption: T("Kasbahs de tierra y adobe", "Earth and adobe kasbahs", "Kasbahs de terre et d'adobe") },
  { src: MOROCCO_PHOTOS.ergChebbi,
    kind: "paisaje", caption: T("Amanecer en las dunas del Erg Chebbi", "Sunrise over the Erg Chebbi dunes", "Lever du soleil sur les dunes de l’Erg Chebbi") },
  { src: "https://images.unsplash.com/photo-1542401886-65d6c61db217?auto=format&fit=crop&w=1600&q=85",
    kind: "gastronomia", caption: T("Sabores de la cocina marroquí", "Flavours of Moroccan cuisine", "Saveurs de la cuisine marocaine") },
  { src: "https://images.unsplash.com/photo-1559925523-10de9e23cf90?auto=format&fit=crop&w=1600&q=85",
    kind: "hotel", caption: T("Alojamientos con encanto Xaluca", "Charming Xaluca stays", "Hébergements de charme Xaluca") },
  { src: "https://images.unsplash.com/photo-1519594445471-0e5f86b3fb09?auto=format&fit=crop&w=1600&q=85",
    kind: "cultura", caption: T("Zocos y artesanía tradicional", "Souks and traditional crafts", "Souks et artisanat traditionnel") },
  { src: "https://images.unsplash.com/photo-1570133435536-7ececf000ef6?auto=format&fit=crop&w=1600&q=85",
    kind: "paisaje", caption: T("Oasis y palmerales del sur", "Oases and palm groves of the south", "Oasis et palmeraies du sud") },
];

export const GALLERY_KIND_LABELS = {
  paisaje:     { es: "Paisaje",     en: "Landscape",     fr: "Paysage" },
  hotel:       { es: "Alojamiento", en: "Stay",          fr: "Hébergement" },
  gastronomia: { es: "Gastronomía", en: "Food",          fr: "Gastronomie" },
  cultura:     { es: "Cultura",     en: "Culture",       fr: "Culture" },
  ruta:        { es: "Ruta",        en: "Route",         fr: "Route" },
  actividad:   { es: "Actividad",   en: "Activity",      fr: "Activité" },
};
