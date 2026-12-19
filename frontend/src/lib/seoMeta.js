/* ============================================================
   seoMeta.js — per-route SEO copy (title + meta description),
   trilingual (es/en/fr). Consumed by <SeoHead> in LocalizedRouter
   so every page sets its own <title>, <meta description>, canonical
   and hreflang. Build-time HTML uses the same metadata for crawlers.

   Keep titles ≲ 60 chars and descriptions ≲ 160 chars.
============================================================ */

const T = (es, en, fr) => ({ es, en, fr });
const BRAND = "Xaluca Tours";

// Brand default — used for any route without an explicit entry
// (e.g. individual trip programmes), keeping messaging consistent.
export const DEFAULT_SEO = {
  title: T(
    "Agencia de viajes a Marruecos · Xaluca Tours",
    "Morocco travel agency · Xaluca Tours",
    "Agence de voyages au Maroc · Xaluca Tours"
  ),
  description: T(
    "Viaja de otra manera. Más de 30 años creando viajes personalizados e inolvidables por Marruecos — del desierto del Sáhara a las ciudades imperiales.",
    "Travel differently. Over 30 years crafting personalised, unforgettable journeys across Morocco — from the Sahara desert to the imperial cities.",
    "Voyagez autrement. Plus de 30 ans de voyages personnalisés et inoubliables au Maroc — du Sahara aux villes impériales."
  ),
};

// title helper: append the brand unless it's the home page.
const withBrand = (label) => ({
  es: `${label.es} · ${BRAND}`,
  en: `${label.en} · ${BRAND}`,
  fr: `${label.fr} · ${BRAND}`,
});

