import fs from "fs";
import path from "path";
import { VERIFIED_PLACE_PHOTOS, isVerifiedPlacePhotoActive } from "./verifiedPlacePhotos";
import { buildRouteGalleryCells } from "./routeLandmarks";
import { deriveDayPlaces } from "./dayPlaceGazetteer";
import { DAY_ATLAS_MGOUN } from "./programData";

const photos = Object.entries(VERIFIED_PLACE_PHOTOS);
const snapshot = require("../../public/supabase-images.json");

test("the nine retired POI placements have distinct bundled, credited and localized replacements", () => {
  expect(photos).toHaveLength(9);
  expect(new Set(photos.map(([, photo]) => photo.src)).size).toBe(9);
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
    expect(snapshotSlot?.url).toBeTruthy();
    expect(isVerifiedPlacePhotoActive(photo, snapshotSlot)).toBe(true);
    expect(isVerifiedPlacePhotoActive(photo, { url: photo.supersedes[0] + "?w=960" })).toBe(true);
    expect(isVerifiedPlacePhotoActive(photo, { url: photo.src })).toBe(true);
    expect(isVerifiedPlacePhotoActive(photo, { url: photo.src, cleared: true })).toBe(false);
    expect(isVerifiedPlacePhotoActive(photo, { url: "/api/files/xaluca/library/new-editor-photo.webp" })).toBe(false);
  }
});

test("does not retire the same photo where it still belongs, or replace unrelated editor selections", () => {
  for (const slot of [
    "poi.valle-dades.gallery.2",
    "poi.medina-fez.gallery.0",
    "poi.medina-fez.gallery.1",
    "poi.gargantas-mgoun.gallery.1",
    "poi.gargantas-mgoun.gallery.2",
    "poi.heri-es-souani.gallery.2",
  ]) {
    expect(VERIFIED_PLACE_PHOTOS[slot]).toBeUndefined();
  }
});

test.each(["es", "en", "fr"])("the M’Goun Gorge is the same map point and gallery slot in %s", (lang) => {
  expect(deriveDayPlaces(DAY_ATLAS_MGOUN, lang).map(({ id }) => id)).toContain("gargantas-mgoun");
  expect(buildRouteGalleryCells([DAY_ATLAS_MGOUN], lang).map(({ slot }) => slot)).toContain("poi.gargantas-mgoun.gallery.0");
  const typographicDay = { ...DAY_ATLAS_MGOUN, body: DAY_ATLAS_MGOUN.chronologySummary };
  expect(deriveDayPlaces(typographicDay, lang).map(({ id }) => id)).toContain("gargantas-mgoun");
});
