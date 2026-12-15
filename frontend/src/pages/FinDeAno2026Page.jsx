import React, { useEffect } from "react";
import EditableImage from "@/components/EditableImage";
import NewYearDayGallery from "@/components/NewYearDayGallery";
import NewYearDayAudio from "@/components/NewYearDayAudio";
import ProgramFlipbook from "@/components/ProgramFlipbook";
import { ImageDeliveryPilot } from "@/components/ImageDeliveryPilot";
import { FIN_DE_ANO_ITINERARY } from "@/lib/programs/finDeAno2026";
import { NEW_YEAR_DAY_AUDIO } from "@/lib/finDeAno2026Audio";
import { newYearDayCatalogueFor } from "@/lib/publuuCatalogues";
import { NEW_YEAR_ROUTE_ID, NEW_YEAR_COVER, NEW_YEAR_POSTER, NEW_YEAR_CONTACT, newYearPhotoCaption } from "@/lib/newYearPhotos";
import { Link } from "react-router-dom";
import {
  ArrowRight, Calendar, MapPin, Plane, Clock,
  Check, X, Sparkles, Phone, Mail, ChevronRight, Star,
} from "lucide-react";
import { useLanguage, pick } from "@/contexts/LanguageContext";
import { pathFor } from "@/lib/routes";
import { CONTACT } from "@/lib/data";
import ContactForm from "@/components/ContactForm";
import VideoSection from "@/components/VideoSection";
import JourneyChronology from "@/components/JourneyChronology";
import TripFloatingActions from "@/components/TripFloatingActions";
import { SHOW_TRIP_BOTTOM_NAV } from "@/lib/featureFlags";
import TripCustomizationSection from "@/components/TripCustomizationSection";
import { BestMonthButton } from "@/components/BestMonthFab";

/* ============================================================
   FIN DE AÑO 2026 EN EL DESIERTO DE MARRUECOS
   ----
   One-off special-departure landing page. Self-contained — does
   not reuse ProgramTemplate because of the fixed-date pricing,
   flight info and contracting conditions sections.
============================================================ */

