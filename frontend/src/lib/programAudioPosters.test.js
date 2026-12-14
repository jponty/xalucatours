import fs from "fs";
import path from "path";
import { galleryPhotoIdentity } from "./galleryPhotoIdentity";
import { programAudioGuideForRoute } from "./programAudioGuides";
import { LEGACY_AUDIO_POSTERS, PROGRAM_AUDIO_POSTERS } from "./programAudioPosters";
import { ROUTES } from "./routes";
import { TRIP_PROGRAMS } from "./tripPrograms";
import { isVerifiedPlacePhotoActive } from "./verifiedPlacePhotos";

const routeIds = Object.keys(ROUTES).filter((id) => programAudioGuideForRoute(id, "es"));
const normalize = (text) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

test("every published audio guide has a curated poster, with no assignments to inactive routes", () => {
  expect(Object.keys(PROGRAM_AUDIO_POSTERS).sort()).toEqual([...routeIds].sort());
  expect(new Set(Object.values(PROGRAM_AUDIO_POSTERS).map(({ src }) => galleryPhotoIdentity(src))).size)
    .toBe(routeIds.length);
});

test.each(routeIds)("%s has a sourced photo of a place included in the itinerary", (id) => {
  const photo = PROGRAM_AUDIO_POSTERS[id];
  const route = TRIP_PROGRAMS[id].program.days.map((day) => day.title.es).join(" ");
  expect(normalize(route)).toContain(normalize(photo.place));
  ["es", "en", "fr"].forEach((lang) => expect(photo.alt[lang]).toMatch(/\S/));
  expect(photo.credit.source).toMatch(/^https:\/\//);
  expect(photo.credit.licenseUrl).toMatch(/^https:\/\//);
  if (photo.src.startsWith("/")) {
    expect(fs.existsSync(path.resolve(__dirname, "../../public", photo.src.slice(1)))).toBe(true);
  } else {
    const id = photo.src.match(/images\.pexels\.com\/photos\/(\d+)/)?.[1];
    expect(id).toBeTruthy();
    expect(photo.credit.source).toMatch(new RegExp(`-${id}/$`));
  }
});

test("the old code poster and its mirrored Supabase image are retired, but editor photos and clears still win", () => {
  const photo = { ...PROGRAM_AUDIO_POSTERS.tourAtlasDesierto67, supersedes: LEGACY_AUDIO_POSTERS };
  const generic = "https://vcznwmkvphvkpkucciyw.supabase.co/storage/v1/object/public/xaluca/xaluca/library/migrated_808270e280294e75b9ecb6f911eb88e7.webp";
  expect(isVerifiedPlacePhotoActive(photo, undefined)).toBe(true);
  expect(isVerifiedPlacePhotoActive(photo, { url: generic })).toBe(true);
  expect(isVerifiedPlacePhotoActive(photo, { url: LEGACY_AUDIO_POSTERS[0] })).toBe(true);
  expect(isVerifiedPlacePhotoActive(photo, { url: photo.src })).toBe(true);
  expect(isVerifiedPlacePhotoActive(photo, { url: generic, cleared: true })).toBe(false);
  expect(isVerifiedPlacePhotoActive(photo, { url: "/api/files/xaluca/library/editor-selection.webp" })).toBe(false);
});
