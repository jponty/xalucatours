import { newYearDefaultGallery, newYearPhotoDetail, newYearPhotoCaption } from "./newYearPhotos";
import { NEW_YEAR_ITINERARY_PHOTOS } from "./newYearItineraryPhotos";
import { FIN_DE_ANO_ITINERARY } from "./programs/finDeAno2026";
import { galleryPhotoIdentity } from "./galleryPhotoIdentity";

test("each day gains two distinct photos without replacing the lead or the saved editor image", () => {
  const editor = { url: "https://example.test/editor-selection.jpg" };
  expect(Object.keys(NEW_YEAR_ITINERARY_PHOTOS)).toEqual(FIN_DE_ANO_ITINERARY.map(day => day.id));
  const additions = Object.values(NEW_YEAR_ITINERARY_PHOTOS).flat().map(photo => galleryPhotoIdentity(photo.src));
  expect(new Set(additions).size).toBe(12);
  for (const day of FIN_DE_ANO_ITINERARY) {
    const additionsForDay = NEW_YEAR_ITINERARY_PHOTOS[day.id];
    const defaultList = newYearDefaultGallery(day, editor).map(photo => photo.url);
    expect(defaultList.slice(0, 2)).toEqual([day.image, editor.url]);
    expect(defaultList.slice(-2)).toEqual(additionsForDay.map(photo => photo.src));
    const clearedList = newYearDefaultGallery(day, { ...editor, cleared: true }).map(photo => photo.url);
    expect(clearedList).not.toContain(day.image);
    expect(clearedList).not.toContain(editor.url);
    for (const photo of additionsForDay) {
      expect(newYearPhotoDetail(photo.src)).toBe(photo);
      for (const lang of ["es", "en", "fr"]) {
        expect(newYearPhotoCaption(photo.src, lang)).toBe(photo.caption[lang]);
        expect(photo.caption[lang]).toBeTruthy();
        expect(photo.alt[lang]).toBeTruthy();
      }
    }
  }
});
