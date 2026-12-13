import React, { act } from "react";
import { createRoot } from "react-dom/client";
import JourneyChronology from "./JourneyChronology";
import { getDayGallery, setDayGalleryLocal } from "@/lib/dayGalleryStore";
import { PROGRAM_MES_67 } from "@/lib/programData";
import { ESSAOUIRA_PORT_PHOTO, marrakechEssaouiraPhotoCopy } from "@/lib/marrakechEssaouiraDayPhotos";

const mockNamespace = "viajes.marrakech_essaouira.programa_6n_7d";
const mockKey = (index, id = "dia-3") => `${mockNamespace}.day.${index}.${id}`;
const koutoubia = "https://xalucatours-media.b-cdn.net/xaluca/library/unsplash_bzFHhYKdIa0_87f2f7d1.jpg";
let mockResolveManifest;
const mockManifest = new Promise((resolve) => { mockResolveManifest = resolve; });

jest.mock("@/lib/supabaseImages", () => ({
  loadSupabaseImages: () => mockManifest,
  updateManifestGallery: jest.fn(),
}));
jest.mock("@/contexts/LanguageContext", () => ({
  pick: (value, lang) => value?.[lang] || value?.es,
  useLanguage: () => ({ lang: "es" }),
}));
jest.mock("@/components/slotScope", () => ({ useSlotId: (name) => `${mockNamespace}.${name}` }));
jest.mock("@/components/Img", () => ({ Img: ({ src, alt, ...props }) => (
  <img src={src} alt={alt} data-testid={props["data-testid"]} />
) }));

test("waits for CMS, localizes the corrected coast cards and preserves new photos, authored alt and cleared slots", async () => {
  const previous = global.IS_REACT_ACT_ENVIRONMENT;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement("div");
  const root = createRoot(container);
  const days = [
    { ...PROGRAM_MES_67.days[0], image: "https://images.test/fallback.jpg" },
    ...PROGRAM_MES_67.days.slice(1, 6),
    { ...PROGRAM_MES_67.days[6], gallery: ["https://images.test/cleared-fallback.jpg"] },
  ];
  const card = (day) => container.querySelector(`[data-testid="journey-chronology-day-${day}"]`);
  const photo = (day) => card(day).querySelector("img");
  const render = (lang) => act(async () => root.render(<JourneyChronology days={days} lang={lang} variant="mes" />));
  const duplicate = { url: koutoubia, alt: "Marrakech → Essaouira" };

  try {
    await render("es");
    expect(container.querySelectorAll("article img")).toHaveLength(0);
    expect(card(1).querySelector("h3").textContent).toBe(days[0].title.es);

    await act(async () => mockResolveManifest({
      slots: [
        { slot_id: `${mockNamespace}.day.${days[1].id}.image`, url: "https://images.test/legacy.jpg", alt_i18n: { es: "Texto redactado" } },
        { slot_id: `${mockNamespace}.day.${days[6].id}.image`, cleared: true },
      ],
      galleries: [
        { key: mockKey(1, days[0].id), images: [{ url: "https://images.test/managed.jpg", alt: "Pexels · Autor.jpg" }] },
        { key: mockKey(3), images: [duplicate] },
        { key: mockKey(4), images: [duplicate] },
      ],
    }));

    expect(photo(1).getAttribute("src")).toBe("https://images.test/managed.jpg");
    expect(photo(1).getAttribute("alt")).toBe("");
    expect(photo(2).getAttribute("alt")).toBe("Texto redactado");
    expect(photo(3).getAttribute("src")).toBe(koutoubia);
    expect(photo(4).getAttribute("src")).toBe(ESSAOUIRA_PORT_PHOTO.src);
    expect(photo(5)).toBeNull();
    expect(photo(6)).toBeNull();
    expect(photo(7)).toBeNull();
    expect(getDayGallery(mockKey(4))[0]).toEqual(duplicate);

    const coastalSelections = [
      [5, mockKey(5, "dia-4"), { url: "https://xalucatours-media.b-cdn.net/xaluca/library/pexels_12494695_c03030e9.jpg", alt: "Día libre en Essaouira" }],
      [6, mockKey(6, "dia-6"), { url: "https://xalucatours-media.b-cdn.net/xaluca/library/unsplash_ibisQEDxODo_8b72929d.jpg", alt: "Segundo día libre en Essaouira" }],
    ];
    await act(async () => coastalSelections.forEach(([, key, image]) => setDayGalleryLocal(key, [image])));
    for (const [lang, monument] of [["es", "Kutubía"], ["en", "Koutoubia"], ["fr", "Koutoubia"]]) {
      await render(lang);
      expect(photo(3).getAttribute("alt")).toContain(monument);
      expect(photo(4).getAttribute("alt")).toBe(ESSAOUIRA_PORT_PHOTO.alt[lang]);
      expect(card(4).textContent).toContain(ESSAOUIRA_PORT_PHOTO.caption[lang]);
      expect(card(4).querySelector("[data-testid=verified-place-photo-credit] a").href).toBe(ESSAOUIRA_PORT_PHOTO.credit.source);
      for (const [index, key, savedPhoto] of coastalSelections) {
        const copy = marrakechEssaouiraPhotoCopy(key, savedPhoto.url);
        expect(photo(index).getAttribute("src")).toBe(savedPhoto.url);
        expect(photo(index).getAttribute("alt")).toBe(copy.alt[lang]);
        expect(card(index).querySelector(`[data-testid="journey-chronology-caption-${index}"]`).textContent).toBe(copy.caption[lang]);
        expect(getDayGallery(key)[0]).toBe(savedPhoto);
      }
    }

    const newSelection = { url: "https://images.test/selected.jpg", alt: "old.webp", alt_i18n: { fr: "Description de l’éditeur" } };
    await act(async () => setDayGalleryLocal(mockKey(4), [newSelection]));
    expect(photo(4).getAttribute("src")).toBe(newSelection.url);
    expect(photo(4).getAttribute("alt")).toBe(newSelection.alt_i18n.fr);
    expect(card(4).querySelector("[data-testid=journey-chronology-caption-4]")).toBeNull();

    await act(async () => setDayGalleryLocal(mockKey(3), [{ ...duplicate, alt_i18n: { fr: "Calèche à Marrakech" } }]));
    expect(photo(3).getAttribute("alt")).toBe("Calèche à Marrakech");
  } finally {
    await act(async () => root.unmount());
    global.IS_REACT_ACT_ENVIRONMENT = previous;
  }
});