const SEO = {
  home: DEFAULT_SEO,
  whenToTravel: {
    title: withBrand(T("Mejor época para viajar a Marruecos", "Best time to visit Morocco by month", "Quand partir au Maroc, mois par mois")),
    description: T("Elige cuándo viajar a Marruecos según el clima, el tipo de viaje y la región. Guía por estaciones y meses para diseñar tu ruta.", "Choose the best time for your Morocco trip by month, region and travel style. Explore the seasons, from the coast to the Sahara.", "Choisissez quand partir au Maroc selon les mois, les régions et votre style de voyage. Du littoral au Sahara, préparez votre circuit."),
  },
  tourShort: {
    title: withBrand(T("Escapadas a Marruecos de 3 a 5 días", "Short Morocco breaks: 3 to 5 days", "Escapades au Maroc de 3 à 5 jours")),
    description: T("Descubre itinerarios cortos por Marrakech, Fez, Tánger, el Atlas o el desierto. Diseña tu escapada a medida según tus días.", "Explore short itineraries in Marrakech, Fez, Tangier, the Atlas or the desert. Tailor your break to the time you have.", "Découvrez Marrakech, Fès, Tanger, l’Atlas ou le désert en quelques jours. Composez une escapade sur mesure selon vos disponibilités."),
  },
  tourEscapadaTanger: {
    title: withBrand(T("Escapadas a Tánger: viajes personalizados", "Tailor-made breaks in Tangier", "Escapades sur mesure à Tanger")),
    description: T("Descubre Tánger, su medina y el norte de Marruecos a tu ritmo. Consulta programas y diseña una escapada personalizada con Xaluca Tours.", "Explore Tangier, its medina and northern Morocco at your own pace. Browse itineraries and plan a personalised short break.", "Découvrez Tanger, sa médina et le nord du Maroc à votre rythme. Consultez nos programmes et préparez une escapade personnalisée."),
  },
  tourEscapadaMarrakech: {
    title: withBrand(T("Escapadas a Marrakech a tu ritmo", "Tailor-made Marrakech city breaks", "Escapades à Marrakech à votre rythme")),
    description: T("Explora Marrakech, la medina y sus alrededores con un itinerario personalizado. Consulta las escapadas y planifica tu viaje con Xaluca.", "Explore Marrakech, its medina and surroundings on a personalised itinerary. Browse short breaks and plan your trip with Xaluca.", "Explorez Marrakech, sa médina et ses environs avec un itinéraire personnalisé. Découvrez nos escapades et préparez votre voyage."),
  },
  tourEnduroAventura45: {
    title: withBrand(T("Viaje de enduro por Marruecos en 5 días", "5-day Morocco enduro trip", "Voyage enduro au Maroc en 5 jours")),
    description: T("Itinerario de 5 días y 4 noches de enduro por el sur de Marruecos. Consulta la ruta, las etapas y las opciones de planificación.", "A five-day, four-night enduro itinerary in southern Morocco. Explore the route, stages and planning options with Xaluca Tours.", "Circuit enduro de cinq jours et quatre nuits dans le sud du Maroc. Découvrez les étapes et préparez votre aventure."),
  },
  tourAtlasDesierto45: {
    title: withBrand(T("Atlas y desierto de Erg Chebbi en 5 días", "Atlas and Erg Chebbi desert in 5 days", "Atlas et désert d’Erg Chebbi en 5 jours")),
    description: T("Viaje de 5 días y 4 noches del Alto Atlas a las dunas del Erg Chebbi. Descubre el itinerario y personaliza el viaje por Marruecos.", "A five-day, four-night journey from the High Atlas to the Erg Chebbi dunes. Explore the route and tailor your Morocco trip.", "Circuit de cinq jours et quatre nuits du Haut Atlas aux dunes d’Erg Chebbi. Découvrez les étapes et personnalisez votre voyage."),
  },
  tourEscapadaRakAgafay34: {
    title: withBrand(T("Marrakech y Agafay en 4 días", "Marrakech and Agafay in 4 days", "Marrakech et Agafay en 4 jours")),
    description: T("Escapada de 4 días y 3 noches por Marrakech y el paisaje desértico de Agafay. Consulta el programa y diseña tu viaje a medida.", "A four-day, three-night break exploring Marrakech and the Agafay desert landscape. Browse the itinerary and plan your trip.", "Escapade de quatre jours et trois nuits à Marrakech et dans le désert d’Agafay. Découvrez le programme et personnalisez votre voyage."),
  },
  tourDesiertoAtlas56: {
    title: withBrand(T(
      "Erg Chebbi y el Alto Atlas · 5 noches",
      "Erg Chebbi and the High Atlas · 5 nights",
      "Erg Chebbi et le Haut Atlas · 5 nuits"
    )),
    description: T(
      "Ruta de seis días de Erfoud a Ouarzazate por las dunas del Erg Chebbi, las gargantas del Todra y el Alto Atlas.",
      "A six-day journey from Erfoud to Ouarzazate via the Erg Chebbi dunes, the Todra Gorge and the High Atlas.",
      "Un circuit de six jours d’Erfoud à Ouarzazate, par les dunes de l’Erg Chebbi, les gorges du Todra et le Haut Atlas."
    ),
  },
  privacy: {
    title: withBrand(T("Información de privacidad", "Privacy information", "Informations de confidentialité")),
    description: T(
      "Consulta cómo Xaluca Tours utiliza los datos de los formularios para atender tus solicitudes y cómo puedes contactar con el equipo sobre privacidad.",
      "Learn how Xaluca Tours uses form submissions to handle your requests and how to contact the team about privacy.",
      "Découvrez comment Xaluca Tours utilise les données des formulaires pour traiter vos demandes et comment contacter notre équipe."
    ),
  },
  contact: {
    title: withBrand(T("Contacto y asesoramiento de viajes", "Contact our Morocco travel team", "Contactez notre équipe voyages")),
    description: T("Habla con el equipo de Xaluca Tours para resolver dudas, planificar tu viaje por Marruecos o reservar una cita en Sabadell.", "Contact Xaluca Tours to ask questions, plan a Morocco trip or book an appointment with our team in Sabadell.", "Contactez Xaluca Tours pour poser vos questions, préparer un voyage au Maroc ou prendre rendez-vous avec notre équipe à Sabadell."),
  },
  blog: {
    title: withBrand(T("Blog de viajes por Marruecos", "Morocco travel blog", "Blog de voyage au Maroc")),
    description: T("Historias, rutas y consejos sobre el desierto, las kasbahs y la cultura de Marruecos contados por el equipo de Xaluca Tours.", "Stories, routes and advice on Morocco's desert, kasbahs and culture from the Xaluca Tours team.", "Récits, itinéraires et conseils sur le désert, les kasbahs et la culture du Maroc par l'équipe Xaluca Tours."),
  },
  about: {
    title: withBrand(T("Conoce al equipo", "Meet our team", "Découvrez notre équipe")),
    description: T("Conoce a las personas de Xaluca Tours que diseñan viajes a medida por Marruecos y acompañan cada experiencia.", "Meet the Xaluca Tours team who design tailor-made journeys across Morocco and support every experience.", "Rencontrez l'équipe Xaluca Tours qui conçoit des voyages sur mesure au Maroc et accompagne chaque expérience."),
  },
  galeria: {
    title: withBrand(T("Galería de Marruecos", "Morocco photo gallery", "Galerie photo du Maroc")),
    description: T("Explora fotografías del desierto, el Atlas, las ciudades y los alojamientos que forman parte de los viajes Xaluca Tours.", "Explore photos of the desert, Atlas, cities and accommodation featured in Xaluca Tours journeys.", "Découvrez les photos du désert, de l'Atlas, des villes et des hébergements des voyages Xaluca Tours."),
  },
  tourBespoke: {
    title: withBrand(T("Viajes a medida a Marruecos, a tu ritmo", "Tailor-made Morocco trips at your pace", "Voyages au Maroc sur mesure, à votre rythme")),
    description: T("Diseña un itinerario personalizado por Marruecos con el equipo de Xaluca Tours, adaptado a tus fechas, intereses y ritmo.", "Design a personalised Morocco itinerary with Xaluca Tours, tailored to your dates, interests and pace.", "Concevez un itinéraire au Maroc avec Xaluca Tours, adapté à vos dates, vos envies et votre rythme."),
  },
  planTrip: {
    title: withBrand(T("Planifica tu viaje a Marruecos", "Plan your Morocco trip", "Planifiez votre voyage au Maroc")),
    description: T("Cuéntanos cómo imaginas tu viaje a Marruecos y recibe una propuesta personalizada del equipo Xaluca Tours.", "Tell us how you imagine your Morocco trip and receive a personalised proposal from Xaluca Tours.", "Racontez-nous votre projet de voyage au Maroc et recevez une proposition personnalisée de Xaluca Tours."),
  },
  tourFinDeAno2025: {
    title: withBrand(T("Fin de Año 2026 en el desierto", "New Year's Eve 2026 in the desert", "Réveillon 2026 dans le désert")),
    description: T(
      "Descubre el viaje de Fin de Año 2026 en el desierto de Marruecos con Xaluca Tours: itinerario, experiencias, alojamientos y toda la información para preparar tu viaje.",
      "Discover Xaluca Tours' New Year's Eve 2026 trip in the Moroccan desert: itinerary, experiences, accommodation and everything you need to plan your journey.",
      "Découvrez le voyage du réveillon 2026 dans le désert marocain avec Xaluca Tours : itinéraire, expériences, hébergements et informations pour préparer votre séjour."
    ),
  },
  navigationMap: {
    title: withBrand(T("Mapa de navegación", "Navigation map", "Plan du site")),
    description: T(
      "Todas las páginas de Xaluca Tours en un solo lugar: viajes, rutas, programas, información práctica y artículos, organizados por categorías e idiomas.",
      "Every Xaluca Tours page in one place: journeys, routes, programmes, practical information and articles, organised by category and language.",
      "Toutes les pages Xaluca Tours au même endroit : voyages, circuits, programmes, informations pratiques et articles, classés par catégorie et langue."
    ),
  },

  planner: {
    title: withBrand(T("Planificador inteligente de viajes", "Smart Morocco trip planner", "Planificateur de voyage intelligent")),
    description: T(
      "Diseña tu viaje por Marruecos en minutos: indica días, llegada, salida e intereses y nuestro planificador te recomienda la mejor ruta entre los circuitos reales de Xaluca Tours.",
      "Design your Morocco trip in minutes: set your days, arrival, departure and interests and our planner recommends the best route among Xaluca Tours' real circuits.",
      "Concevez votre voyage au Maroc en quelques minutes : indiquez vos jours, arrivée, départ et envies, notre planificateur recommande le meilleur itinéraire parmi les circuits réels de Xaluca Tours."
    ),
  },

  appointment: {
    title: withBrand(T("Cita previa · Diseña tu viaje", "Book an appointment · Plan your trip", "Prendre rendez-vous · Planifiez votre voyage")),
    description: T(
      "Reserva una cita gratuita con nuestros especialistas y diseña tu viaje a medida por Marruecos, planificado a tu ritmo, intereses y estilo.",
      "Book a free appointment with our specialists and design your tailor-made Morocco trip, planned around your pace, interests and style.",
      "Réservez un rendez-vous gratuit avec nos spécialistes et concevez votre voyage sur mesure au Maroc, à votre rythme et selon vos envies."
    ),
  },

  fastTrack: {
    title: withBrand(T("Fast Track · Planificación prioritaria", "Fast Track · Priority trip planning", "Fast Track · Planification prioritaire")),
    description: T(
      "Activa Fast Track por 150 € y accede a una planificación prioritaria y personalizada. Importe no reembolsable, deducible íntegramente si reservas el viaje.",
      "Activate Fast Track for €150 and get priority, personalised trip planning. The fee is non-refundable and fully deducted if you book.",
      "Activez Fast Track pour 150 € et bénéficiez d'une planification prioritaire et personnalisée. Montant non remboursable, déduit si vous réservez."
    ),
  },

  feedback: {
    title: withBrand(T("Comparte tu experiencia", "Share your experience", "Partagez votre expérience")),
    description: T(
      "Comparte tu experiencia con Xaluca Tours por escrito o mediante una grabación de voz. Tu opinión nos ayuda a mejorar cada viaje.",
      "Share your Xaluca Tours experience in writing or with a voice recording. Your feedback helps us improve every journey.",
      "Partagez votre expérience Xaluca Tours par écrit ou par message vocal. Votre avis nous aide à améliorer chaque voyage."
    ),
  },

  southTimeline: {
    title: withBrand(T("Mejor época para viajar al sur de Marruecos", "Best time to visit southern Morocco", "Meilleure saison pour le sud du Maroc")),
    description: T(
      "Guía mes a mes del clima, las temperaturas y las mejores experiencias para viajar al sur de Marruecos, el Atlas y el desierto.",
      "A month-by-month guide to climate, temperatures and the best experiences in southern Morocco, the Atlas and the desert.",
      "Guide mois par mois du climat, des températures et des meilleures expériences dans le sud du Maroc, l’Atlas et le désert."
    ),
  },

  toursLanding: {
    title: withBrand(T("Viajes y circuitos por Marruecos", "Morocco tours & itineraries", "Voyages et circuits au Maroc")),
    description: T(
      "Explora todos nuestros viajes por Marruecos: desierto del Sáhara, Atlas, ciudades imperiales, costa atlántica y rutas a medida.",
      "Explore all our Morocco tours: the Sahara desert, the Atlas, imperial cities, the Atlantic coast and fully tailor-made routes.",
      "Découvrez tous nos voyages au Maroc : désert du Sahara, Atlas, villes impériales, côte atlantique et circuits sur mesure."
    ),
  },

  catalog: {
    title: withBrand(T("Catálogo de viajes", "Trip catalogue", "Catalogue de voyages")),
    description: T(
      "Catálogo completo de viajes por Marruecos con itinerarios día a día, mapas interactivos y precios. Encuentra tu ruta ideal con Xaluca Tours.",
      "Full Morocco trip catalogue with day-by-day itineraries, interactive maps and pricing. Find your ideal route with Xaluca Tours.",
      "Catalogue complet de voyages au Maroc : itinéraires jour par jour, cartes interactives et tarifs. Trouvez votre circuit idéal."
    ),
  },

  archive: {
    title: withBrand(T("Archivo completo de viajes", "Complete trip archive", "Archives complètes des voyages")),
    description: T(
      "Consulta todos los viajes de Xaluca Tours en una tabla con duración, precios por temporada y acceso directo a cada itinerario.",
      "Browse every Xaluca Tours journey in one table with duration, seasonal pricing and direct access to each itinerary.",
      "Consultez tous les voyages Xaluca Tours dans un tableau avec durée, tarifs saisonniers et accès direct à chaque itinéraire."
    ),
  },

  practicalInfo: {
    title: withBrand(T("Informaciones prácticas para tu viaje", "Practical information for your trip", "Informations pratiques pour votre voyage")),
    description: T(
      "Encuentra las notas de viaje de cada itinerario de Xaluca Tours. Consulta qué llevar y cómo preparar tu maleta para viajar por Marruecos.",
      "Find the travel notes for each Xaluca Tours itinerary. Discover what to bring and how to pack for your journey through Morocco.",
      "Retrouvez les notes de chaque itinéraire Xaluca Tours. Consultez quoi emporter et comment préparer votre valise pour voyager au Maroc."
    ),
  },

  climate: {
    title: withBrand(T("Clima en Marruecos: temperaturas mes a mes", "Morocco weather: monthly temperatures", "Climat du Maroc : températures par mois")),
    description: T(
      "Consulta el tiempo actual en Marrakech, el Atlas y el sur de Marruecos. Compara temperaturas mensuales y descubre los mejores meses para cada región.",
      "Check the current weather in Marrakech, the Atlas and southern Morocco. Compare monthly temperatures and find the best months for each region.",
      "Consultez la météo actuelle à Marrakech, dans l'Atlas et le sud du Maroc. Comparez les températures mensuelles et les meilleures périodes par région."
    ),
  },

  newsletter: {
    title: withBrand(T("Newsletter de viajes a Marruecos", "Morocco travel newsletter", "Newsletter voyage au Maroc")),
    description: T(
      "Inspírate con nuevos viajes, rutas, experiencias y consejos seleccionados por los especialistas en Marruecos de Xaluca Tours.",
      "Find inspiration in new journeys, routes, experiences and advice selected by Xaluca Tours' Morocco specialists.",
      "Inspirez-vous de nouveaux voyages, itinéraires, expériences et conseils sélectionnés par les spécialistes du Maroc de Xaluca Tours."
    ),
  },

  precios: {
    title: withBrand(T("Precios y tarifas", "Pricing", "Tarifs")),
    description: T(
      "Consulta los precios de nuestros viajes a medida por Marruecos. Tarifas transparentes por temporada y nivel de alojamiento.",
      "See the pricing for our tailor-made Morocco trips. Transparent rates by season and accommodation level.",
      "Consultez les tarifs de nos voyages sur mesure au Maroc. Prix transparents par saison et niveau d'hébergement."
    ),
  },

  opiniones: {
    title: withBrand(T("Opiniones de viajeros", "Traveller reviews", "Avis des voyageurs")),
    description: T(
      "Lee las opiniones reales de viajeros que han vivido Marruecos con Xaluca Tours. Experiencias auténticas, personalizadas e inolvidables.",
      "Read genuine reviews from travellers who experienced Morocco with Xaluca Tours. Authentic, personalised, unforgettable journeys.",
      "Lisez les avis authentiques de voyageurs ayant vécu le Maroc avec Xaluca Tours. Des expériences personnalisées et inoubliables."
    ),
  },

  vuelos: {
    title: withBrand(T("Vuelos a Marruecos", "Flights to Morocco", "Vols vers le Maroc")),
    description: T(
      "Directorio de vuelos y conexiones a Marruecos para preparar tu viaje. Encuentra las mejores rutas hacia tu destino con Xaluca Tours.",
      "Directory of flights and connections to Morocco to plan your trip. Find the best routes to your destination with Xaluca Tours.",
      "Répertoire des vols et correspondances vers le Maroc pour préparer votre voyage. Trouvez les meilleures liaisons avec Xaluca Tours."
    ),
  },

  tourUpcoming: {
    title: withBrand(T("Próximas salidas", "Upcoming departures", "Prochains départs")),
    description: T(
      "Descubre nuestras próximas salidas a Marruecos con fechas confirmadas. Plazas limitadas para vivir el desierto y las ciudades imperiales.",
      "Discover our upcoming Morocco departures with confirmed dates. Limited places to experience the desert and the imperial cities.",
      "Découvrez nos prochains départs au Maroc à dates confirmées. Places limitées pour vivre le désert et les villes impériales."
    ),
  },

  tourSouth: {
    title: withBrand(T("Sur de Marruecos y el desierto", "Southern Morocco & the desert", "Sud du Maroc et le désert")),
    description: T(
      "Viajes por el sur de Marruecos: el Alto Atlas, las gargantas del Dadès y el Todra y las dunas del Sáhara en Erg Chebbi.",
      "Tours of southern Morocco: the High Atlas, the Dadès and Todra gorges and the Sahara dunes of Erg Chebbi.",
      "Voyages dans le sud du Maroc : le Haut Atlas, les gorges du Dadès et du Todra et les dunes du Sahara à Erg Chebbi."
    ),
  },

  tourFull: {
    title: withBrand(T("Marruecos al completo", "The complete Morocco", "Le Maroc au complet")),
    description: T(
      "Grandes rutas que recorren Marruecos de norte a sur: ciudades imperiales, montañas del Atlas y el desierto del Sáhara en un solo viaje.",
      "Grand routes crossing Morocco north to south: imperial cities, the Atlas mountains and the Sahara desert in a single journey.",
      "Grands circuits traversant le Maroc du nord au sud : villes impériales, montagnes de l'Atlas et désert du Sahara en un seul voyage."
    ),
  },
};

