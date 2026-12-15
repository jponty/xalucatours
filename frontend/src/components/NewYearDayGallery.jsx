import React, { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Images } from "lucide-react";
import { useEditMode } from "@/contexts/EditModeContext";
import { pick } from "@/contexts/LanguageContext";
import { useSlotId } from "@/components/slotScope";
import { useImageSlotValue } from "@/components/EditableImage";
import { DayGalleryEditor } from "@/components/DayGalleryEditor";
import { Img } from "@/components/Img";
import CardBrandOverlay from "@/components/CardBrandOverlay";
import { HALF_PAGE_SIZES } from "@/lib/imageDeliveryPilot";
import { dayGallerySegment, resolveGalleryUrl, setDayGalleryLocal, useDayGallery } from "@/lib/dayGalleryStore";
import { distinctGalleryPhotos, galleryPhotoIdentity } from "@/lib/galleryPhotoIdentity";
import { newYearDefaultGallery, newYearPhotoCaption, newYearPhotoSlot } from "@/lib/newYearPhotos";

const LABELS = {
  es: { gallery: "Fotos de la etapa", prev: "Foto anterior", next: "Foto siguiente", edit: "Editar galería", photo: "Foto", of: "de" },
  en: { gallery: "Photos from this day", prev: "Previous photo", next: "Next photo", edit: "Edit gallery", photo: "Photo", of: "of" },
  fr: { gallery: "Photos de l’étape", prev: "Photo précédente", next: "Photo suivante", edit: "Modifier la galerie", photo: "Photo", of: "sur" },
};

const arrowClass = "absolute top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/65 bg-[#1A1513]/80 text-white transition-colors hover:bg-[#1A1513] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function NewYearDayGallery({ day, index, lang }) {
  const { imageEditMode } = useEditMode();
  const t = LABELS[lang] || LABELS.es;
  const saved = useImageSlotValue(newYearPhotoSlot(day.id));
  const key = useSlotId(dayGallerySegment(index + 1, day.id));
  const managed = useDayGallery(key, { includeEmpty: true });
  const initial = useMemo(() => managed ?? newYearDefaultGallery(day, saved), [day, managed, saved]);
  const slides = useMemo(() => distinctGalleryPhotos(initial, (image) => image?.url), [initial]);
  const [selected, select] = useState(null);
  const [editOpen, setEditOpen] = useState(false);
  const active = Math.max(0, slides.findIndex((image) => image.url === selected));
  const image = slides[active];
  const title = pick(day.title, lang);
  const hasControls = slides.length > 1;
  const src = resolveGalleryUrl(image?.url);
  const knownCaption = newYearPhotoCaption(src, lang);
  const legacyAlt = src && galleryPhotoIdentity(image.url) === galleryPhotoIdentity(saved?.url) ? saved?.alt_i18n?.[lang] : null;
  // Library additions sometimes use a filename where an editor has not
  // supplied a description. Don't display that filename as a visible caption.
  const altText = legacyAlt || image?.alt;
  const authored = typeof altText === "string" ? altText.trim() : "";
  const description = authored && !/\.(avif|gif|heic|jpe?g|png|tiff?|webp)$/i.test(authored) ? authored : null;
  const caption = knownCaption || description;

  const step = (direction) => select(slides[(active + direction + slides.length) % slides.length].url);
  const onKeyDown = (event) => {
    if (!hasControls || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    event.preventDefault();
    step(event.key === "ArrowLeft" ? -1 : 1);
  };
  if (!image && !imageEditMode) return null;

  return (
    <figure className="min-w-0 lg:col-span-6 [direction:ltr]" data-testid={`findeano-gallery-${day.id}`}>
      {image && <>
        <div className="relative isolate aspect-[4/3] overflow-hidden bg-[#2C2621]"
          role="group" aria-label={`${t.gallery} · ${title}`} onKeyDown={onKeyDown} data-edit-allow="true">
          <Img key={src} src={src} alt={description || knownCaption || ""}
            sizes={HALF_PAGE_SIZES}
            className="absolute inset-0 h-full w-full object-cover" />
          <CardBrandOverlay testid={`findeano-gallery-${day.id}`} showBubble={false} />
          {hasControls && <>
            <button type="button" className={`${arrowClass} left-2 sm:left-4`} aria-label={t.prev}
              onClick={() => step(-1)}><ChevronLeft aria-hidden="true" className="size-6" /></button>
            <button type="button" className={`${arrowClass} right-2 sm:right-4`} aria-label={t.next}
              onClick={() => step(1)}><ChevronRight aria-hidden="true" className="size-6" /></button>
          </>}
        </div>
        <figcaption className="mt-2 flex items-start justify-between gap-3 text-sm leading-snug text-[#5C5248]" aria-live="polite">
          <span>{caption}</span>
          {hasControls && <span className="shrink-0 tabular-nums"><span className="sr-only">{t.photo} </span>{active + 1}<span aria-hidden="true"> / </span><span className="sr-only"> {t.of} </span>{slides.length}</span>}
        </figcaption>
      </>}
      {imageEditMode && <div className="mt-3">
        <button type="button" className="inline-flex items-center gap-2 border border-[#2C2621]/30 px-3 py-2 text-sm text-[#2C2621]"
          data-edit-allow="true" aria-expanded={editOpen} onClick={() => setEditOpen(!editOpen)}>
          <Images aria-hidden="true" className="size-4" /> {t.edit}
        </button>
        {editOpen && <div className="mt-3 bg-[#1A1513] p-3" data-edit-allow="true">
          <DayGalleryEditor galleryKey={key} dayNum={index + 1} dayTitle={title} dayBody={pick(day.body, lang)}
            initial={initial} onSaved={setDayGalleryLocal} />
        </div>}
      </div>}
    </figure>
  );
}
