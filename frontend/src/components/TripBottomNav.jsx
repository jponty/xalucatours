import React, { useLayoutEffect } from "react";
import { AlignLeft, History, Map, MessageCircle, Route, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import "./TripBottomNav.css";

const COPY = {
  es: { title: "Accesos rápidos del viaje", summary: "Resumen", chronology: "Cronología", map: "Mapa", itinerary: "Itinerario", pricing: "Precios", contact: "Contacto" },
  en: { title: "Trip shortcuts", summary: "Overview", chronology: "Timeline", map: "Map", itinerary: "Itinerary", pricing: "Prices", contact: "Contact" },
  fr: { title: "Raccourcis du voyage", summary: "Résumé", chronology: "Chronologie", map: "Carte", itinerary: "Itinéraire", pricing: "Tarifs", contact: "Contact" },
};

const SECTIONS = {
  description: [AlignLeft, "summary"],
  overview: [AlignLeft, "summary"],
  "journey-chronology": [History, "chronology"],
  "route-map": [Map, "map"],
  itinerary: [Route, "itinerary"],
  pricing: [Tag, "pricing"],
};

export default function TripBottomNav({ lang, sectionIds, contactPath, onContact }) {
  const t = COPY[lang] || COPY.es;
  const sectionKey = sectionIds.join("|");

  useLayoutEffect(() => {
    const root = document.documentElement;
    const header = document.querySelector('[data-testid="site-header"]');
    const nav = document.querySelector('[data-testid="program-nav"]');
    const days = document.querySelector('[data-testid="program-day-timeline"]');
    const measure = () => {
      const top = (header?.offsetHeight || 0) + (nav?.offsetHeight || 0) + 12;
      root.style.setProperty("--trip-nav-anchor-top", `${top}px`);
      root.style.setProperty("--trip-nav-anchor-with-days", `${top + (days?.offsetHeight || 0)}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    [header, nav, days].filter(Boolean).forEach(element => observer.observe(element));

    // On a direct link the React-rendered target might not exist at page load.
    const initialHash = window.location.hash.slice(1);
    const frame = sectionKey.split("|").includes(initialHash)
      ? requestAnimationFrame(() => document.getElementById(initialHash)?.scrollIntoView())
      : null;

    return () => {
      observer.disconnect();
      if (frame !== null) cancelAnimationFrame(frame);
      root.style.removeProperty("--trip-nav-anchor-top");
      root.style.removeProperty("--trip-nav-anchor-with-days");
    };
  }, [sectionKey]);

  return (
    <nav className="trip-bottom-nav" aria-label={t.title} data-testid="trip-bottom-nav">
      <ul style={{ "--trip-nav-items": sectionIds.length + 1 }}>
        {sectionIds.map(id => {
          const [Icon, label] = SECTIONS[id];
          return (
            <li key={id}>
              <a href={`#${id}`}>
                <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                <span>{t[label]}</span>
              </a>
            </li>
          );
        })}
        <li>
          <Link className="trip-bottom-nav-contact" to={contactPath} onClick={onContact} data-testid="trip-bottom-nav-contact">
            <MessageCircle size={18} strokeWidth={1.7} aria-hidden="true" />
            <span>{t.contact}</span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
