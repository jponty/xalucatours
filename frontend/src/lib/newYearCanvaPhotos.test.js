import fs from "fs";
import path from "path";
import { FIN_DE_ANO_ITINERARY } from "./programs/finDeAno2026";
import { newYearDefaultGallery, newYearPhotoCaption } from "./newYearPhotos";

const photoDirectory = "/gallery-photos/findeano2026-canva/";
const editorPhoto = "/api/files/editor/fin-de-ano.webp";
const languages = ["es", "en", "fr"];

test("each of the six stages appends two distinct Canva photos without replacing the lead or an editor photo", () => {
  const allPhotos = new Set();
  for (const [index, day] of FIN_DE_ANO_ITINERARY.entries()) {
    const slides = newYearDefaultGallery(day, { url: editorPhoto }).map(({ url }) => url);
    const added = slides.slice(-2);
    const prefix = `${photoDirectory}0${index + 1}-`;
    expect(slides.slice(0, 2)).toEqual([day.image, editorPhoto]);
    expect(slides.filter((url) => url.startsWith(photoDirectory))).toEqual(added);
    for (const url of added) {
      expect(url.startsWith(prefix)).toBe(true);
      expect(url.endsWith(".webp")).toBe(true);
      const contents = fs.readFileSync(path.join(__dirname, "../../public", url));
      expect(contents.toString("ascii", 0, 4)).toBe("RIFF");
      expect(contents.toString("ascii", 8, 12)).toBe("WEBP");
      expect(contents.length).toBeLessThanOrEqual(170 * 1024);
      const captions = languages.map((lang) => newYearPhotoCaption(url, lang));
      captions.forEach((caption) => expect(caption).toMatch(/\S/));
      expect(new Set(captions).size).toBe(languages.length);
      allPhotos.add(url);
    }
    const cleared = newYearDefaultGallery(day, { cleared: true }).map(({ url }) => url);
    expect(cleared).not.toContain(day.image);
    expect(cleared.slice(-2)).toEqual(added);
  }
  expect(allPhotos.size).toBe(12);
});
