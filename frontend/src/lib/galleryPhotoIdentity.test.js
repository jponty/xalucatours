import { distinctGalleryPhotos, galleryPhotoIdentity } from "./galleryPhotoIdentity";
import { MOROCCO_PHOTOS, moroccoPhotoCaption } from "./moroccoPhotos";

test("keeps the first editorial photo and skips empty entries and size variants", () => {
  const first = { url: `${MOROCCO_PHOTOS.todra}?width=400&format=webp`, alt: "Pie original" };
  const second = { url: MOROCCO_PHOTOS.ziz, alt: "Valle del Ziz" };
  const stored = [first, { url: null }, { url: MOROCCO_PHOTOS.todra }, second];
  expect(distinctGalleryPhotos(stored, (photo) => photo.url)).toEqual([first, second]);
  expect(stored).toHaveLength(4);
});

test("the public CDN, backend proxy and original public object identify the same photo", () => {
  const path = "xaluca/library/tea.webp";
  const cdn = `https://media.xalucatours.com/${path}?width=900`;
  expect(galleryPhotoIdentity(cdn)).toBe(galleryPhotoIdentity(`/api/files/${path}?w=320`));
  expect(galleryPhotoIdentity(cdn)).toBe(galleryPhotoIdentity(
    `https://vcznwmkvphvkpkucciyw.supabase.co/storage/v1/object/public/xaluca/${path}`
  ));
});

test("does not collapse different crops or arbitrary third-party parameters", () => {
  const crop = (fp) => `https://images.unsplash.com/photo-1?fit=crop&crop=focalpoint&fp-x=${fp}&w=400`;
  expect(galleryPhotoIdentity(crop(0.3))).not.toBe(galleryPhotoIdentity(crop(0.7)));
  expect(galleryPhotoIdentity("https://example.test/asset?id=1")).not.toBe(galleryPhotoIdentity("https://example.test/asset?id=2"));
});

test("only describes identified sources and localizes the tea without a location", () => {
  expect(["es", "en", "fr"].map((lang) => moroccoPhotoCaption(MOROCCO_PHOTOS.tea, lang)))
    .toEqual(["Té a la menta marroquí", "Moroccan mint tea", "Thé à la menthe marocain"]);
  expect(moroccoPhotoCaption("https://example.test/random-tea.webp", "es")).toBeUndefined();
});
