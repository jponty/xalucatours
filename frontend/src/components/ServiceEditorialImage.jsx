import React from "react";
import { pick } from "@/contexts/LanguageContext";
import { matchesEditorialSource } from "@/lib/serviceEditorialPhotos";
import EditableImage, { useImageSlotValue } from "./EditableImage";
import { useSlotId } from "./slotScope";

export default function ServiceEditorialImage({ name, slot, photo, lang, fallback, className = "", ...props }) {
  const scopedSlot = useSlotId(name);
  const saved = useImageSlotValue(photo.focusClass ? (slot || scopedSlot) : null);
  const reviewedSource = photo.editorSource || photo.src;
  const focusReviewedPhoto = photo.focusClass && (photo.editorSource
    ? matchesEditorialSource(saved?.url, reviewedSource)
    : !saved?.url || [reviewedSource, ...photo.supersedes].some(source => matchesEditorialSource(saved.url, source)));

  return <EditableImage {...props} name={name} slot={slot} fallback={photo.src || fallback}
    supersedes={photo.supersedes} alt=""
    describeSource={src => matchesEditorialSource(src, reviewedSource) ? pick(photo.alt, lang) : undefined}
    className={`${className}${focusReviewedPhoto ? ` ${photo.focusClass}` : ""}`} />;
}
