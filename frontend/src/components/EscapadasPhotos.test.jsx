import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import fs from "fs";
import path from "path";
import TripPostcards from "./TripPostcards";
import SectionGallery from "./SectionGallery";
import IMG from "@/lib/imageBank";
import { MOROCCO_PHOTOS } from "@/lib/moroccoPhotos";
import { getTripPostcards } from "@/lib/programPostcards";
import { PROGRAM_ESCAPADA_RAK_AGAFAY_34 } from "@/lib/programs/escapadaRakAgafay34";
import { buildRouteGalleryCells } from "@/lib/routeLandmarks";
import { ESCAPADAS_POSTCARD_PHOTOS, VERIFIED_EDITOR_PHOTO_COPY, VERIFIED_PLACE_PHOTOS, isVerifiedPlacePhotoActive } from "@/lib/verifiedPlacePhotos";
import { ESCAPADAS_GALLERIES, SUR_GALLERIES } from "@/lib/sectionGalleries";

let mockLanguage = "es";
const mockSlots = new Map();
jest.mock("./EditableImage", () => ({
  __esModule: true,
  default: ({ fallback, slot, alt }) => <img src={mockSlots.get(slot)?.url || fallback} alt={mockSlots.get(slot)?.alt_i18n?.[mockLanguage] || alt} />,
  useImageSlotValue: (slot) => mockSlots.get(slot),
}));
jest.mock("@/contexts/LanguageContext", () => ({
  pick: (value, lang) => value?.[lang] || value?.es,
  useLanguage: () => ({ lang: mockLanguage }),
}));
jest.mock("./ImageContactBubble", () => () => null);

const photos = ESCAPADAS_POSTCARD_PHOTOS;
const reviewed = [
  ...["tourEscapadaFez23", "tourEscapadaFez34", "tourEscapadaFezSidiali34", "tourEscapadaFezSidiali45"]
    .map((id) => [id, [[0, photos.fezGate], [1, photos.fezChouara], [2, photos.fezSunset]]]),
  ["tourEscapadaRakAgafay34", [[0, photos.agafay], [2, photos.agafayCamp]]],
  ["tourEscapadaAtlas34", [[2, photos.highAtlas]]],
  ["tourEscapadaDesierto34", [[1, photos.ergChebbiCamp]]],
];

test.each(["es", "en", "fr"])("the corrected postcards render a factual caption, descriptive alt and source in %s", (lang) => {
  mockLanguage = lang;
  for (const [routeId, entries] of reviewed) {
    const root = document.createElement("div");
    root.innerHTML = renderToStaticMarkup(<TripPostcards routeId={routeId} />);
    for (const [index, photo] of entries) {
      const card = root.querySelector(`[data-testid="trip-postcard-${index}"]`);
      expect(card.querySelector("img").getAttribute("src")).toBe(photo.src);
      expect(card.querySelector("img").getAttribute("alt")).toBe(photo.alt[lang]);
      expect(photo.alt[lang]).not.toBe(photo.caption[lang]);
      expect(card.textContent).toContain(photo.caption[lang]);
      expect(card.querySelector("[data-testid=verified-place-photo-credit] a").href).toBe(photo.credit.source);
      expect(fs.statSync(path.join(__dirname, "../../public", photo.src)).size).toBeGreaterThan(1000);
    }
  }
});

test("untargeted postcards keep their original images", () => {
  expect(getTripPostcards("tourEscapadaRakAgafay34")[1].stamp).toBe(IMG.medinaPeople);
  expect(getTripPostcards("tourEscapadaAtlas34")[0].stamp).toBe(MOROCCO_PHOTOS.imlil);
  expect(getTripPostcards("tourEscapadaMarrakech23")[2].stamp).toBe(IMG.riadFountain);
});

test.each(["es", "en", "fr"])("regional gallery captions in %s describe only the reviewed photos", (lang) => {
  mockLanguage = lang;
  const galleries = [
    ["escapadas-gallery-alto-atlas", ESCAPADAS_GALLERIES[1], 5],
    ["escapadas-gallery-desierto", ESCAPADAS_GALLERIES[0], 1],
    ["sur-gallery-kasbahs", SUR_GALLERIES[0], 4],
  ];
  const tile = (id, gallery, index) => {
    const root = document.createElement("div");
    root.innerHTML = renderToStaticMarkup(<SectionGallery {...gallery} testid={id} />);
    return root.querySelector(`[data-testid="${id}-image-${index}"]`);
  };
  try {
    for (const [id, gallery, index] of galleries) {
      const { reviewedCopy: copy } = gallery.images[index];
      const slot = `${id}.image.${index}`;
      const url = copy.editorSource.replace("https://xalucatours-media.b-cdn.net", "/api/files");
      mockSlots.set(slot, { url });
      expect(tile(id, gallery, index).textContent).toContain(copy.caption[lang]);
      expect(tile(id, gallery, index).querySelector("img").getAttribute("alt")).toBe(copy.alt[lang]);
      expect(tile(id, gallery, index).querySelector("img").getAttribute("src")).toBe(url);

      const next = { url: "/api/files/xaluca/library/future-editor-photo.jpg", alt_i18n: { [lang]: "Editor photo" } };
      mockSlots.set(slot, next);
      const updated = tile(id, gallery, index);
      expect(updated.textContent).not.toContain(copy.caption[lang]);
      expect(updated.querySelector("img").getAttribute("src")).toBe(next.url);
      expect(updated.querySelector("img").getAttribute("alt")).toBe(next.alt_i18n[lang]);
    }
  } finally {
    mockSlots.clear();
  }
});

test.each(["es", "en", "fr"])("Agafay map and itinerary share the same two verified fallbacks in %s", (lang) => {
  const cells = buildRouteGalleryCells(PROGRAM_ESCAPADA_RAK_AGAFAY_34.days, lang)
    .filter(({ slot }) => slot.startsWith("poi.agafay.gallery."));
  expect(cells).toHaveLength(3);
  for (const { slot, src } of cells.slice(0, 2)) {
    const photo = VERIFIED_PLACE_PHOTOS[slot];
    expect(src).toBe(photo.src);
    expect(photo.caption[lang]).toBeTruthy();
    expect(photo.alt[lang]).toBeTruthy();
    expect(isVerifiedPlacePhotoActive(photo, null)).toBe(true);
    expect(isVerifiedPlacePhotoActive(photo, { url: "/api/files/xaluca/library/new-editor-photo.jpg" })).toBe(false);
    expect(isVerifiedPlacePhotoActive(photo, { cleared: true })).toBe(false);
  }
  const { slot } = cells[2];
  const current = VERIFIED_EDITOR_PHOTO_COPY[slot];
  expect(VERIFIED_PLACE_PHOTOS[slot]).toBeUndefined();
  expect(current.editorSource).toContain("unsplash_jMb3w4jsorA_9fded996");
  expect(current.alt[lang]).toBeTruthy();
  expect(isVerifiedPlacePhotoActive(current, { url: current.editorSource })).toBe(true);
  expect(isVerifiedPlacePhotoActive(current, { url: "/api/files/xaluca/library/new-editor-photo.jpg" })).toBe(false);
});
