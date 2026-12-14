import React from "react";
import { pick } from "@/contexts/LanguageContext";
import EditableImage, { useImageSlotValue } from "./EditableImage";
import { TRAVEL_GUIDE_PHOTOS, VERIFIED_EDITOR_PHOTO_COPY, VERIFIED_PLACE_PHOTOS, isVerifiedPlacePhotoActive } from "@/lib/verifiedPlacePhotos";
import { galleryPhotoIdentity } from "@/lib/galleryPhotoIdentity";
import { ADVENTURE_SLOT_PHOTOS } from "@/lib/adventurePhotos";

const RESIZED = { es: "versión reducida", en: "resized", fr: "version redimensionnée" };

export function useVerifiedPlacePhoto(slot, lang) {
  const fallbackPhoto = VERIFIED_PLACE_PHOTOS[slot] || TRAVEL_GUIDE_PHOTOS[slot] || ADVENTURE_SLOT_PHOTOS[slot];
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

export function GuidePhotoFigure({ slot, lang, fallback, alt, frameClassName, children, ...imageProps }) {
  const photo = useVerifiedPlacePhoto(slot, lang);
  return (
    <figure className="m-0">
      <div className={frameClassName}>
        <EditableImage {...imageProps} slot={slot} fallback={photo?.fallback || fallback}
          supersedes={photo?.supersedes} describeSource={photo?.describeSource} alt={photo?.alt ?? alt} />
        {children}
      </div>
      {photo?.caption && (
        <figcaption className="border-b border-[#2C2621]/10 px-3 py-2 text-xs leading-snug text-[#5C5248]" data-testid="verified-place-photo-caption">
          <p>{photo.caption}</p>
          <VerifiedPlacePhotoCredit credit={photo.credit} lang={lang} />
        </figcaption>
      )}
    </figure>
  );
}
