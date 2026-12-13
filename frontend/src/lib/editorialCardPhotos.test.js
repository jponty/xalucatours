import fs from "fs";
import path from "path";
import { TEAM_CARD_PHOTOS, MOROCCO_EXPERIENCE_PHOTOS, editorialCardPhotoProps } from "./editorialCardPhotos";

test.each(Object.values({ ...TEAM_CARD_PHOTOS, ...MOROCCO_EXPERIENCE_PHOTOS }))("editorial photo $src only supplies its own localized alt", (photo) => {
  const previous = "https://editor.example/old.webp";
  const props = editorialCardPhotoProps(photo, previous);
  expect(props.fallback).toBeTruthy();
  expect(props.supersedes).toEqual([previous]);
  expect(props.describeSource("https://editor.example/selected.webp", "fr")).toBeUndefined();
  for (const lang of ["es", "en", "fr"]) {
    expect(props.describeSource(photo.src, lang)).toBe(photo.alt[lang]);
    expect(photo.alt[lang]).toBeTruthy();
  }
});

test("the official photo of the hammam is bundled locally", () => {
  const photo = MOROCCO_EXPERIENCE_PHOTOS.hammam;
  const bytes = fs.readFileSync(path.join(__dirname, "../../public", photo.src));
  expect(bytes.subarray(0, 3).toString("hex")).toBe("ffd8ff");
  expect(photo.source).toContain("xaluca.com/es/kasbahhotelxaluca/");
});