const COPY = {
  hero: {
    eyebrow: { es: "Del 27 de diciembre al 1 de enero · Vuelo especial directo", en: "From 27 Dec to 1 Jan · Special direct flight", fr: "Du 27 déc. au 1ᵉʳ jan. · Vol spécial direct" },
    place: { es: "Sahara · Erg Chebbi · Atlas Central", en: "Sahara · Erg Chebbi · Central Atlas", fr: "Sahara · Erg Chebbi · Atlas Central" },
    title: { es: "Fin de Año 2026 en el desierto de Marruecos.", en: "New Year's Eve 2026 in the Moroccan desert.", fr: "Réveillon 2026 dans le désert marocain." },
    subtitle: {
      es: "Seis días para despedir el año bajo las dunas del Erg Chebbi, brindar entre las haimas y empezar enero con el silencio del Sahara.",
      en: "Six days to close the year under the Erg Chebbi dunes, toast among the tents and open January with the silence of the Sahara.",
      fr: "Six jours pour clore l'année sous les dunes de l'Erg Chebbi, trinquer entre les tentes et commencer janvier dans le silence du Sahara.",
    },
  },
  cta: {
    primary: { es: "Consultar disponibilidad y condiciones", en: "Ask about availability and terms", fr: "Consulter les disponibilités et conditions" },
    secondary: { es: "Hablar con un asesor", en: "Talk to an advisor", fr: "Parler à un conseiller" },
  },
  overview: {
    overline: { es: "Información del viaje", en: "Trip information", fr: "Informations" },
    duration: { es: "5 noches · 6 días", en: "5 nights · 6 days", fr: "5 nuits · 6 jours" },
    places: {
      es: "Ouarzazate · Boumalne Dades · Boutaghrar · Amskar · Erfoud · Erg Chebbi · Merdani · Khamlia · Rissani · Errachidia",
      en: "Ouarzazate · Boumalne Dades · Boutaghrar · Amskar · Erfoud · Erg Chebbi · Merdani · Khamlia · Rissani · Errachidia",
      fr: "Ouarzazate · Boumalne Dadès · Boutaghrar · Amskar · Erfoud · Erg Chebbi · Merdani · Khamlia · Rissani · Errachidia",
    },
    airports: { es: "Ouarzazate / Errachidia", en: "Ouarzazate / Errachidia", fr: "Ouarzazate / Errachidia" },
    price: { es: "2.100 € por adulto", en: "€2,100 per adult", fr: "2 100 € par adulte" },
    priceNote: { es: "Tarifa publicada: 1.980 € + 120 € de tasas de aeropuerto. Confirma disponibilidad y condiciones actuales con el equipo.", en: "Published fare: €1,980 + €120 airport taxes. Confirm current availability and terms with our team.", fr: "Tarif publié : 1 980 € + 120 € de taxes d'aéroport. Confirmez les disponibilités et conditions actuelles auprès de notre équipe." },
  },
  itinerary: {
    overline: { es: "Itinerario · día a día", en: "Itinerary · day by day", fr: "Itinéraire · jour par jour" },
    title: { es: "Seis días entre el Atlas y el gran Erg Chebbi.", en: "Six days between the Atlas and the great Erg Chebbi.", fr: "Six jours entre l'Atlas et le grand Erg Chebbi." },
  },
  inclusions: {
    title: { es: "El precio incluye", en: "Price includes", fr: "Le prix comprend" },
    items: [
      { es: "2 noches en Hotel Xaluca Dades 4*", en: "2 nights at Hotel Xaluca Dades 4*", fr: "2 nuits à l'Hotel Xaluca Dadès 4*" },
      { es: "2 noches en Kasbah Xaluca", en: "2 nights at Kasbah Xaluca", fr: "2 nuits à la Kasbah Xaluca" },
      { es: "1 noche en bivouac de haimas en Erg Chebbi", en: "1 night in a Berber-tent bivouac at Erg Chebbi", fr: "1 nuit en bivouac sous tente à l'Erg Chebbi" },
      { es: "Régimen de media pensión", en: "Half-board basis", fr: "Demi-pension" },
      { es: "Comidas y picnics especificados en el programa", en: "Meals and picnics as detailed in the programme", fr: "Repas et pique-niques selon le programme" },
      { es: "Cena bereber con folklore local", en: "Berber dinner with local folklore", fr: "Dîner berbère avec folklore local" },
      { es: "Cena y fiesta de Fin de Año", en: "New Year's Eve dinner & party", fr: "Dîner et fête du Nouvel An" },
      { es: "Excursión en dromedario", en: "Camel excursion", fr: "Excursion à dos de dromadaire" },
      { es: "Excursiones por el desierto y el Atlas", en: "Desert and Atlas excursions", fr: "Excursions dans le désert et l'Atlas" },
      { es: "Vehículos 4x4 con chófer + combustible", en: "4x4 vehicles with driver + fuel", fr: "Véhicules 4x4 avec chauffeur + carburant" },
      { es: "Guía acompañante-coordinador", en: "Travelling guide-coordinator", fr: "Guide accompagnateur-coordinateur" },
      { es: "Vuelo especial directo", en: "Special direct flight", fr: "Vol spécial direct" },
      { es: "Seguro de asistencia y cancelación (consultar)", en: "Travel & cancellation insurance (conditions apply)", fr: "Assurance assistance et annulation (conditions)" },
    ],
  },
  exclusions: {
    title: { es: "No incluye", en: "Not included", fr: "Non inclus" },
    items: [
      { es: "Bebidas", en: "Drinks", fr: "Boissons" },
      { es: "Quads", en: "Quads", fr: "Quads" },
      { es: "Hammam y masajes", en: "Hammam and massages", fr: "Hammam et massages" },
      { es: "Extras personales", en: "Personal extras", fr: "Extras personnels" },
      { es: "Tasas de aeropuerto (120 € por persona)", en: "Airport taxes (€120 per person)", fr: "Taxes d'aéroport (120 € par personne)" },
    ],
  },
  pricing: {
    overline: { es: "Paquete alojamiento + excursiones", en: "Accommodation + excursions package", fr: "Forfait hébergement + excursions" },
    title: { es: "Precio del viaje.", en: "Trip price.", fr: "Prix du voyage." },
    adults: { es: "Adultos", en: "Adults", fr: "Adultes" },
    adultsPrice: { es: "2.100 €", en: "€2,100", fr: "2 100 €" },
    adultsNote: { es: "por adulto, incluidas tasas*", en: "per adult, including taxes*", fr: "par adulte, taxes comprises*" },
    children: { es: "Niños", en: "Children", fr: "Enfants" },
    childrenPrice: { es: "1.540 €", en: "€1,540", fr: "1 540 €" },
    childrenNote: { es: "por niño · 3 a 11 años, mín. 2 adultos*", en: "per child · ages 3 to 11, min. 2 adults*", fr: "par enfant · 3 à 11 ans, min. 2 adultes*" },
    single: { es: "Suplemento habitación individual", en: "Single-room supplement", fr: "Supplément chambre individuelle" },
    singlePrice: { es: "335 €", en: "€335", fr: "335 €" },
    singleNote: { es: "por persona", en: "per person", fr: "par personne" },
    asterisk: { es: "* Adulto: 1.980 € de tarifa + 120 € de tasas de aeropuerto. Para nuevas reservas, consulta disponibilidad, precio final y condiciones actuales con el equipo.", en: "* Adult: €1,980 fare + €120 airport taxes. For new bookings, confirm availability, final price and current terms with our team.", fr: "* Adulte : 1 980 € de tarif + 120 € de taxes d'aéroport. Pour toute nouvelle réservation, confirmez disponibilités, prix final et conditions actuelles auprès de notre équipe." },
  },
  notes: {
    overline: { es: "Notas importantes", en: "Important notes", fr: "Notes importantes" },
    blocks: [
      {
        title: { es: "Vuelo", en: "Flight", fr: "Vol" },
        body: {
          es: "Las tasas de aeropuerto pueden sufrir variaciones hasta 21 días antes de la salida. Los horarios de vuelo también pueden modificarse ligeramente.",
          en: "Airport taxes may change up to 21 days before departure. Flight times are also subject to slight changes.",
          fr: "Les taxes d'aéroport peuvent varier jusqu'à 21 jours avant le départ. Les horaires de vol peuvent légèrement changer.",
        },
      },
      {
        title: { es: "Documentación", en: "Documentation", fr: "Documents" },
        body: {
          es: "Es obligatorio viajar con pasaporte vigente con validez mínima de 3 meses desde la fecha de regreso.",
          en: "A valid passport with at least 3 months' validity from the return date is mandatory.",
          fr: "Passeport valide pendant au moins 3 mois après la date de retour obligatoire.",
        },
      },
      {
        title: { es: "Condiciones del viaje", en: "Trip conditions", fr: "Conditions du voyage" },
        body: {
          es: "Viaje sujeto a condiciones especiales por fletamento privado. Cancelaciones a partir del 23 de septiembre de 2026 perderán la paga y señal de 800 €. Plazas limitadas.",
          en: "Trip subject to special conditions due to private charter. Cancellations from 23 September 2026 forfeit the €800 deposit. Limited seats.",
          fr: "Voyage soumis à conditions spéciales (affrètement privé). Annulations à partir du 23 septembre 2026 : perte de l'acompte de 800 €. Places limitées.",
        },
      },
      {
        title: { es: "Actividades opcionales", en: "Optional activities", fr: "Activités optionnelles" },
        body: {
          es: "Excursión en quad: 70 € por vehículo (1 hora). Hammam y masajes reservables en hotel.",
          en: "Quad tour: €70 per vehicle (1 hour). Hammam and massages bookable at the hotel.",
          fr: "Excursion en quad : 70 € par véhicule (1 h). Hammam et massages réservables à l'hôtel.",
        },
      },
    ],
  },
  contracting: {
    overline: { es: "Condiciones de contratación", en: "Booking conditions", fr: "Conditions de réservation" },
    title: { es: "Reserva tu plaza.", en: "Book your seat.", fr: "Réservez votre place." },
    booking: {
      title: { es: "Reserva", en: "Booking", fr: "Réservation" },
      body: {
        es: "Antes de realizar una nueva reserva, contacta con el equipo para confirmar disponibilidad, plazo de pago y condiciones actuales. Te indicaremos cómo completar la inscripción y el pago.",
        en: "Before making a new booking, contact our team to confirm availability, the payment deadline and current terms. We will explain registration and payment.",
        fr: "Avant toute nouvelle réservation, contactez notre équipe pour confirmer les disponibilités, l'échéance de paiement et les conditions actuelles. Nous vous indiquerons comment vous inscrire et payer.",
      },
    },
    payment: {
      title: { es: "Forma de pago", en: "Payment", fr: "Paiement" },
      items: [
        { es: "Transferencia bancaria", en: "Bank transfer", fr: "Virement bancaire" },
        { es: "Tarjeta Visa", en: "Visa card", fr: "Carte Visa" },
      ],
      deposit: { label: { es: "Paga y señal", en: "Deposit", fr: "Acompte" }, value: { es: "800 € por persona", en: "€800 per person", fr: "800 € par personne" } },
      final: { label: { es: "Pago final para nuevas reservas", en: "Final payment for new bookings", fr: "Solde pour les nouvelles réservations" }, value: { es: "Consulta el nuevo plazo con el equipo antes de reservar", en: "Ask our team for the current deadline before booking", fr: "Demandez à notre équipe la nouvelle échéance avant de réserver" } },
    },
    cancel: {
      title: { es: "Gastos de cancelación", en: "Cancellation fees", fr: "Frais d'annulation" },
      items: [
        { es: "Desde el 23 de septiembre de 2026: pérdida de la paga y señal de 800 €.", en: "From 23 September 2026: loss of the €800 deposit.", fr: "À partir du 23 septembre 2026 : perte de l'acompte de 800 €." },
        { es: "Desde el 1 de diciembre de 2026: 100 % del importe total del viaje.", en: "From 1 December 2026: 100% of the total trip price.", fr: "À partir du 1ᵉʳ décembre 2026 : 100 % du prix total." },
        { es: "Gastos de gestión: 50 € por persona.", en: "Management fees: €50 per person.", fr: "Frais de dossier : 50 € par personne." },
        { es: "Los seguros contratados no son reembolsables.", en: "Insurance policies are non-refundable.", fr: "Les assurances ne sont pas remboursables." },
      ],
    },
  },
  contact: {
    overline: { es: "¿Te interesa este viaje?", en: "Interested?", fr: "Intéressé(e) ?" },
    title: { es: "Contacta sin compromiso.", en: "Get in touch — no commitment.", fr: "Contactez-nous, sans engagement." },
    body: {
      es: "Te ayudaremos a organizar todos los detalles de tu próxima aventura.",
      en: "We'll help you arrange every detail of your next adventure.",
      fr: "Nous vous aiderons à organiser chaque détail de votre prochaine aventure.",
    },
    hours: { es: "De lunes a viernes · 10h – 20h", en: "Mon to Fri · 10h – 20h", fr: "Du lundi au vendredi · 10h – 20h" },
    hoursLabel: { es: "Horario de oficina", en: "Office hours", fr: "Horaires" },
  },
};

