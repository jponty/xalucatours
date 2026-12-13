import { galleryPhotoIdentity } from "./galleryPhotoIdentity";
import { correctSixNightDayGallery, sixNightDayPhotoCopy, SIX_NIGHT_DAY_KEYS as keys } from "./sixNightDayPhotos";

const manifest = require("../../public/supabase-images.json");
const original = (key) => manifest.galleries.find((g) => g.key === key).images;
const display = (key) => correctSixNightDayGallery(key, original(key));
const assess = (list) => list.map(({ url }) => galleryPhotoIdentity(url));

test("removes Oman from both affected days and separates the copied desert and Atlas galleries", () => {
  const atlas = display(keys.atlas);
  const erg = display(keys.erg);
  expect(atlas.map(({ url }) => url.split("/").at(-1))).toEqual([
    "boutaghrar-village.jpg", "pexels_28804535_91cddd0a.jpg", "todra-gorge-road.jpg",
  ]);
  expect(erg[0].url).toContain("4b75b467f54b4d2d842cb5b7921eeaea.webp");
  expect(erg.slice(1)).toEqual(original(keys.erg).slice(1));
  expect(assess(atlas).filter((id) => assess(erg).includes(id))).toEqual([]);
  expect([...atlas, ...erg].some(({ url }) => url.includes("12IHVEFRacQ"))).toBe(false);
  expect(original(keys.atlas)[0].url).toContain("12IHVEFRacQ");
});

test("retains the Todra editor photo on the Todra day and replaces it only on the M’Goun day", () => {
  expect(display(keys.todra)).toBe(original(keys.todra));
  expect(display(keys.mgoun)[0].url).toBe("/gallery-photos/mgoun-canyon.jpg");
  expect(display(keys.mgoun).slice(1)).toEqual(original(keys.mgoun).slice(1));
  for (const key of [keys.todra, keys.mgoun]) {
    const alt = sixNightDayPhotoCopy(key, display(key)[0].url).alt;
    expect(new Set(Object.values(alt)).size).toBe(3);
  }
});

test("splits the original ten Marrakech/Atlas photos without losing editor files", () => {
  const arrival = display(keys.arrival);
  const crossing = display(keys.crossing);
  expect(arrival).toEqual(original(keys.arrival).slice(0, 4));
  expect(crossing[0].url).toBe("/gallery-photos/tizi-ntichka-road.jpg");
  expect(crossing.slice(1)).toEqual(original(keys.crossing).slice(4));
  expect(assess(arrival).filter((id) => assess(crossing).includes(id))).toEqual([]);
  for (const [key, photos] of [[keys.arrival, arrival], [keys.crossing, crossing]]) {
    for (const { url } of photos) expect(new Set(Object.values(sixNightDayPhotoCopy(key, url).alt)).size).toBe(3);
  }
});

test("keeps later selections with their own metadata, empty galleries and unrelated days intact", () => {
  const newPhoto = Object.freeze({ url: "https://editor.example/own.jpg", alt_i18n: { fr: "Texte de l’éditeur" } });
  const newGallery = Object.freeze([newPhoto, ...original(keys.atlas)]);
  expect(correctSixNightDayGallery(keys.atlas, newGallery)[0]).toBe(newPhoto);
  expect(correctSixNightDayGallery("another.day", newGallery)).toBe(newGallery);
  expect(correctSixNightDayGallery(keys.atlas, null)).toBeNull();
  expect(correctSixNightDayGallery(keys.crossing, [])).toEqual([]);
  expect(sixNightDayPhotoCopy(keys.atlas, newPhoto.url)).toBeUndefined();
});
