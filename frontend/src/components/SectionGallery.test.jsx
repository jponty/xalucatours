import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { useLanguage } from "@/contexts/LanguageContext";
import { loadSupabaseImages } from "@/lib/supabaseImages";
import { galleryPhotoIdentity } from "@/lib/galleryPhotoIdentity";
import { ESCAPADAS_GALLERIES, MARRUECOS_GALLERIES, NORTE_GALLERIES, SUR_GALLERIES } from "@/lib/sectionGalleries";
import SectionGallery from "./SectionGallery";

jest.mock("@/contexts/EditModeContext", () => ({ useEditMode: () => ({ editMode: false }) }));
jest.mock("@/contexts/LanguageContext", () => ({ useLanguage: jest.fn(), pick: (value, lang) => value?.[lang] || value?.es }));
jest.mock("@/lib/supabaseImages", () => ({ loadSupabaseImages: jest.fn() }));
jest.mock("react-router-dom", () => ({ useLocation: () => ({ pathname: "/viajes/escapadas" }) }));
jest.mock("./ImageLibraryPicker", () => () => null);
jest.mock("./EditableImageMeta", () => () => null);
jest.mock("./SlotUsagePanel", () => () => null);
jest.mock("./ImageContactBubble", () => () => null);

const placements = [
  ["escapadas-gallery-alto-atlas", ESCAPADAS_GALLERIES[1], 2, "library/pexels_9038209_46ff67ac.webp"],
  ["escapadas-gallery-alto-atlas", ESCAPADAS_GALLERIES[1], 4, "library/pexels_37700545_c213fe92.webp"],
  ["escapadas-gallery-fez", ESCAPADAS_GALLERIES[2], 4, "library/pexels_38112569_e638d0f0.webp"],
  ["escapadas-gallery-marrakech", ESCAPADAS_GALLERIES[3], 2, "library/pexels_15360707_382e0dfb.webp"],
  ["escapadas-gallery-tanger", ESCAPADAS_GALLERIES[4], 0, "library/pexels_2404046_fd0b6c35.webp"],
  ["escapadas-gallery-tanger", ESCAPADAS_GALLERIES[4], 3, "library/migrated_af39b14dee9d4ce4a67758e953ffd77e.webp"],
  ["sur-gallery-kasbahs", SUR_GALLERIES[0], 1, "slots/sur-gallery-kasbahs.image.1/6f2c82c4450a4f7f8c56adbc489fd164.webp"],
  ["sur-gallery-atlas-sahara", SUR_GALLERIES[2], 1, "slots/sur-gallery-atlas-sahara.image.1/17a2d787245649b486cb1d24fa1da10d.webp"],
  ["sur-gallery-atlas-sahara", SUR_GALLERIES[2], 4, "slots/sur-gallery-atlas-sahara.image.4/dfbec50f1cef4f2b83251a7969bf7a39.webp"],
  ["sur-gallery-essaouira", SUR_GALLERIES[3], 5, "library/pexels_34187909_c5ff32cd.webp"],
  ["marruecos-gallery-intro", MARRUECOS_GALLERIES[0], 1, "library/pexels_12117907_b4832f4d.jpg"],
];
const savedUrl = (file) => `/api/files/xaluca/${file}`;
const snapshot = require("../../public/supabase-images.json").slots;
const galleries = Array.from(new Map(placements).entries());
const reviewedMosaics = [
  ["escapadas-gallery-alto-atlas", ESCAPADAS_GALLERIES[1], 0, "library/pexels_7346526_219f2708.webp", "/gallery-photos/imlil-village.jpg"],
  ["escapadas-gallery-alto-atlas", ESCAPADAS_GALLERIES[1], 3, "library/pexels_30227666_c3b1631a.webp", "/gallery-photos/asni-weekly-market.jpg"],
  ["escapadas-gallery-marrakech", ESCAPADAS_GALLERIES[3], 0, "library/pexels_17649841_3e1004fa.webp", null],
  ["escapadas-gallery-marrakech", ESCAPADAS_GALLERIES[3], 5, "library/pexels_30818253_3822f87e.webp", "/gallery-photos/ben-youssef-madrasa-courtyard.jpg"],
  ["norte-gallery-rif", NORTE_GALLERIES[1], 2, "library/bee86b36199549fbbaff5b80ac8fdba4.webp", null],
];
const mosaicId = (id, index) => `${id}.image.${index}`;