const prettySegment = (segment) => segment
  .replace(/_/g, " ")
  .replace(/\b(?:ozz|ouarzazate)\b/gi, "Ouarzazate")
  .replace(/\b(?:rak|marrakech)\b/gi, "Marrakech")
  .replace(/\b(?:fez|fes)\b/gi, "Fez")
  .replace(/\bsidiali\b/gi, "Sidi Ali")
  .replace(/\bergchebbi\b/gi, "Erg Chebbi")
  .replace(/\bgransur\b/gi, "Gran Sur")
  .replace(/\b([a-záéíóúàèùç])/g, (letter) => letter.toUpperCase());

const fallbackMeta = (routePath, lang) => {
  const parts = (routePath || "").split("/").filter(Boolean);
  const last = parts.at(-1) || "";
  const programme = last.match(/^(?:programa|program|programme)[_-](\d+)n[_-](\d+)[dDjJ]$/);
  const topic = prettySegment(programme ? parts.at(-2) || "Viaje" : last);
  const label = programme
    ? `${topic} · ${programme[1]} ${lang === "en" ? "nights" : lang === "fr" ? "nuits" : "noches"} / ${programme[2]} ${lang === "en" ? "days" : lang === "fr" ? "jours" : "días"}`
    : topic;
  const title = programme
    ? `${topic} · ${programme[2]} ${lang === "en" ? "days" : lang === "fr" ? "jours" : "días"} · ${BRAND}`
    : `${label} · ${BRAND}`;
  if (programme) {
    const nights = programme[1], days = programme[2];
    const description = lang === "en"
      ? `${days}-day, ${nights}-night Morocco itinerary: ${topic}. Explore the daily route and tailor your journey with Xaluca Tours.`
      : lang === "fr"
      ? `Circuit de ${days} jours et ${nights} nuits au Maroc : ${topic}. Découvrez les étapes et personnalisez votre voyage avec Xaluca Tours.`
      : `Itinerario de ${days} días y ${nights} noches por Marruecos: ${topic}. Consulta las etapas y personaliza tu viaje con Xaluca Tours.`;
    return { title, description };
  }
  const description = lang === "en"
    ? `Explore ${label} with Xaluca Tours. See the itinerary and plan your Morocco trip.`
    : lang === "fr"
    ? `Découvrez ${label} avec Xaluca Tours. Consultez l'itinéraire et préparez votre voyage au Maroc.`
    : `Descubre ${label} con Xaluca Tours. Consulta el itinerario y prepara tu viaje por Marruecos.`;
  return { title, description };
};

export const getSeoMeta = (routeId, lang = "es", routePath) => {
  const entry = (routeId && SEO[routeId]) || (!routePath && DEFAULT_SEO);
  if (!entry) return fallbackMeta(routePath, lang);
  const pickLang = (o) => (o && (o[lang] || o.es)) || "";
  return {
    title: pickLang(entry.title),
    description: pickLang(entry.description),
  };
};

export default SEO;
