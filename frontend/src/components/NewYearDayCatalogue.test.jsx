import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { FIN_DE_ANO_ITINERARY } from "@/lib/programs/finDeAno2026";
import { newYearDayCatalogueFor, PUBLUU_NEW_YEAR_DAY_IDS } from "@/lib/publuuCatalogues";
import NewYearDayCatalogue from "./NewYearDayCatalogue";

jest.mock("@/contexts/LanguageContext", () => ({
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
  ["es", "Ver catálogo · Día 1", "En español"],
  ["en", "View brochure · Day 1", "Brochure in Spanish"],
  ["fr", "Voir la brochure · Jour 1", "Brochure en espagnol"],
])("the %s page opens the correct viewer on demand and keeps a direct link", (lang, firstLabel, languageNote) => {
  const previous = global.IS_REACT_ACT_ENVIRONMENT;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement("div");
  const root = createRoot(container);
  try {
    act(() => root.render(FIN_DE_ANO_ITINERARY.map((day, index) => (
      <NewYearDayCatalogue key={day.id} day={day} number={index + 1} lang={lang} />
    ))));
    const buttons = [...container.querySelectorAll("button")];
    const links = [...container.querySelectorAll("a")];
    expect(buttons).toHaveLength(6);
    expect(buttons[0].textContent).toBe(firstLabel);
    expect(container.textContent).toContain(languageNote);
    expect(container.querySelector("iframe")).toBeNull();
    buttons.forEach((button, index) => {
      const { id, title } = FIN_DE_ANO_ITINERARY[index];
      const { embed, url } = newYearDayCatalogueFor(id);
      expect(button.getAttribute("aria-expanded")).toBe("false");
      expect(links[index].href).toBe(url);
      expect(links[index].target).toBe("_blank");
      act(() => button.click());
      const [frame] = container.querySelectorAll("iframe");
      expect(container.querySelectorAll("iframe")).toHaveLength(1);
      expect(frame.getAttribute("src")).toBe(embed);
      expect(frame.title).toContain(title[lang]);
      expect(frame.hasAttribute("allowfullscreen")).toBe(true);
      expect(button.getAttribute("aria-controls")).toBe(frame.parentElement.id);
      expect(frame.parentElement.hidden).toBe(false);
      expect(button.getAttribute("aria-expanded")).toBe("true");
      act(() => button.click());
      expect(container.querySelector("iframe")).toBeNull();
    });
  } finally {
    act(() => root.unmount());
    global.IS_REACT_ACT_ENVIRONMENT = previous;
  }
});
