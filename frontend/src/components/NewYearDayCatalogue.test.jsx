import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { FIN_DE_ANO_ITINERARY } from "@/lib/programs/finDeAno2026";
import { newYearDayCatalogueFor, PUBLUU_NEW_YEAR_DAY_IDS } from "@/lib/publuuCatalogues";
import ProgramFlipbook from "./ProgramFlipbook";

jest.mock("react-router-dom", () => ({ useLocation: () => ({ pathname: "/findeano2026" }) }));
let mockActiveLang = "es";
jest.mock("@/contexts/LanguageContext", () => ({
  useLanguage: () => ({ lang: mockActiveLang }),
  pick: (value, lang) => value[lang] || value.es,
}));

const verifiedIds = ["2745916", "2745913", "2745915", "2745935", "2745937", "2745936"];

test("each itinerary date links to its own verified Publuu catalogue", () => {
  expect(FIN_DE_ANO_ITINERARY.map(day => day.id)).toEqual(Object.keys(PUBLUU_NEW_YEAR_DAY_IDS));
  FIN_DE_ANO_ITINERARY.forEach(({ id }, index) => {
    const url = `https://publuu.com/flip-book/1044718/${verifiedIds[index]}`;
    expect(newYearDayCatalogueFor(id)).toEqual({ url, embed: `${url}/page/1#embed` });
  });
  expect(newYearDayCatalogueFor("2-ene")).toBeNull();
  expect(newYearDayCatalogueFor("constructor")).toBeNull();
});

test.each([
  ["es", "Día", "Elige un día"],
  ["en", "Day", "in Spanish"],
  ["fr", "Jour", "en espagnol"],
])("the %s page switches the single lazy viewer and the external link between all six days", (lang, dayLabel, description) => {
  mockActiveLang = lang;
  const previous = global.IS_REACT_ACT_ENVIRONMENT;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement("div");
  const root = createRoot(container);
  try {
    const editions = FIN_DE_ANO_ITINERARY.map((day, index) => ({
      ...day, number: index + 1, ...newYearDayCatalogueFor(day.id),
    }));
    act(() => root.render(<ProgramFlipbook editions={editions} />));
    const buttons = [...container.querySelectorAll("button")];
    expect(container.querySelectorAll("section")).toHaveLength(1);
    expect(buttons).toHaveLength(6);
    expect(container.querySelector("p").textContent).toContain(description);
    expect(buttons[0].getAttribute("aria-pressed")).toBe("true");
    expect(container.querySelector("iframe").getAttribute("src")).toBe(editions[0].embed);
    buttons.forEach((button, index) => {
      const { id, title } = FIN_DE_ANO_ITINERARY[index];
      const { embed, url } = newYearDayCatalogueFor(id);
      expect(button.textContent).toBe(`${dayLabel} ${index + 1}`);
      act(() => button.click());
      const [frame] = container.querySelectorAll("iframe");
      expect(container.querySelectorAll("iframe")).toHaveLength(1);
      expect(frame.getAttribute("src")).toBe(embed);
      expect(frame.getAttribute("loading")).toBe("lazy");
      expect(frame.title).toContain(title[lang]);
      expect(frame.hasAttribute("allowfullscreen")).toBe(true);
      expect(buttons.filter(item => item.getAttribute("aria-pressed") === "true")).toEqual([button]);
      const link = container.querySelector("a");
      expect(link.href).toBe(url);
      expect(link.target).toBe("_blank");
    });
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
