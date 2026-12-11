import fs from "fs";
import path from "path";
import { VERIFIED_EDITOR_PHOTO_COPY, VERIFIED_PLACE_PHOTOS, isVerifiedPlacePhotoActive } from "./verifiedPlacePhotos";
import { buildRouteGalleryCells } from "./routeLandmarks";
import { deriveDayPlaces } from "./dayPlaceGazetteer";
import { DAY_ATLAS_MGOUN, PROGRAM_AD_45, PROGRAM_AD_56, PROGRAM_AD_67 } from "./programData";

const photos = Object.entries(VERIFIED_PLACE_PHOTOS);
const snapshot = require("../../public/supabase-images.json");

test("the reviewed gallery and guide images have distinct bundled, credited and localized replacements", () => {
  expect(photos).toHaveLength(23);
  expect(new Set(photos.map(([, photo]) => photo.src)).size).toBe(photos.length);
  for (const [slot, photo] of photos) {
    expect(photo.credit.author).toBeTruthy();
    expect(photo.credit.source).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    expect(photo.credit.licenseUrl).toMatch(/^https:\/\/creativecommons\.org\//);
    expect(fs.statSync(path.join(__dirname, "../../public", photo.src)).size).toBeGreaterThan(1000);
    for (const lang of ["es", "en", "fr"]) {
      expect(photo.alt[lang]).toBeTruthy();
      expect(photo.caption[lang]).toBeTruthy();
      expect(photo.alt[lang]).not.toBe(photo.caption[lang]);
    }

    const snapshotSlot = snapshot.slots.find(({ slot_id }) => slot_id === slot);
    if (photo.supersedes.length) {
      expect(snapshotSlot?.url).toBeTruthy();
      expect(isVerifiedPlacePhotoActive(photo, snapshotSlot)).toBe(true);
      expect(isVerifiedPlacePhotoActive(photo, { url: photo.supersedes[0] + "?w=960" })).toBe(true);
    } else if (snapshotSlot?.url) {
      expect(isVerifiedPlacePhotoActive(photo, snapshotSlot)).toBe(false);
      expect(isVerifiedPlacePhotoActive(VERIFIED_EDITOR_PHOTO_COPY[slot], snapshotSlot)).toBe(true);
    }
    expect(isVerifiedPlacePhotoActive(photo, null)).toBe(true);
    expect(isVerifiedPlacePhotoActive(photo, { url: photo.src })).toBe(true);
    expect(isVerifiedPlacePhotoActive(photo, { url: photo.src, cleared: true })).toBe(false);
    expect(isVerifiedPlacePhotoActive(photo, { url: "/api/files/xaluca/library/new-editor-photo.webp" })).toBe(false);
  }
});

test.each(Object.entries(VERIFIED_EDITOR_PHOTO_COPY))(
  "new photo copy for %s does not override the editor's saved, replaced or cleared image",
  (slot, photo) => {
    const snapshotSlot = snapshot.slots.find(({ slot_id }) => slot_id === slot);
    expect(photo.src).toBeUndefined();
    expect(photo.supersedes).toBeUndefined();
    expect(VERIFIED_PLACE_PHOTOS[slot]?.supersedes || []).toEqual([]);
    expect(isVerifiedPlacePhotoActive(photo, snapshotSlot)).toBe(true);
    expect(isVerifiedPlacePhotoActive(photo, { url: photo.editorSource + "?width=960" })).toBe(true);
    expect(isVerifiedPlacePhotoActive(photo, { ...snapshotSlot, cleared: true })).toBe(false);
    expect(isVerifiedPlacePhotoActive(photo, null)).toBe(false);
    expect(isVerifiedPlacePhotoActive(photo, { url: "/api/files/xaluca/library/new-editor-photo.webp" })).toBe(false);
    for (const lang of ["es", "en", "fr"]) {
      expect(photo.alt[lang]).toBeTruthy();
      expect(photo.caption[lang]).toBeTruthy();
      expect(photo.alt[lang]).not.toBe(photo.caption[lang]);
    }
  },
);

test.each(["es", "en", "fr"])("the three Atlas–Desert itineraries share the verified gallery slots in %s", (lang) => {
  const slots = [
    "landmark.khettaras.gallery.0", "landmark.khettaras.gallery.1", "landmark.khettaras.gallery.2",
    "landmark.errachidia-airport.gallery.0", "landmark.errachidia-airport.gallery.1", "landmark.errachidia-airport.gallery.2",
  ];
  for (const program of [PROGRAM_AD_45, PROGRAM_AD_56, PROGRAM_AD_67]) {
    const cells = buildRouteGalleryCells(program.days, lang).map(({ slot }) => slot);
    expect(cells.filter((slot) => slots.includes(slot))).toHaveLength(slots.length);
    expect(cells).toEqual(expect.arrayContaining(slots));
  }
});

test("does not retire the same photo where it still belongs, or replace unrelated editor selections", () => {
  for (const slot of [
    "poi.valle-dades.gallery.2",
    "poi.medina-fez.gallery.0",
    "poi.medina-fez.gallery.1",
    "poi.gargantas-mgoun.gallery.1",
    "poi.gargantas-mgoun.gallery.2",
    "poi.errachidia.gallery.2",
    "poi.boutaghrar.gallery.0",
    "poi.boutaghrar.gallery.2",
    "poi.atlas.gallery.2",
  ]) {
    expect(VERIFIED_PLACE_PHOTOS[slot]).toBeUndefined();
  }
});

test("the shared palm-grove image is replaced by a distinct verified view in each affected slot", () => {
  const slots = [
    "poi.errachidia.gallery.1",
    "poi.boutaghrar.gallery.1",
    "que-ver-en-Marruecos.destinations.atlas.imlil.image",
  ];
  const replacements = slots.map((slot) => VERIFIED_PLACE_PHOTOS[slot]);
  expect(new Set(replacements.map((photo) => photo.src)).size).toBe(3);
  expect(new Set(replacements.map((photo) => photo.supersedes[0])).size).toBe(1);
  expect(replacements.every((photo) => !isVerifiedPlacePhotoActive(photo, {
    url: "/api/files/xaluca/library/verified-new-editor-selection.jpg",
    alt_i18n: { es: "Texto del editor", en: "Editor’s text", fr: "Texte éditorial" },
  }))).toBe(true);
});

test.each(["es", "en", "fr"])("the M’Goun Gorge is the same map point and gallery slot in %s", (lang) => {
  expect(deriveDayPlaces(DAY_ATLAS_MGOUN, lang).map(({ id }) => id)).toContain("gargantas-mgoun");
  expect(buildRouteGalleryCells([DAY_ATLAS_MGOUN], lang).map(({ slot }) => slot)).toContain("poi.gargantas-mgoun.gallery.0");
  const typographicDay = { ...DAY_ATLAS_MGOUN, body: DAY_ATLAS_MGOUN.chronologySummary };
  expect(deriveDayPlaces(typographicDay, lang).map(({ id }) => id)).toContain("gargantas-mgoun");
});
