import React, { useEffect, useState } from "react";
import { CalendarDays, House, Luggage, Map, MessageCircle, Search } from "lucide-react";
import { pick, useLanguage } from "@/contexts/LanguageContext";
import "./HomeBottomNav.css";

const LABEL = { es: "Accesos rápidos de inicio", en: "Home shortcuts", fr: "Raccourcis de l’accueil" };
const SECTIONS = [
  { id: "inicio", icon: House, label: { es: "Inicio", en: "Home", fr: "Accueil" } },
  { id: "mapa-viajes", icon: Map, label: { es: "Mapa", en: "Map", fr: "Carte" } },
  { id: "buscador", icon: Search, label: { es: "Buscar", en: "Search", fr: "Recherche" } },
  { id: "viajes", icon: Luggage, label: { es: "Viajes", en: "Trips", fr: "Voyages" } },
  { id: "salidas", icon: CalendarDays, label: { es: "Salidas", en: "Departures", fr: "Départs" } },
  { id: "contacto", icon: MessageCircle, label: { es: "Contacto", en: "Contact", fr: "Contact" } },
];

export default function HomeBottomNav() {
  const { lang } = useLanguage();
  const [active, setActive] = useState(SECTIONS[0].id);

  useEffect(() => {
    let frame = null;
    const header = document.querySelector('[data-testid="site-header"]');
    const home = document.getElementById("inicio");
    const targets = SECTIONS.slice(1).map(({ id }) => document.getElementById(id)).filter(Boolean);
    const update = () => {
      frame = null;
      // Start tracking just below the shared 172px anchor clearance, so a
      // native anchor jump highlights its target even when the header reappears.
      const line = Math.max(182, (header?.offsetHeight || 0) + 32);
      const section = targets.reduce((current, target) =>
        target.getBoundingClientRect().top <= line ? target.id : current,
      SECTIONS[0].id);
      setActive(section);
    };
    const schedule = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(schedule) : null;
    if (home) observer?.observe(home);
    if (header) observer?.observe(header);
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, []);

  return (
    <nav className="home-bottom-nav" aria-label={pick(LABEL, lang)} data-testid="home-bottom-nav">
      <ul>
        {SECTIONS.map(({ id, icon: Icon, label }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? "location" : undefined}>
              <span className="home-bottom-nav-icon"><Icon size={19} strokeWidth={1.7} aria-hidden="true" /></span>
              <span>{pick(label, lang)}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
