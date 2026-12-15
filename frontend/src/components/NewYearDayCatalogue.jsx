import React, { useId, useState } from "react";
import { ArrowUpRight, BookOpen, ChevronDown } from "lucide-react";
import { pick } from "@/contexts/LanguageContext";
import { newYearDayCatalogueFor } from "@/lib/publuuCatalogues";

const COPY = {
  title: { es: "Catálogo del día", en: "Daily brochure", fr: "Brochure du jour" },
  view: { es: "Ver catálogo", en: "View brochure", fr: "Voir la brochure" },
  hide: { es: "Cerrar catálogo", en: "Close brochure", fr: "Fermer la brochure" },
  external: { es: "Abrir en Publuu (nueva pestaña)", en: "Open in Publuu (new tab)", fr: "Ouvrir dans Publuu (nouvel onglet)" },
  language: { es: "En español", en: "Brochure in Spanish", fr: "Brochure en espagnol" },
  day: { es: "Día", en: "Day", fr: "Jour" },
};

export default function NewYearDayCatalogue({ day, number, lang }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const catalogue = newYearDayCatalogueFor(day.id);
  if (!catalogue) return null;

  const dayLabel = `${pick(COPY.day, lang)} ${number}`;
  const title = `${pick(COPY.title, lang)} · ${dayLabel}`;

  return (
    <div data-testid={`findeano-catalogue-${day.id}`}
      className="min-w-0 rounded-xl border border-[#2C2621]/15 bg-[#FDFBF7] [direction:ltr] lg:col-span-12">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 sm:px-5">
        <button type="button" aria-expanded={open} aria-controls={panelId}
          onClick={() => setOpen(current => !current)}
          className="flex min-h-11 items-center gap-2 rounded text-left text-sm font-semibold text-[#2C2621] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#893D23]">
          <BookOpen className="h-4 w-4 shrink-0 text-[#893D23]" aria-hidden="true" />
          {pick(open ? COPY.hide : COPY.view, lang)} · {dayLabel}
          <ChevronDown className={`h-4 w-4 shrink-0 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          <span className="text-[#5C5248]">{pick(COPY.language, lang)}</span>
          <a href={catalogue.url} target="_blank" rel="noopener noreferrer"
            aria-label={`${pick(COPY.external, lang)} · ${dayLabel}`}
            className="inline-flex min-h-11 items-center gap-1.5 rounded font-semibold text-[#893D23] underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
            {pick(COPY.external, lang)} <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div id={panelId} hidden={!open}>
        {open && (
          <iframe src={catalogue.embed} title={`${title} — ${pick(day.title, lang)}`}
            loading="lazy" allow="fullscreen" allowFullScreen
            className="block h-[420px] w-full rounded-b-xl border-0 bg-[#F2EBE1] sm:h-[520px] lg:h-[640px]" />
        )}
      </div>
    </div>
  );
}