test("localizes corrected captions and alt texts without replacing correct live photos", async () => {
  const tg = ESCAPADAS_GALLERIES[4];
  const skoura = SUR_GALLERIES[2].images[4];
  const aitBenHaddou = SUR_GALLERIES[0].images[6];
  const newer = "https://example.test/editor-selection.webp";
  const editorAlt = { es: "Texto nuevo del editor", en: "New editor description", fr: "Nouvelle description du site" };
  loadSupabaseImages.mockResolvedValue({
    slots: [
      ...placements.map(([testid, gallery, index, file]) => ({
        slot_id: `${testid}.image.${index}`,
        url: savedUrl(file),
        alt_i18n: gallery === tg ? { es: "Texto anterior" } : null,
      })),
      ...placements.map(([testid, , index]) => {
        const slot = snapshot.find(({ slot_id }) => slot_id === `${testid}.image.${index}`);
        return { ...slot, slot_id: `snapshot-${slot.slot_id}` };
      }),
      { slot_id: "updated.image.0", url: newer, alt_i18n: { es: "Texto del editor" } },
      { slot_id: "cleared.image.0", url: tg.images[0].supersedes[0], cleared: true },
      { slot_id: "updated-skoura.image.0", url: newer, alt_i18n: { es: "Otra imagen del editor" } },
      { slot_id: "cleared-skoura.image.0", url: aitBenHaddou.src, cleared: true },
      ...reviewedMosaics.flatMap(([id, , index, file, replacement]) => {
        const key = mosaicId(id, index);
        const hasSaved = { slot_id: key, url: savedUrl(file), alt_i18n: replacement ? { es: "Texto de la foto retirada" } : null };
        const original = snapshot.find(({ slot_id }) => slot_id === key);
        return [
          hasSaved,
          { ...original, slot_id: `snapshot-${key}` },
          { slot_id: `new-${id}-${index}.image.0`, url: newer, alt_i18n: editorAlt },
          { ...hasSaved, slot_id: `blank-${id}-${index}.image.0`, cleared: true },
        ];
      }),
    ],
  });

  const container = document.createElement("div");
  const root = createRoot(container);
  const actEnvironment = global.IS_REACT_ACT_ENVIRONMENT;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  try {
    for (const lang of ["es", "en", "fr"]) {
      useLanguage.mockReturnValue({ lang });
      await act(async () => root.render(
        <>
          {galleries.map(([testid, gallery]) => (
            <SectionGallery key={testid} testid={testid} {...gallery} />
          ))}
          {galleries.map(([testid, gallery]) => (
            <SectionGallery key={`snapshot-${testid}`} testid={`snapshot-${testid}`} {...gallery} />
          ))}
          <SectionGallery testid="updated" images={[tg.images[0]]} />
          <SectionGallery testid="cleared" images={[tg.images[0]]} />
          <SectionGallery testid="updated-skoura" images={[skoura]} />
          <SectionGallery testid="cleared-skoura" images={[skoura]} />
          <SectionGallery testid="norte-gallery-rif" {...NORTE_GALLERIES[1]} />
          <SectionGallery testid="snapshot-norte-gallery-rif" {...NORTE_GALLERIES[1]} />
          {reviewedMosaics.map(([id, gallery, index]) => (
            <React.Fragment key={`${id}-${index}`}>
              <SectionGallery testid={`new-${id}-${index}`} images={[gallery.images[index]]} />
              <SectionGallery testid={`blank-${id}-${index}`} images={[gallery.images[index]]} />
            </React.Fragment>
          ))}
        </>,
      ));

      for (const [testid, gallery, index, file] of placements) {
        const { alt, caption, src } = gallery.images[index];
        const figure = container.querySelector(`[data-testid="${testid}-image-${index}"]`);
        const image = figure.querySelector("img[data-cms-image-slot]");
        expect(figure.textContent).toContain(caption[lang]);
        expect(image.alt).toBe(alt[lang]);
        expect(alt[lang]).not.toBe(caption[lang]);
        const actual = galleryPhotoIdentity(image.getAttribute("src"));
        const replacesLivePhoto = gallery === tg || src === skoura.src;
        expect(actual).toBe(galleryPhotoIdentity(replacesLivePhoto ? src : savedUrl(file)));
        expect(actual === galleryPhotoIdentity(savedUrl(file))).toBe(!replacesLivePhoto);

        const offline = container.querySelector(`[data-testid="snapshot-${testid}-image-${index}"]`);
        const offlineImage = offline.querySelector("img[data-cms-image-slot]");
        expect(galleryPhotoIdentity(offlineImage.getAttribute("src"))).toBe(actual);
        expect(offlineImage.alt).toBe(alt[lang]);
        expect(offline.textContent).toContain(caption[lang]);
      }

      const updated = container.querySelector('img[data-cms-image-slot="updated.image.0"]');
      expect(updated.getAttribute("src")).toBe(newer);
      if (lang === "es") expect(updated.alt).toBe("Texto del editor");
      expect(container.querySelector('img[data-cms-image-slot="cleared.image.0"]')).toBeNull();
      const restored = container.querySelector('[data-testid="sur-gallery-kasbahs-image-6"]');
      const restoredImage = restored.querySelector('img[data-cms-image-slot]');
      expect(restored.textContent).toContain(aitBenHaddou.caption[lang]);
      expect(restoredImage.alt).toBe(aitBenHaddou.alt[lang]);
      expect(galleryPhotoIdentity(restoredImage.src)).toBe(galleryPhotoIdentity(skoura.supersedes[0]));
      const credits = container.querySelectorAll('[data-testid="sur-gallery-atlas-sahara-image-4"] [data-testid="verified-place-photo-credit"] a');
      expect([...credits].map((link) => link.href)).toEqual([skoura.credit.source, skoura.credit.licenseUrl]);
      expect(container.querySelector('img[data-cms-image-slot="updated-skoura.image.0"]').src).toBe(newer);
      expect(container.querySelector('[data-testid="updated-skoura"] [data-testid="verified-place-photo-credit"]')).toBeNull();
      expect(container.querySelector('img[data-cms-image-slot="cleared-skoura.image.0"]')).toBeNull();
      expect(container.querySelector('[data-testid="cleared-skoura"] [data-testid="verified-place-photo-credit"]')).toBeNull();

      for (const [id, gallery, index, file, replacement] of reviewedMosaics) {
        const { alt, caption } = gallery.images[index].reviewedCopy;
        const { credit } = gallery.images[index];
        const figure = (prefix = "") => container.querySelector(`[data-testid="${prefix}${id}-image-${index}"]`);
        for (const prefix of ["", "snapshot-"]) {
          const element = figure(prefix);
          const image = element.querySelector("img[data-cms-image-slot]");
          expect(galleryPhotoIdentity(image.getAttribute("src"))).toBe(galleryPhotoIdentity(replacement || savedUrl(file)));
          expect(alt[lang]).toBeTruthy();
          expect(image.alt).toBe(alt[lang]);
          expect(element.textContent).toContain(caption[lang]);
          expect([...element.querySelectorAll('[data-testid="verified-place-photo-credit"] a')].map((link) => link.href))
            .toEqual(credit ? [credit.source, credit.licenseUrl] : []);
        }
        const edited = container.querySelector(`[data-testid="new-${id}-${index}-image-0"]`);
        const editedImg = edited.querySelector("img[data-cms-image-slot]");
        expect(editedImg.src).toBe(newer);
        expect(editedImg.alt).toBe(editorAlt[lang]);
        expect(edited.textContent).not.toContain(caption[lang]);
        expect(edited.querySelector('[data-testid="verified-place-photo-credit"]')).toBeNull();
        const blank = container.querySelector(`[data-testid="blank-${id}-${index}-image-0"]`);
        expect(blank.querySelector("img[data-cms-image-slot]")).toBeNull();
        expect(blank.querySelector('[data-testid="verified-place-photo-credit"]')).toBeNull();
      }
    }
  } finally {
    await act(async () => root.unmount());
    global.IS_REACT_ACT_ENVIRONMENT = actEnvironment;
  }
});
