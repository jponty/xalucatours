import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { LANDING_SHORTCUTS } from "@/lib/landingShortcuts";
import { pathFor, resolvePath } from "@/lib/routes";
import LandingBottomNav from "./LandingBottomNav";

let mockLang = "es";
jest.mock("@/contexts/LanguageContext", () => ({
  pick: (value, lang) => value[lang] || value.es,
  useLanguage: () => ({ lang: mockLang }),
}));
jest.mock("react-router-dom", () => ({
  Link: ({ to, children, ...props }) => <a href={to} {...props}>{children}</a>,
}));

let container, main, root, scroll;
const getLinks = () => [...container.querySelectorAll("nav a")];
const current = () => container.querySelector('a[aria-current="location"]')?.hash;

const mount = (config, omitted = [], order = config.items.map(({ id }) => id)) => {
  const sticky = document.createElement("nav");
  sticky.dataset.testid = config.navId;
  Object.defineProperty(sticky, "offsetHeight", { value: 42 });
  main.append(sticky);
  order.filter(id => !omitted.includes(id)).forEach((id, index) => {
    const section = document.createElement("section");
    section.id = id;
    section.scrollIntoView = jest.fn();
    section.getBoundingClientRect = () => ({ top: index * 600 - scroll });
    main.append(section);
  });
  act(() => root.render(<LandingBottomNav config={config} />));
  act(() => jest.advanceTimersByTime(20));
};

beforeEach(() => {
  jest.useFakeTimers();
  global.IS_REACT_ACT_ENVIRONMENT = true;
  mockLang = "es";
  scroll = 0;
  window.history.replaceState({}, "", "/");
  container = document.createElement("div");
  main = document.createElement("main");
  const header = document.createElement("header");
  header.dataset.testid = "site-header";
  Object.defineProperty(header, "offsetHeight", { value: 100 });
  container.append(header, main);
  document.body.append(container);
  const mountPoint = document.createElement("div");
  container.append(mountPoint);
  root = createRoot(mountPoint);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  jest.useRealTimers();
  delete global.IS_REACT_ACT_ENVIRONMENT;
});

test.each(Object.entries(LANDING_SHORTCUTS))("%s links to its sections in ES, EN and FR with a localized contact link", (route, config) => {
  expect(config.items.length).toBeLessThanOrEqual(5);
  expect(new Set(config.items.map(({ id }) => id)).size).toBe(config.items.length);
  mount(config);
  for (const lang of ["es", "en", "fr"]) {
    mockLang = lang;
    act(() => root.render(<LandingBottomNav config={config} />));
    const links = [...container.querySelector('[data-testid="landing-bottom-nav"]').querySelectorAll("a")];
    expect(resolvePath(pathFor(lang, route)).routeId).toBe(route);
    expect(links.slice(0, -1).map(link => link.getAttribute("href"))).toEqual(config.items.map(({ id }) => `#${id}`));
    expect(links.slice(0, -1).map(link => link.textContent)).toEqual(config.items.map(({ label }) => label[lang]));
    expect(links.at(-1).getAttribute("href")).toBe(pathFor(lang, "contact"));
    expect(links.every(link => link.querySelector('svg[aria-hidden="true"]'))).toBe(true);
  }
});

test("omits a missing featured section and restores deep links below both measured top bars", () => {
  window.history.replaceState({}, "", "/viajes#explorer");
  mount(LANDING_SHORTCUTS.toursLanding, ["destacados"]);
  expect(getLinks().map(link => link.hash)).not.toContain("#destacados");
  expect(document.getElementById("explorer").scrollIntoView).toHaveBeenCalledTimes(1);
  expect(document.getElementById("explorer").hasAttribute("data-landing-shortcut-anchor")).toBe(true);
  expect(document.documentElement.style.getPropertyValue("--landing-shortcut-anchor-top")).toBe("154px");
  act(() => root.render(null));
  expect(document.getElementById("explorer").hasAttribute("data-landing-shortcut-anchor")).toBe(false);
  expect(document.documentElement.style.getPropertyValue("--landing-shortcut-anchor-top")).toBe("");
});

test("highlights the section on screen even when navigation order differs from document order", () => {
  mount(LANDING_SHORTCUTS.tourSouth, [], [
    "mil-kasbahs", "itineraries", "puerta-del-desierto", "marrakech-atlas-sahara", "marrakech-essaouira-intro",
  ]);
  expect(current()).toBe("#mil-kasbahs");
  const move = y => act(() => {
    scroll = y;
    window.dispatchEvent(new Event("scroll"));
    jest.advanceTimersByTime(20);
  });
  move(650);
  expect(current()).toBe("#itineraries");
  move(1250);
  expect(current()).toBe("#puerta-del-desierto");
  move(50);
  expect(current()).toBe("#mil-kasbahs");
});
