import React from "react";
import { Link } from "react-router-dom";
import { pathFor } from "@/lib/routes";

const COPY = {
  bespoke: {
    es: { title: "Viaja a Marruecos a tu ritmo", body: "Un viaje a medida empieza por tus fechas, los lugares que quieres conocer y cuánto tiempo deseas pasar en cada etapa. Cuéntanos si prefieres el desierto, las ciudades imperiales, la montaña o una combinación; podemos orientar la ruta según tus intereses y el tiempo disponible. Consulta el programa y sus condiciones antes de confirmar." },
    en: { title: "Explore Morocco at your own pace", body: "A tailor-made journey begins with your dates, the places you want to explore and how long you want to spend at each stop. Tell us whether you prefer the desert, imperial cities, mountains or a mix; we can help shape your route around your interests and available time. Review the itinerary and its conditions before confirming." },
    fr: { title: "Voyagez au Maroc à votre rythme", body: "Un voyage sur mesure commence par vos dates, les lieux à découvrir et le temps souhaité à chaque étape. Dites-nous si vous préférez le désert, les villes impériales, la montagne ou une combinaison : nous pouvons orienter votre itinéraire selon vos envies et le temps disponible. Consultez le programme et ses conditions avant de confirmer." },
  },
  short: {
    es: { title: "¿Qué escapada por Marruecos elegir?", body: "Si tienes pocos días, elige una ciudad base y evita encadenar demasiados trayectos. Marrakech permite combinar medina y jardines con una excursión opcional; Tánger ofrece una entrada al norte de Marruecos. Para una ruta hasta las dunas del Sahara, reserva más tiempo. Elige el programa que mejor encaje con tus vuelos y tu ritmo." },
    en: { title: "Which Morocco short break should you choose?", body: "With only a few days, choose one base and avoid too many transfers. Marrakech combines medina and gardens with an optional excursion; Tangier is a gateway to northern Morocco. Allow more time for a journey to the Sahara's dunes. Choose an itinerary that fits your flights and pace." },
    fr: { title: "Quelle escapade au Maroc choisir ?", body: "Si vous disposez de quelques jours, choisissez une ville de départ et évitez les trajets trop nombreux. Marrakech associe médina, jardins et excursion facultative ; Tanger est une porte d’entrée vers le nord du Maroc. Prévoyez davantage de temps pour rejoindre les dunes du Sahara. Choisissez un programme adapté à vos vols et à votre rythme." },
  },
};
const LINKS = [
  { slug: "marrakech-en-3-y-4-dias", label: { es: "Marrakech en 3 o 4 días", en: "Marrakech in 3 or 4 days", fr: "Marrakech en 3 ou 4 jours" } },
  { slug: "requisitos-viajar-a-marruecos", label: { es: "Requisitos para viajar a Marruecos", en: "Morocco entry requirements", fr: "Formalités pour voyager au Maroc" } },
  { route: "whenToTravel", label: { es: "Cuándo viajar a Marruecos", en: "When to visit Morocco", fr: "Quand voyager au Maroc" } },
  { route: "contact", label: { es: "Cuéntanos qué viaje tienes en mente", en: "Tell us about your trip", fr: "Parlez-nous de votre projet de voyage" } },
];

export default function TravelSeoContent({ kind, lang }) {
  const copy = COPY[kind]?.[lang] || COPY[kind]?.es;
  if (!copy) return null;
  return <section className="bg-[#FDFBF7] py-14 md:py-20" aria-labelledby={`travel-guide-${kind}`}>
    <div className="max-w-4xl mx-auto px-6 md:px-12">
      <h2 id={`travel-guide-${kind}`} className="font-serif-x text-3xl md:text-4xl text-[#2C2621]">{copy.title}</h2>
      <p className="mt-5 text-lg leading-relaxed text-[#3F352E]">{copy.body}</p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {LINKS.map(({ slug, route, label }) => <li key={slug || route}><Link className="text-[#A8533A] underline underline-offset-4" to={slug ? pathFor(lang, "blog") + "/" + slug : pathFor(lang, route)}>{label[lang] || label.es}</Link></li>)}
      </ul>
    </div>
  </section>;
}
