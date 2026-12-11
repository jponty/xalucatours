import React from "react";
import { pick } from "@/contexts/LanguageContext";
import { useImageSlotValue } from "./EditableImage";
import { VERIFIED_EDITOR_PHOTO_COPY, VERIFIED_PLACE_PHOTOS, isVerifiedPlacePhotoActive } from "@/lib/verifiedPlacePhotos";
import { galleryPhotoIdentity } from "@/lib/galleryPhotoIdentity";
import { ADVENTURE_SLOT_PHOTOS } from "@/lib/adventurePhotos";

const RESIZED = { es: "versión reducida", en: "resized", fr: "version redimensionnée" };

export function useVerifiedPlacePhoto(slot, lang) {
  const fallbackPhoto = VERIFIED_PLACE_PHOTOS[slot] || ADVENTURE_SLOT_PHOTOS[slot];
  const editorPhoto = VERIFIED_EDITOR_PHOTO_COPY[slot];
  const saved = useImageSlotValue(fallbackPhoto || editorPhoto ? slot : null);
  const photo = isVerifiedPlacePhotoActive(editorPhoto, saved) ? editorPhoto : fallbackPhoto || editorPhoto;
  if (!photo) return null;
  const active = isVerifiedPlacePhotoActive(photo, saved);
  const alt = pick(photo.alt, lang);
  const describedSource = galleryPhotoIdentity(photo.src || photo.editorSource);
  return {
    fallback: photo.src,
    supersedes: photo.supersedes,
    alt: active && !photo.editorSource ? alt : null,
    caption: active ? pick(photo.caption, lang) : null,
    credit: active ? photo.credit : null,
    describeSource: (src) => galleryPhotoIdentity(src) === describedSource ? alt : undefined,
  };
}

export function VerifiedPlacePhotoCredit({ credit, lang }) {
  if (!credit) return null;
  return (
    <span className="block text-[11px] leading-snug opacity-90" data-testid="verified-place-photo-credit">
      <a href={credit.source} className="underline underline-offset-2">{credit.author}</a>
      {" · "}
      <a href={credit.licenseUrl} className="underline underline-offset-2">{credit.license}</a>
      {" · "}
      {pick(RESIZED, lang)}
    </span>
  );
}
