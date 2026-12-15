import {
  Bike, CalendarDays, Castle, ClipboardList, Compass, House, Map, MapPin, Mountain,
  Route, Search, Sparkles, Tent, Waves,
} from "lucide-react";

const link = (id, icon, es, en, fr) => ({ id, icon, label: { es, en, fr } });
const routes = link("itineraries", Route, "Rutas", "Routes", "Circuits");

// Route IDs and section IDs do not change between ES, EN and FR.
export const LANDING_SHORTCUTS = {
  home: {
    navId: "home-section-nav",
    items: [
      link("inicio", House, "Inicio", "Home", "Accueil"),
      link("mapa-viajes", Map, "Mapa", "Map", "Carte"),
      link("buscador", Search, "Buscar", "Search", "Recherche"),
      link("viajes", Route, "Viajes", "Trips", "Voyages"),
      link("salidas", CalendarDays, "Salidas", "Departures", "Départs"),
    ],
  },
  toursLanding: {
    navId: "viajes-nav",
    items: [
      link("destacados", Sparkles, "Destacados", "Featured", "À la une"),
      link("regions", Map, "Regiones", "Regions", "Régions"),
      link("experiences", Compass, "Experiencias", "Experiences", "Expériences"),
      link("explorer", Search, "Buscar", "Search", "Recherche"),
      link("proximas", CalendarDays, "Salidas", "Departures", "Départs"),
    ],
  },
  tourSouth: {
    navId: "sur-nav",
    items: [
      routes,
      link("mil-kasbahs", Castle, "Kasbahs", "Kasbahs", "Kasbahs"),
      link("puerta-del-desierto", Tent, "Sáhara", "Sahara", "Sahara"),
      link("marrakech-atlas-sahara", Mountain, "Atlas", "Atlas", "Atlas"),
      link("marrakech-essaouira-intro", Waves, "Essaouira", "Essaouira", "Essaouira"),
    ],
  },
  tourFull: {
    navId: "marruecos-nav",
    items: [
      routes,
      link("gran-sur-fez-marrakech", Route, "Gran Sur", "Grand South", "Grand Sud"),
      link("gran-sur-medio-atlas", Mountain, "Medio Atlas", "Middle Atlas", "Moyen Atlas"),
      link("alto-atlas-desierto-fez", Tent, "Atlas y Sáhara", "Atlas & Sahara", "Atlas et Sahara"),
      link("tanger-marrakech", MapPin, "Tánger", "Tangier", "Tanger"),
    ],
  },
  tourNorth: {
    navId: "norte-nav",
    items: [
      routes,
      link("ciudades-imperiales", Castle, "Imperiales", "Imperial cities", "Cités impériales"),
      link("fez-tanger", Route, "Fez–Tánger", "Fez–Tangier", "Fès–Tanger"),
      link("cities", MapPin, "Ciudades", "Cities", "Villes"),
    ],
  },
  tourShort: {
    navId: "escapadas-nav",
    items: [
      link("desierto", Tent, "Desierto", "Desert", "Désert"),
      link("alto-atlas", Mountain, "Atlas", "Atlas", "Atlas"),
      link("fez", Castle, "Fez", "Fez", "Fès"),
      link("marrakech", MapPin, "Marrakech", "Marrakech", "Marrakech"),
      link("tanger", Waves, "Tánger", "Tangier", "Tanger"),
    ],
  },
  tourAdventure: {
    navId: "aventura-nav",
    items: [
      link("tu-aventura", Compass, "A medida", "Tailor-made", "Sur mesure"),
      link("merzouga", Tent, "Merzouga", "Merzouga", "Merzouga"),
      link("enduro-marruecos", Bike, "Enduro", "Enduro", "Enduro"),
      link("experiences", Mountain, "Actividades", "Activities", "Activités"),
    ],
  },
  tourBespoke: {
    navId: "bespoke-nav",
    items: [
      link("types", Compass, "Tipos de viaje", "Trip styles", "Types de voyage"),
      link("sports", Bike, "Deportes", "Sports", "Sports"),
      link("process", ClipboardList, "Cómo funciona", "How it works", "Comment ça marche"),
      link("experiencia", Sparkles, "Experiencia", "Experience", "Expérience"),
    ],
  },
};