const VIDEO = {
  poster: NEW_YEAR_POSTER,
  describePoster: newYearPhotoCaption,
  audioSrc: NEW_YEAR_DAY_AUDIO["31-dic"].src,
  eyebrow: { es: "Nochevieja en el Sáhara · Audioguía del día 5", en: "New Year’s Eve in the Sahara · Day 5 audio in Spanish", fr: "Réveillon au Sahara · Audioguide du jour 5 en espagnol" },
  title: {
    es: "Brindar bajo las dunas del Erg Chebbi.",
    en: "A toast under the Erg Chebbi dunes.",
    fr: "Un toast sous les dunes de l'Erg Chebbi.",
  },
  caption: {
    es: "Cinco noches entre el Atlas y el Erg Chebbi, con una noche en haimas y una celebración de Fin de Año en el desierto.",
    en: "Five nights between the Atlas and Erg Chebbi, including a night under canvas and a New Year’s Eve celebration in the desert.",
    fr: "Cinq nuits entre l’Atlas et l’Erg Chebbi, dont une nuit sous la tente et un réveillon dans le désert.",
  },
};

/* ===========================================================
   Component
=========================================================== */
const DAY_BROCHURES = FIN_DE_ANO_ITINERARY.flatMap(({ id, title }, index) => {
  const catalogue = newYearDayCatalogueFor(id);
  return catalogue ? [{ id, title, number: index + 1, ...catalogue }] : [];
});

