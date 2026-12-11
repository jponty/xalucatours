import { getTripPostcards } from "./programPostcards";
import { ROUTES } from "./routes";
import { TRIP_PROGRAMS } from "./tripPrograms";
import { deriveDayPlaces } from "./dayPlaceGazetteer";
import { buildRouteGalleryCells } from "./routeLandmarks";
import { distinctGalleryPhotos } from "./galleryPhotoIdentity";
import { granSurDayPhotoCopy, granSurDayPhotoIdentity } from "./granSurDayPhotos";
import { SIDIALI_LAKE_PHOTOS } from "./verifiedPlacePhotos";

const manifest = require("../../public/supabase-images.json");
const audited = [
  ["viajes.gransur.fez_sidiali_ouarzazate.programa_7n_8d.day.6.frz910-d6", 7],
  ["viajes.gransur.marrakech_sidiali_fez.programa_7n_8d.day.8.msf78-d8", 8],
  ["viajes.gransur.tanger-rak.programa_8n_9d.day.2.trk89-d2", 8],
];

test.each(audited)("only the confirmed duplicate is hidden in %s", (key, removedIndex) => {
  const { images } = manifest.galleries.find((g) => g.key === key);
  const select = (list, gallery) => distinctGalleryPhotos(list, (im) => im.url, (url) => granSurDayPhotoIdentity(gallery, url));
  expect(images).toHaveLength(10);
  expect(select(images, key)).toEqual(images.filter((_, i) => i !== removedIndex));
  expect(select(images, "different.gallery")).toEqual(images);
  expect(granSurDayPhotoCopy(key, "/api/files/xaluca/library/new-editor-photo.jpg")).toBeNull();
  for (const { url } of images) {
    const copy = granSurDayPhotoCopy(key, url);
    const viaCdn = url.replace(/^.*\/storage\/v1\/object\/public\/xaluca\//, "https://xalucatours-media.b-cdn.net/") + "?width=320&format=avif";
    expect(granSurDayPhotoCopy(key, viaCdn)).toEqual(copy);
    for (const lang of ["es", "en", "fr"]) {
      expect(copy.caption[lang]).toBeTruthy();
      expect(copy.alt[lang]).toBeTruthy();
      expect(copy.alt[lang]).not.toBe(copy.caption[lang]);
    }
  }
});

const lakePostcardRoutes = [
  "tourFezSidialiOzz56", "tourFezSidialiOzz67", "tourFezSidialiOzz78",
  "tourOzzSidialiFez56", "tourOzzSidialiFez67", "tourOzzSidialiFez78",
];
test("only the six Ouarzazate routes use the lake postcard instead of the pass", () => {
  const original = getTripPostcards("tourMarrakechFez67");
  expect(original[0].stamp_caption.es).toContain("Tichka");
  for (const id of lakePostcardRoutes) {
    const postcards = getTripPostcards(id);
    expect(postcards[0].stamp).toBe(SIDIALI_LAKE_PHOTOS[0].src);
    expect(postcards[0].stamp_alt).toBe(SIDIALI_LAKE_PHOTOS[0].alt);
    expect(postcards[0].stamp_credit).toBe(SIDIALI_LAKE_PHOTOS[0].credit);
    expect(postcards.slice(1)).toEqual(original.slice(1));
  }
});

test.each(["es", "en", "fr"])("the 12 named Gran Sur lake circuits share the 3 editor slots in %s", (lang) => {
  const routes = Object.entries(TRIP_PROGRAMS).filter(([id]) => /^viajes\/gransur\/[^/]*sidiali/.test(ROUTES[id]?.es));
  expect(routes).toHaveLength(12);
  for (const [, { program }] of routes) {
    const daysWithLake = program.days.filter((day) => deriveDayPlaces(day, lang).some(({ id }) => id === "sidiali"));
    expect(daysWithLake.length).toBeGreaterThan(0);
    expect(buildRouteGalleryCells(program.days, lang).filter(({ slot }) => slot.startsWith("poi.sidiali.gallery.")))
      .toEqual(SIDIALI_LAKE_PHOTOS.map(({ src }, i) => expect.objectContaining({ slot: `poi.sidiali.gallery.${i}`, src })));
  }
});
