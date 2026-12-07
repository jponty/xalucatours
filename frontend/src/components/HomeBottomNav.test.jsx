import React, { act } from "react";
import { createRoot } from "react-dom/client";
import HomeBottomNav from "./HomeBottomNav";

let mockLang = "es";
jest.mock("@/contexts/LanguageContext", () => ({
  pick: (copy, lang) => copy[lang],
  useLanguage: () => ({ lang: mockLang }),
}));

const targetIds = ["inicio", "mapa-viajes", "buscador", "viajes", "salidas", "contacto"];
let root, container, nav, positions;

beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  jest.useFakeTimers();
  mockLang = "es";
  positions = targetIds.map((_, i) => i * 800);
  container = document.createElement("div");
  nav = document.createElement("div");
  targetIds.forEach((id, i) => {
    const target = document.createElement("section");
    target.id = id;
    target.getBoundingClientRect = () => ({ top: positions[i] });
    container.append(target);
  });
  document.body.append(container, nav);
  root = createRoot(nav);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  nav.remove();
  jest.useRealTimers();
  delete global.IS_REACT_ACT_ENVIRONMENT;
});

test.each([
  ["es", ["Inicio", "Mapa", "Buscar", "Viajes", "Salidas", "Contacto"]],
  ["en", ["Home", "Map", "Search", "Trips", "Departures", "Contact"]],
  ["fr", ["Accueil", "Carte", "Recherche", "Voyages", "Départs", "Contact"]],
])("links to the home sections in %s", (lang, labels) => {
  mockLang = lang;
  act(() => root.render(<HomeBottomNav />));
  const links = [...nav.querySelectorAll("nav a")];
  expect(links.map(link => link.getAttribute("href"))).toEqual(targetIds.map(id => `#${id}`));
  expect(links.map(link => link.textContent)).toEqual(labels);
  expect(links.every(link => link.querySelector('svg[aria-hidden="true"]'))).toBe(true);
});

test("sets one current section as the visitor scrolls in either direction", () => {
  act(() => root.render(<HomeBottomNav />));
  const active = () => [...nav.querySelectorAll('[aria-current="location"]')].map(link => link.hash);
  const scrollTo = y => act(() => {
    positions = targetIds.map((_, i) => i * 800 - y);
    window.dispatchEvent(new Event("scroll"));
    jest.advanceTimersByTime(20);
  });
  expect(active()).toEqual(["#inicio"]);
  scrollTo(2400 - 172);
  expect(active()).toEqual(["#viajes"]);
  scrollTo(4000 - 172);
  expect(active()).toEqual(["#contacto"]);
  scrollTo(800 - 172);
  expect(active()).toEqual(["#mapa-viajes"]);
});
