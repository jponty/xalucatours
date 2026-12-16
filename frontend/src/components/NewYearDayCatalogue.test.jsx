import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { FIN_DE_ANO_ITINERARY } from "@/lib/programs/finDeAno2026";
import { newYearCatalogueEditions, newYearDayCatalogueSrc, PUBLUU_NEW_YEAR_DAY_IDS } from "@/lib/publuuCatalogues";
import ProgramFlipbook from "./ProgramFlipbook";

jest.mock("react-router-dom", () => ({ useLocation: () => ({ pathname: "/findeano2026" }) }));
let mockActiveLang = "es";
jest.mock("@/contexts/LanguageContext", () => ({
  useLanguage: () => ({ lang: mockActiveLang }),
  pick: (value, lang) => value[lang] || value.es,
}));

const verifiedIds = ["2745916", "2745913", "2745915", "2745935", "2745937", "2745936"];
const fullProgrammeSrc = "https://publuu.com/flip-book/1044718/2614462/page/1#embed";

test("each itinerary date links to its own verified Publuu catalogue", () => {
  expect(FIN_DE_ANO_ITINERARY.map(day => day.id)).toEqual(Object.keys(PUBLUU_NEW_YEAR_DAY_IDS));
  FIN_DE_ANO_ITINERARY.forEach(({ id }, index) => {
    expect(newYearDayCatalogueSrc(id)).toBe(`https://publuu.com/flip-book/1044718/${verifiedIds[index]}/page/1#embed`);
  });
  expect(newYearDayCatalogueSrc("2-ene")).toBeNull();
  expect(newYearDayCatalogueSrc("constructor")).toBeNull();
});

test.each([
  ["es", "Día", "Programa completo", "elige un día"],
  ["en", "Day", "Full programme", "in Spanish"],
  ["fr", "Jour", "Programme complet", "en espagnol"],
])("the %s page defaults to the full programme and switches all six days in the same viewer", (lang, dayLabel, fullLabel, description) => {
  mockActiveLang = lang;
  const previous = global.IS_REACT_ACT_ENVIRONMENT;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement("div");
  const root = createRoot(container);
  try {
    const editions = newYearCatalogueEditions(FIN_DE_ANO_ITINERARY);
    act(() => root.render(<ProgramFlipbook editions={editions} />));
    const [fullButton, ...dayButtons] = container.querySelectorAll("button");
    expect(container.querySelectorAll("section")).toHaveLength(1);
    expect(dayButtons).toHaveLength(6);
    expect(fullButton.textContent).toBe(fullLabel);
    expect(container.querySelector("p").textContent).toContain(description);
    expect(fullButton.getAttribute("aria-pressed")).toBe("true");
    expect(container.querySelector("iframe").getAttribute("src")).toBe(fullProgrammeSrc);
    expect(container.querySelector("a")).toBeNull();
    dayButtons.forEach((button, index) => {
      const { id, title } = FIN_DE_ANO_ITINERARY[index];
      const embed = newYearDayCatalogueSrc(id);
      expect(button.textContent).toBe(`${dayLabel} ${index + 1}`);
      act(() => button.click());
      const [frame] = container.querySelectorAll("iframe");
      expect(container.querySelectorAll("iframe")).toHaveLength(1);
      expect(frame.getAttribute("src")).toBe(embed);
      expect(frame.getAttribute("loading")).toBe("lazy");
      expect(frame.title).toContain(title[lang]);
      expect(frame.hasAttribute("allowfullscreen")).toBe(true);
      expect([...container.querySelectorAll('button[aria-pressed="true"]')]).toEqual([button]);
      expect(container.querySelector("a")).toBeNull();
    });
    act(() => fullButton.click());
    expect(container.querySelector("iframe").getAttribute("src")).toBe(fullProgrammeSrc);
    expect(container.querySelectorAll("iframe")).toHaveLength(1);
    expect(fullButton.getAttribute("aria-pressed")).toBe("true");
  } finally {
    act(() => root.unmount());
    global.IS_REACT_ACT_ENVIRONMENT = previous;
  }
});

test("the shared programme still embeds a single brochure with no day selector by default", () => {
  mockActiveLang = "es";
  const previous = global.IS_REACT_ACT_ENVIRONMENT;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement("div");
  const root = createRoot(container);
  try {
    act(() => root.render(<ProgramFlipbook routeId="tourDesiertoAtlas56" />));
    expect(container.querySelector("h2").textContent).toBe("Hojea el programa completo");
    expect(container.querySelector("iframe").getAttribute("src")).toBe("https://publuu.com/flip-book/1044718/2316312?embed&transparent");
    expect(container.querySelectorAll("button, a")).toHaveLength(0);
  } finally {
    act(() => root.unmount());
    global.IS_REACT_ACT_ENVIRONMENT = previous;
  }
});