export default function FinDeAno2026Page() {
  const { lang } = useLanguage();

  useEffect(() => {
    document.title = `${pick(COPY.hero.title, lang)} · Xaluca Tours`;
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [lang]);

  return (
    <ImageDeliveryPilot>
    <div data-testid="findeano-2026-page" className="bg-[#FDFBF7]" data-trip-nav-page={SHOW_TRIP_BOTTOM_NAV || undefined}>
      <TripFloatingActions routeId={NEW_YEAR_ROUTE_ID} lang={lang} hasChronology
        sectionIds={["overview", "journey-chronology", "itinerary", "pricing"]} heroSelector='[data-testid="findeano-hero"]' />
      <Hero lang={lang} />
      <TripCustomizationSection routeId={NEW_YEAR_ROUTE_ID} lang={lang} />
      <JourneyChronology days={FIN_DE_ANO_ITINERARY} lang={lang} variant="newYear" />
      <Overview lang={lang} />
      <VideoSection {...VIDEO} testid="findeano-video" />
      <Itinerary lang={lang} />
      <ProgramFlipbook routeId={NEW_YEAR_ROUTE_ID} editions={DAY_BROCHURES} />
      <Pricing lang={lang} />
      <Inclusions lang={lang} />
      <Notes lang={lang} />
      <Contracting lang={lang} />
      <ContactBand lang={lang} />
      <div id="form"><ContactForm /></div>
    </div>
    </ImageDeliveryPilot>
  );
}

/* ============================================================
   Hero
============================================================ */
function Hero({ lang }) {
  return (
    <section
      data-testid="findeano-hero"
      className="relative min-h-[92svh] flex items-end overflow-hidden"
    >
      <EditableImage
        slot="findeano.hero.bg"
        fallback={NEW_YEAR_COVER}
        alt=""
        priority
        aspectRatio="16/9"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1513] via-[#1A1513]/55 to-[#1A1513]/30 pointer-events-none" />
      <span className="film-grain pointer-events-none" />

      <div className="relative w-full max-w-7xl mx-auto px-6 md:px-12 pb-20 md:pb-28">
        <span className="overline text-[#D4A373]" data-testid="findeano-hero-eyebrow">
          {pick(COPY.hero.eyebrow, lang)}
        </span>
        <h1
          data-testid="findeano-hero-title"
          className="font-serif-x text-[#FDFBF7] text-4xl sm:text-5xl lg:text-7xl xl:text-8xl leading-[0.95] tracking-tight mt-6 max-w-5xl"
        >
          {pick(COPY.hero.title, lang)}
        </h1>
        <p className="mt-7 text-[#FDFBF7]/85 text-base md:text-lg max-w-2xl leading-relaxed">
          {pick(COPY.hero.subtitle, lang)}
        </p>
        <p className="mt-5 inline-flex items-center gap-2 text-[10px] md:text-[11px] tracking-[0.25em] uppercase text-[#FDFBF7]/70">
          <MapPin className="w-3.5 h-3.5" strokeWidth={1.6} />
          {pick(COPY.hero.place, lang)}
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <a
            href="#form"
            data-testid="findeano-hero-cta-primary"
            className="xaluca-button inline-flex items-center justify-center gap-3 bg-[#C16542] hover:bg-[#A0532F] text-[#FDFBF7] px-8 py-4 text-[11px] tracking-[0.25em] uppercase transition-colors"
          >
            {pick(COPY.cta.primary, lang)}
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
          </a>
          <a
            href={`tel:${CONTACT.phoneRaw}`}
            data-testid="findeano-hero-cta-secondary"
            className="xaluca-button inline-flex items-center justify-center gap-3 border border-[#FDFBF7]/40 hover:border-[#FDFBF7] text-[#FDFBF7] px-8 py-4 text-[11px] tracking-[0.25em] uppercase transition-colors"
          >
            <Phone className="w-3.5 h-3.5" strokeWidth={1.6} />
            {pick(COPY.cta.secondary, lang)}
          </a>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Overview
============================================================ */
function Overview({ lang }) {
  const cards = [
    { Icon: Clock, label: { es: "Duración", en: "Duration", fr: "Durée" }, value: COPY.overview.duration },
    { Icon: MapPin, label: { es: "Lugares", en: "Places", fr: "Lieux" }, value: COPY.overview.places },
    { Icon: Plane, label: { es: "Aeropuerto", en: "Airport", fr: "Aéroport" }, value: COPY.overview.airports },
    { Icon: Sparkles, label: { es: "Precio", en: "Price", fr: "Prix" }, value: COPY.overview.price, note: COPY.overview.priceNote },
  ];
  return (
    <section id="overview" tabIndex={-1} data-testid="findeano-overview" className="bg-[#FDFBF7] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <span className="overline">{pick(COPY.overview.overline, lang)}</span>
        <h2 className="font-serif-x text-3xl md:text-4xl lg:text-5xl text-[#2C2621] mt-4 leading-[1.05] max-w-3xl">
          {pick(COPY.hero.subtitle, lang)}
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#2C2621]/10">
          {cards.map(({ Icon, label, value, note }, i) => (
            <div
              key={value}
              data-testid={`findeano-overview-card-${i}`}
              className="bg-[#FDFBF7] p-7 md:p-8 flex flex-col gap-3 min-h-[180px]"
            >
              <Icon className="w-5 h-5 text-[#C16542]" strokeWidth={1.5} />
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#5C5248]">
                {pick(label, lang)}
              </span>
              <p className="text-[15px] md:text-base text-[#2C2621] leading-snug">
                {pick(value, lang)}
              </p>
              {note && (
                <p className="text-[12px] text-[#5C5248] leading-snug">
                  {pick(note, lang)}
                </p>
              )}
            </div>
          ))}
        </div>
        <div className="mt-8"><BestMonthButton /></div>
      </div>
    </section>
  );
}

/* ============================================================
   Itinerary — day-by-day editorial blocks
============================================================ */
function Itinerary({ lang }) {
  return (
    <section
      id="itinerary"
      tabIndex={-1}
      data-testid="findeano-itinerary"
      className="relative bg-[#F2EBE1] py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 berber-bg-diamond opacity-10 pointer-events-none" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        <span className="overline">{pick(COPY.itinerary.overline, lang)}</span>
        <h2 className="font-serif-x text-3xl md:text-4xl lg:text-5xl text-[#2C2621] mt-4 leading-[1.05] max-w-3xl">
          {pick(COPY.itinerary.title, lang)}
        </h2>

        <div className="mt-16 space-y-16 md:space-y-24">
          {FIN_DE_ANO_ITINERARY.map((d, i) => (
            <article
              key={d.id}
              id={d.id}
              data-testid={`findeano-day-${d.id}`}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start ${i % 2 === 1 ? "lg:[direction:rtl]" : ""}`}
            >
              <NewYearDayGallery day={d} index={i} lang={lang} />
              <div className="lg:col-span-6 [direction:ltr]">
                <span
                  className="inline-flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase font-semibold text-[#C16542]"
                  data-testid={`findeano-day-${d.id}-date`}
                >
                  <Calendar className="w-3.5 h-3.5" strokeWidth={1.6} />
                  {pick(d.dateLabel, lang)}
                </span>
                <h3 className="font-serif-x text-2xl md:text-3xl lg:text-4xl text-[#2C2621] mt-4 leading-[1.1]">
                  {pick(d.title, lang)}
                </h3>
                <p className="mt-5 text-[#5C5248] text-[15px] md:text-base leading-[1.75]">
                  {pick(d.body, lang)}
                </p>
                {d.callout && (
                  <div className="mt-7 border-l-2 border-[#C16542] pl-5 py-2">
                    <span className="block text-[10px] tracking-[0.25em] uppercase text-[#C16542] mb-1.5">
                      {pick(d.callout.label, lang)}
                    </span>
                    <p className="text-[14px] text-[#2C2621] leading-relaxed">
                      {pick(d.callout.body, lang)}
                    </p>
                  </div>
                )}
                {d.footnote && (
                  <p className="mt-5 text-[12px] text-[#5C5248] italic leading-snug">
                    {pick(d.footnote, lang)}
                  </p>
                )}
                <NewYearDayAudio day={d} lang={lang} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Pricing
============================================================ */
function Pricing({ lang }) {
  return (
    <section id="pricing" tabIndex={-1} data-testid="findeano-pricing" className="bg-[#FDFBF7] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <span className="overline">{pick(COPY.pricing.overline, lang)}</span>
        <h2 className="font-serif-x text-3xl md:text-4xl lg:text-5xl text-[#2C2621] mt-4 leading-[1.05]">
          {pick(COPY.pricing.title, lang)}
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-px bg-[#2C2621]/10">
          {[
            { key: "adults",   label: COPY.pricing.adults,   price: COPY.pricing.adultsPrice,   note: COPY.pricing.adultsNote,   accent: "#C16542" },
            { key: "children", label: COPY.pricing.children, price: COPY.pricing.childrenPrice, note: COPY.pricing.childrenNote, accent: "#5A7F9C" },
            { key: "single",   label: COPY.pricing.single,   price: COPY.pricing.singlePrice,   note: COPY.pricing.singleNote,   accent: "#5A6B4F" },
          ].map((row) => (
            <div
              key={row.key}
              data-testid={`findeano-price-${row.key}`}
              className="bg-[#FDFBF7] p-8 md:p-10 flex flex-col gap-3"
            >
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#5C5248]">
                {pick(row.label, lang)}
              </span>
              <p
                className="font-serif-x text-3xl md:text-4xl"
                style={{ color: row.accent }}
              >
                {pick(row.price, lang)}
              </p>
              <p className="text-[13px] text-[#5C5248]">{pick(row.note, lang)}</p>
            </div>
          ))}
        </div>

        <p className="mt-6 text-[12px] text-[#5C5248] italic">
          {pick(COPY.pricing.asterisk, lang)}
        </p>
      </div>
    </section>
  );
}

/* ============================================================
   Inclusions / Exclusions
============================================================ */
function Inclusions({ lang }) {
  return (
    <section data-testid="findeano-inclusions" className="bg-[#2C2621] py-24 md:py-32 text-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <span className="block text-[10px] tracking-[0.3em] uppercase text-[#D4A373] mb-4">
            {pick(COPY.inclusions.title, lang)}
          </span>
          <ul className="space-y-3.5">
            {COPY.inclusions.items.map((item, i) => (
              <li
                key={pick(item, "es") + i}
                data-testid={`findeano-include-${i}`}
                className="flex items-start gap-3 text-[14px] md:text-[15px] text-[#FDFBF7]/90 leading-relaxed"
              >
                <Check className="w-4 h-4 text-[#D4A373] mt-1 flex-shrink-0" strokeWidth={2} />
                <span>{pick(item, lang)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <span className="block text-[10px] tracking-[0.3em] uppercase text-[#C16542] mb-4">
            {pick(COPY.exclusions.title, lang)}
          </span>
          <ul className="space-y-3.5">
            {COPY.exclusions.items.map((item, i) => (
              <li
                key={pick(item, "es") + i}
                data-testid={`findeano-exclude-${i}`}
                className="flex items-start gap-3 text-[14px] md:text-[15px] text-[#FDFBF7]/75 leading-relaxed"
              >
                <X className="w-4 h-4 text-[#C16542] mt-1 flex-shrink-0" strokeWidth={2} />
                <span>{pick(item, lang)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Notes
============================================================ */
function Notes({ lang }) {
  return (
    <section data-testid="findeano-notes" className="bg-[#F2EBE1] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <span className="overline">{pick(COPY.notes.overline, lang)}</span>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {COPY.notes.blocks.map((b, i) => (
            <div
              key={pick(b.title, "es") + i}
              data-testid={`findeano-note-${i}`}
              className="bg-[#FDFBF7] p-7 md:p-8 border border-[#2C2621]/10"
            >
              <h4 className="font-serif-x text-xl md:text-2xl text-[#2C2621] mb-3">
                {pick(b.title, lang)}
              </h4>
              <p className="text-[14px] md:text-[15px] text-[#5C5248] leading-relaxed">
                {pick(b.body, lang)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Contracting conditions
============================================================ */
function Contracting({ lang }) {
  const { contracting } = COPY;
  return (
    <section data-testid="findeano-contracting" className="bg-[#FDFBF7] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <span className="overline">{pick(contracting.overline, lang)}</span>
        <h2 className="font-serif-x text-3xl md:text-4xl lg:text-5xl text-[#2C2621] mt-4 leading-[1.05]">
          {pick(contracting.title, lang)}
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-px bg-[#2C2621]/10">
          {/* Reserva */}
          <div className="bg-[#FDFBF7] p-7 md:p-9">
            <Star className="w-5 h-5 text-[#C16542] mb-4" strokeWidth={1.5} />
            <h4 className="font-serif-x text-xl md:text-2xl text-[#2C2621] mb-3">
              {pick(contracting.booking.title, lang)}
            </h4>
            <p className="text-[14px] text-[#5C5248] leading-relaxed">
              {pick(contracting.booking.body, lang)}
            </p>
          </div>

          {/* Pago */}
          <div className="bg-[#FDFBF7] p-7 md:p-9">
            <Sparkles className="w-5 h-5 text-[#5A7F9C] mb-4" strokeWidth={1.5} />
            <h4 className="font-serif-x text-xl md:text-2xl text-[#2C2621] mb-3">
              {pick(contracting.payment.title, lang)}
            </h4>
            <ul className="space-y-1.5 mb-5">
              {contracting.payment.items.map((it, i) => (
                <li key={pick(it, "es") + i} className="text-[14px] text-[#5C5248] flex items-center gap-2">
                  <ChevronRight className="w-3 h-3 text-[#C16542]" strokeWidth={2} />
                  {pick(it, lang)}
                </li>
              ))}
            </ul>
            <div className="space-y-3 text-[13px]">
              <div className="border-l-2 border-[#C16542] pl-3">
                <div className="text-[10px] tracking-[0.2em] uppercase text-[#5C5248]">
                  {pick(contracting.payment.deposit.label, lang)}
                </div>
                <div className="text-[#2C2621] font-semibold">{pick(contracting.payment.deposit.value, lang)}</div>
              </div>
              <div className="border-l-2 border-[#5A6B4F] pl-3">
                <div className="text-[10px] tracking-[0.2em] uppercase text-[#5C5248]">
                  {pick(contracting.payment.final.label, lang)}
                </div>
                <div className="text-[#2C2621] font-semibold">{pick(contracting.payment.final.value, lang)}</div>
              </div>
            </div>
          </div>

          {/* Cancelación */}
          <div className="bg-[#FDFBF7] p-7 md:p-9">
            <X className="w-5 h-5 text-[#C16542] mb-4" strokeWidth={1.5} />
            <h4 className="font-serif-x text-xl md:text-2xl text-[#2C2621] mb-3">
              {pick(contracting.cancel.title, lang)}
            </h4>
            <ul className="space-y-2.5">
              {contracting.cancel.items.map((it, i) => (
                <li
                  key={pick(it, "es") + i}
                  data-testid={`findeano-cancel-${i}`}
                  className="text-[13px] text-[#5C5248] leading-relaxed flex items-start gap-2"
                >
                  <ChevronRight className="w-3 h-3 text-[#C16542] mt-1.5 flex-shrink-0" strokeWidth={2} />
                  <span>{pick(it, lang)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Contact band
============================================================ */
function ContactBand({ lang }) {
  return (
    <section
      data-testid="findeano-contact-band"
      className="relative bg-[#1A1513] py-24 md:py-32 text-[#FDFBF7] overflow-hidden"
    >
      <EditableImage
        slot="findeano.contact.bg"
        fallback={NEW_YEAR_CONTACT}
        alt=""
        aspectRatio="16/9"
        imgProps={{ loading: "lazy" }}
        className="absolute inset-0 w-full h-full object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1513] via-[#1A1513]/85 to-[#1A1513]/60" />
      <span className="film-grain pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 md:px-12 text-center">
        <span className="overline text-[#D4A373]">{pick(COPY.contact.overline, lang)}</span>
        <h2 className="font-serif-x text-3xl md:text-5xl lg:text-6xl text-[#FDFBF7] mt-4 leading-[1.05]">
          {pick(COPY.contact.title, lang)}
        </h2>
        <p className="mt-6 text-[#FDFBF7]/80 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          {pick(COPY.contact.body, lang)}
        </p>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-10">
          <a
            href={`tel:${CONTACT.phoneRaw}`}
            data-testid="findeano-contact-phone"
            className="xaluca-button group inline-flex items-center gap-3 border border-[#FDFBF7]/40 hover:border-[#D4A373] hover:text-[#D4A373] px-7 py-3.5 text-[12px] tracking-[0.25em] uppercase transition-colors"
          >
            <Phone className="w-4 h-4" strokeWidth={1.6} />
            {CONTACT.phone}
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            data-testid="findeano-contact-email"
            className="xaluca-button group inline-flex items-center gap-3 border border-[#FDFBF7]/40 hover:border-[#D4A373] hover:text-[#D4A373] px-7 py-3.5 text-[12px] tracking-[0.25em] uppercase transition-colors"
          >
            <Mail className="w-4 h-4" strokeWidth={1.6} />
            {CONTACT.email}
          </a>
        </div>

        <p className="mt-12 text-[10px] tracking-[0.25em] uppercase text-[#FDFBF7]/55">
          <span className="text-[#D4A373]">{pick(COPY.contact.hoursLabel, lang)} · </span>
          {pick(COPY.contact.hours, lang)}
        </p>
      </div>
    </section>
  );
}
