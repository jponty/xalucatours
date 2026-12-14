import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { useLanguage } from "@/contexts/LanguageContext";
import { loadSupabaseImages } from "@/lib/supabaseImages";
import { TRAVEL_GUIDE_PHOTOS } from "@/lib/verifiedPlacePhotos";
import { GuidePhotoFigure } from "./VerifiedPlacePhoto";

jest.mock("@/contexts/EditModeContext", () => ({ useEditMode: () => ({ editMode: false }) }));
jest.mock("@/contexts/LanguageContext", () => ({ useLanguage: jest.fn(), pick: (value, lang) => value?.[lang] || value?.es }));
jest.mock("@/lib/supabaseImages", () => ({ loadSupabaseImages: jest.fn() }));
jest.mock("react-router-dom", () => ({ useLocation: () => ({ pathname: "/cuando-viajar" }) }));
jest.mock("./ImageLibraryPicker", () => () => null);
jest.mock("./EditableImageMeta", () => () => null);
jest.mock("./SlotUsagePanel", () => () => null);
jest.mock("./ImageContactBubble", () => () => null);

const snapshot = require("../../public/supabase-images.json").slots;

test("verified guide images replace only reviewed files and keep editor choices in all languages", async () => {
  const newer = "https://example.test/editor-selection.webp";
  const editorAlt = { es: "Foto del editor", en: "Editor’s photo", fr: "Photo de l’éditeur" };
  const newerSlot = "que-ver.map-detail.tanger.image";
  const clearedSlot = "que-ver.map-detail.essaouira.image";
  const distinctSpring = "when-travel.season.spring.reco.1";
  const distinctAutumn = "when-travel.season.autumn.reco.2";
  const slots = [
    ...Object.entries(TRAVEL_GUIDE_PHOTOS).filter(([slot]) => slot !== newerSlot && slot !== clearedSlot)
      .map(([slot, photo]) => ({ slot_id: slot, url: photo.supersedes[0], alt_i18n: { es: "Foto retirada" } })),
    ...Object.keys(TRAVEL_GUIDE_PHOTOS).flatMap((slot) => {
      const saved = snapshot.find(({ slot_id }) => slot_id === slot);
      return saved ? [saved] : [];
    }),
    { slot_id: newerSlot, url: newer, alt_i18n: editorAlt },
    { slot_id: clearedSlot, cleared: true },
    { slot_id: distinctSpring, url: TRAVEL_GUIDE_PHOTOS["when-travel.season.summer.image"].supersedes[0], alt_i18n: editorAlt },
    { slot_id: distinctAutumn, url: TRAVEL_GUIDE_PHOTOS["when-travel.season.winter.reco.2"].supersedes[0], alt_i18n: editorAlt },
  ];
  loadSupabaseImages.mockResolvedValue({ slots });
  const container = document.createElement("div");
  const root = createRoot(container);
  const actEnvironment = global.IS_REACT_ACT_ENVIRONMENT;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  try {
    for (const lang of ["es", "en", "fr"]) {
      useLanguage.mockReturnValue({ lang });
      await act(async () => root.render(Object.keys(TRAVEL_GUIDE_PHOTOS).concat(distinctSpring, distinctAutumn).map(slot => (
        <div key={slot} data-slot={slot}>
          <GuidePhotoFigure slot={slot} lang={lang} fallback="/default.jpg" alt="Default" />
        </div>
      ))));

      for (const [slot, photo] of Object.entries(TRAVEL_GUIDE_PHOTOS)) {
        const figure = container.querySelector(`[data-slot="${slot}"]`);
        const image = figure.querySelector("img[data-cms-image-slot]");
        if (slot === newerSlot || slot === clearedSlot) {
          expect(figure.querySelector("figcaption")).toBeNull();
          if (slot === clearedSlot) expect(image).toBeNull();
          else {
            expect(image.getAttribute("src")).toBe(newer);
            expect(image.alt).toBe(editorAlt[lang]);
          }
        } else {
          expect(image.getAttribute("src")).toBe(photo.src);
          expect(image.alt).toBe(photo.alt[lang]);
          expect(figure.querySelector("figcaption p").textContent).toBe(photo.caption[lang]);
          expect([...figure.querySelectorAll("figcaption a")].map(link => link.href)).toEqual([photo.credit.source, photo.credit.licenseUrl]);
        }
      }
      for (const slot of [distinctSpring, distinctAutumn]) {
        const figure = container.querySelector(`[data-slot="${slot}"]`);
        expect(figure.querySelector("img[data-cms-image-slot]").alt).toBe(editorAlt[lang]);
        expect(figure.querySelector("figcaption")).toBeNull();
      }
    }
  } finally {
    await act(async () => root.unmount());
    global.IS_REACT_ACT_ENVIRONMENT = actEnvironment;
  }
});
