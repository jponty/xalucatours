import TravelSeoContent from "@/components/TravelSeoContent";
import { MOROCCO_PHOTOS } from "@/lib/moroccoPhotos";
import React, { useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { pathFor } from "@/lib/routes";
import { ESCAPADAS_ITEMS, ESCAPADAS_EDITORIAL, ESCAPADAS_PILLARS } from "@/lib/escapadasItineraries";
import {
  JourneyHero,
  StickyNav,
  ItinerariesOverview,
  ItineraryBlock,
  EditorialBlock,
  WhyXaluca,
  CatalogTeaser,
  CommunityCta,
} from "@/components/JourneyPageSections";
import ContactForm from "@/components/ContactForm";
import SectionGallery from "@/components/SectionGallery";
import VideoSection from "@/components/VideoSection";
import { ESCAPADAS_VIDEOS } from "@/lib/sectionVideos";
import Testimonials from "@/components/Testimonials";
import { ESCAPADAS_GALLERIES } from "@/lib/sectionGalleries";
import ToursRegionMap from "@/components/ToursRegionMap";
import { BrandedImagesProvider } from "@/contexts/BrandedImagesContext";
import FeaturedDepartureBanner from "@/components/FeaturedDepartureBanner";

/* ============================================================
   Trilingual copy for /viajes/escapadas
============================================================ */
const COPY = {
  es: {
    docTitle: "Escapadas por Marruecos · Xaluca Tours",
    hero: {
      eyebrow: "¿Tienes pocos días?",
      place: "Fez · Marrakech · Atlas · Desierto",
      title: "Escapadas por Marruecos.",
      subtitle: "Para descubrir Marruecos en pocos días — desconexión, cultura y aventura sin renunciar a nada.",
      intro: "Si estás buscando una escapada de pocos días, Fez y Marrakech son dos opciones perfectas. Además, tanto las montañas del Atlas como el desierto de Merzouga se encuentran relativamente cerca, convirtiendo estas ciudades en el punto de partida ideal para descubrir el sur de Marruecos.",
      primaryCta: "Ver escapadas", secondaryCta: "Pedir asesoramiento", scroll: "Desplázate",
    },
    nav: {
      itineraries: "Escapadas",
      desierto: "Desierto",
      atlas: "Alto Atlas",
      fez: "Fez",
      marrakech: "Marrakech",
      tanger: "Tánger",
      why: "Por qué Xaluca",
      community: "Contacto",
    },
    overview: {
      overline: "Cinco escapadas", title: "Cinco maneras de viajar en pocos días.",
      body: "Desierto, montaña, Fez, Marrakech o el norte azul de Chefchaouen. Elige la tuya — o combínalas para crear una escapada a medida.",
      cta: "Ver escapada",
    },
    block: { cta_request: "Solicitar escapada", cta_view: "Ver escapada", cta_info: "Más información" },
    why: {
      overline: "Razones para viajar con Xaluca Tours",
      title: "Cuatro razones que marcan la diferencia.",
      body: "Atención personalizada, viajes 100% a medida, máxima calidad asegurada y la garantía Grup Xaluca: una red propia de hoteles y campamentos en el sur de Marruecos.",
    },
    catalog: {
      overline: "Descubre todos nuestros circuitos",
      title: "El Marruecos más auténtico te espera.",
      body: "Descubre nuestros viajes y escapadas diseñadas para explorar desiertos, montañas, ciudades imperiales y pueblos tradicionales.",
      cta: "Ver todos los circuitos",
    },
    community: {
      overline: "Únete a nuestra comunidad de viajeros",
      title: "¿Tienes preguntas?",
      subtitle: "Asesoramiento online en tiempo real o ven a visitarnos a nuestras oficinas.",
      body: "Planifica tu próxima escapada por Marruecos y resuelve todas tus dudas directamente con nuestros agentes especializados. Reserva una cita telefónica o solicita una visita presencial en nuestras oficinas de la Calle Latorre 52, Sabadell, Barcelona.",
      phone_label: "Teléfono", email_label: "Email", hours_label: "Horario",
      hours_value: "Lun – Vie · 10h – 20h",
      cta_primary: "Contactar ahora",
    },
  },
  en: {
    docTitle: "Morocco short escapes · Xaluca Tours",
    hero: {
      eyebrow: "Just a few days?",
      place: "Fez · Marrakech · Atlas · Desert",
      title: "Morocco short escapes.",
      subtitle: "Discover Morocco in just a few days — disconnection, culture and adventure with no compromise.",
      intro: "If you are looking for a short escape, Fez and Marrakech are two perfect choices. Both the Atlas mountains and the Merzouga desert are relatively close — making these cities an ideal starting point to discover southern Morocco.",
      primaryCta: "View escapes", secondaryCta: "Get advice", scroll: "Scroll",
    },
    nav: {
      itineraries: "Escapes",
      desierto: "Desert",
      atlas: "High Atlas",
      fez: "Fez",
      marrakech: "Marrakech",
      tanger: "Tangier",
      why: "Why Xaluca",
      community: "Contact",
    },
    overview: {
      overline: "Five escapes", title: "Five ways to travel in just a few days.",
      body: "Desert, mountains, Fez, Marrakech or the blue north of Chefchaouen. Pick yours — or combine them into a tailor-made escape.",
      cta: "See escape",
    },
    block: { cta_request: "Request escape", cta_view: "View escape", cta_info: "More info" },
    why: {
      overline: "Reasons to travel with Xaluca Tours",
      title: "Four reasons that make the difference.",
      body: "Personal attention, fully tailor-made trips, top-tier quality and the Grup Xaluca guarantee: a private network of hotels and camps across southern Morocco.",
    },
    catalog: {
      overline: "Discover all our circuits",
      title: "The most authentic Morocco awaits.",
      body: "Discover our trips and escapes crafted to uncover deserts, mountains, imperial cities and traditional villages.",
      cta: "See all circuits",
    },
    community: {
      overline: "Join our community of travellers",
      title: "Any questions?",
      subtitle: "Real-time online advice or visit us at our offices.",
      body: "Plan your next Moroccan escape and resolve every doubt with our specialised agents. Book a phone call or visit us at Calle Latorre 52, Sabadell, Barcelona.",
      phone_label: "Phone", email_label: "Email", hours_label: "Hours",
      hours_value: "Mon – Fri · 10:00 – 20:00",
      cta_primary: "Get in touch",
    },
  },
  fr: {
    docTitle: "Escapades au Maroc · Xaluca Tours",
    hero: {
      eyebrow: "Peu de jours ?",
      place: "Fès · Marrakech · Atlas · Désert",
      title: "Escapades au Maroc.",
      subtitle: "Découvrir le Maroc en quelques jours — déconnexion, culture et aventure sans compromis.",
      intro: "Si vous cherchez une escapade courte, Fès et Marrakech sont deux choix parfaits. Les montagnes de l'Atlas et le désert de Merzouga ne sont pas loin — faisant de ces villes le point de départ idéal pour découvrir le sud du Maroc.",
      primaryCta: "Voir les escapades", secondaryCta: "Demander conseil", scroll: "Faites défiler",
    },
    nav: {
      itineraries: "Escapades",
      desierto: "Désert",
      atlas: "Haut Atlas",
      fez: "Fès",
      marrakech: "Marrakech",
      tanger: "Tanger",
      why: "Pourquoi Xaluca",
      community: "Contact",
    },
    overview: {
      overline: "Cinq escapades", title: "Cinq façons de voyager en quelques jours.",
      body: "Désert, montagne, Fès, Marrakech ou le nord bleu de Chefchaouen. Choisissez la vôtre — ou combinez-les pour une escapade sur mesure.",
      cta: "Voir l'escapade",
    },
    block: { cta_request: "Demander l'escapade", cta_view: "Voir l'escapade", cta_info: "Plus d'infos" },
    why: {
      overline: "Pourquoi voyager avec Xaluca Tours",
      title: "Quatre raisons qui font la différence.",
      body: "Attention personnalisée, voyages 100% sur mesure, qualité maximale et la garantie Grup Xaluca : un réseau propre d'hôtels et de campements dans le sud du Maroc.",
    },
    catalog: {
      overline: "Découvrez tous nos circuits",
      title: "Le Maroc le plus authentique vous attend.",
      body: "Découvrez nos voyages et escapades conçus pour explorer désert, montagnes, cités impériales et villages traditionnels.",
      cta: "Voir tous les circuits",
    },
    community: {
      overline: "Rejoignez notre communauté de voyageurs",
      title: "Des questions ?",
      subtitle: "Conseil en ligne en temps réel ou rendez-vous à nos bureaux.",
      body: "Planifiez votre prochaine escapade au Maroc et levez tous vos doutes avec nos agents spécialisés. Réservez un appel ou rendez-vous au Calle Latorre 52, Sabadell, Barcelone.",
      phone_label: "Téléphone", email_label: "Email", hours_label: "Horaires",
      hours_value: "Lun – Ven · 10h – 20h",
      cta_primary: "Nous contacter",
    },
  },
};

export default function EscapadasPage() {
  const { lang } = useLanguage();
  const t = COPY[lang] || COPY.es;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [t.docTitle]);

  const navItems = [
    { id: "itineraries",label: t.nav.itineraries },
    { id: "desierto",   label: t.nav.desierto },
    { id: "alto-atlas", label: t.nav.atlas },
    { id: "fez",        label: t.nav.fez },
    { id: "marrakech",  label: t.nav.marrakech },
    { id: "tanger",     label: t.nav.tanger },
    { id: "why-xaluca", label: t.nav.why },
    { id: "community",  label: t.nav.community },
  ];

  return (
    <BrandedImagesProvider>
    <div data-testid="escapadas-page">
      <JourneyHero
        image="https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=2400&q=85"
        eyebrow={t.hero.eyebrow}
        place={t.hero.place}
        title={t.hero.title}
        subtitle={t.hero.subtitle}
        intro={t.hero.intro}
        primaryCta={t.hero.primaryCta}
        primaryHref="#itineraries"
        secondaryCta={t.hero.secondaryCta}
        secondaryHref={pathFor(lang, "appointment")}
        scroll={t.hero.scroll}
        testid="escapadas-hero"
      />

      <StickyNav items={navItems} testid="escapadas-nav" />
      <FeaturedDepartureBanner context="tours" />

      <ItinerariesOverview itineraries={ESCAPADAS_ITEMS} t={t.overview} lang={lang} />

      {ESCAPADAS_ITEMS.map((it, i) => {
        // Per-escapada theming for testimonials
        const themesByEscapada = {
          desierto:    { themes: ["desert", "dunes", "bivouac", "stars", "short-escape"], tone: "cream",
                         eyebrow: { es: "Tres días de Sahara que valen un año entero", en: "Three Saharan days worth a whole year", fr: "Trois jours de Sahara valent une année entière" } },
          "alto-atlas":{ themes: ["atlas", "berber-village", "short-escape"], tone: "sage",
                         eyebrow: { es: "Aire del Atlas, en sólo unos días", en: "Atlas air in just a few days", fr: "L'air de l'Atlas en quelques jours" } },
          fez:         { themes: ["fez", "medina", "imperial", "riad", "short-escape"], tone: "sand",
                         eyebrow: { es: "Fez en 3 días: medina pura", en: "Fez in 3 days: pure medina", fr: "Fès en 3 jours : médina pure" } },
          marrakech:   { themes: ["marrakech", "riad", "medina", "short-escape"], tone: "cream",
                         eyebrow: { es: "Marrakech sin prisas", en: "Marrakech without rush", fr: "Marrakech sans hâte" } },
          tanger:      { themes: ["tangier", "coast", "short-escape"], tone: "sage",
                         eyebrow: { es: "El norte azul, en un fin de semana largo", en: "The blue north in a long weekend", fr: "Le nord bleu, en un long week-end" } },
        };
        const cfg = themesByEscapada[it.id];
        return (
          <React.Fragment key={it.id}>
            <EditorialBlock block={ESCAPADAS_EDITORIAL[i]} lang={lang} />
            {ESCAPADAS_VIDEOS[it.id] && (
              <VideoSection {...ESCAPADAS_VIDEOS[it.id]} testid={`escapadas-video-${it.id}`} />
            )}
            {ESCAPADAS_GALLERIES[i] && (
              <SectionGallery {...ESCAPADAS_GALLERIES[i]} showContact testid={`escapadas-gallery-${it.id}`} />
            )}
            <ItineraryBlock
              itinerary={it}
              index={i}
              lang={lang}
              t={t.block}
              ctaTarget={pathFor(lang, "contact")}
            />
            {cfg && (
              <Testimonials
                variant="compact"
                themes={cfg.themes}
                limit={2}
                tone={cfg.tone}
                eyebrow={cfg.eyebrow}
                testid={`escapadas-testi-${it.id}`}
              />
            )}
          </React.Fragment>
        );
      })}

      <TravelSeoContent kind="short" lang={lang} />
      <WhyXaluca pillars={ESCAPADAS_PILLARS} t={t.why} lang={lang} testid="escapadas-why" />

      <Testimonials
        themes={["escapadas", "desert"]}
        limit={3}
        tone="cream"
        testid="escapadas-testimonials"
      />

      <CatalogTeaser
        t={t.catalog}
        lang={lang}
        image="https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=2400&q=85"
        testid="escapadas-catalog"
      />

      <CommunityCta
        t={t.community}
        lang={lang}
        image={MOROCCO_PHOTOS.imlil}
        testid="escapadas-community"
      />

      <ToursRegionMap topPadClass="pt-20 md:pt-28" />

      <ContactForm />
    </div>
    </BrandedImagesProvider>
  );
}
