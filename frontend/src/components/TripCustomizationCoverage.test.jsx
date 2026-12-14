import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import fs from "fs";
import path from "path";
import { TRIP_PROGRAMS } from "@/lib/tripPrograms";
import { hasHiddenProgramPrices } from "@/lib/programPricing";
import { programAudioGuideForRoute } from "@/lib/programAudioGuides";
import { LEGACY_AUDIO_POSTERS, PROGRAM_AUDIO_POSTERS } from "@/lib/programAudioPosters";
import { pathFor } from "@/lib/routes";
import { useLanguage } from "@/contexts/LanguageContext";
import { useLocation } from "react-router-dom";
import TripCustomizationSection from "./TripCustomizationSection";

// Keep the real page, template, itinerary data and customization section.
// Isolate unrelated maps, media, editors and forms from this rendering audit.
jest.mock("react-router-dom", () => ({
  Link: ({ to, children, ...props }) => <a href={to} {...props}>{children}</a>,
  useLocation: jest.fn(),
}));
jest.mock("@/contexts/LanguageContext", () => ({
  ...jest.requireActual("@/contexts/LanguageContext"),
  useLanguage: jest.fn(),
}));
jest.mock("@/lib/tripContext", () => ({ setTripContext: jest.fn() }));
jest.mock("@/contexts/FavoritesContext", () => ({
  useFavorites: () => ({ isFavorite: () => false, toggleFavorite: jest.fn() }),
}));
jest.mock("./EditableSection", () => ({ useSlotId: (slot) => slot }));
jest.mock("./EditableText", () => ({ defaults, as: Tag = "span", className }) => (
  <Tag className={className}>{defaults?.[require("@/contexts/LanguageContext").useLanguage().lang]}</Tag>
));
jest.mock("./EditableImage", () => ({ __esModule: true, default: () => null, useImageSlotValue: () => undefined }));
jest.mock("./JourneyPageSections", () => ({ StickyNav: () => null }));
jest.mock("./DayRouteMap", () => ({ DayRouteMap: () => null }));
jest.mock("./DayGallery", () => ({ DayGallery: () => null }));
jest.mock("./TripOverview", () => ({ TripOverview: () => null }));
jest.mock("./ProgramFlipbook", () => () => null);
jest.mock("./TripRouteMap", () => ({ TripRouteMap: () => <section id="route-map" /> }));
jest.mock("./ContactForm", () => () => null);
jest.mock("./HubPeerNav", () => () => null);
jest.mock("./RelatedJourneys", () => () => null);
jest.mock("./TripPostcards", () => () => null);
jest.mock("./HeroMonogram", () => () => null);
jest.mock("./DayImageGallery", () => ({ DayImageGallery: () => null }));
jest.mock("./DayTravelNotes", () => () => null);
jest.mock("./DayTestimonial", () => () => null);
jest.mock("./DayCultureCTA", () => () => null);
jest.mock("./PricingSection", () => ({ id, routeId }) => (
  require("@/lib/programPricing").hasHiddenProgramPrices(routeId) ? null : <section id={id} />
));
jest.mock("./FromPrice", () => () => null);
jest.mock("./DownloadProgramModal", () => () => null);
jest.mock("./WhatsAppContactModal", () => ({ requestWhatsAppContact: jest.fn() }));
jest.mock("./VideoSection", () => ({ testid, audioSrc, posterPhoto }) => (
  <section data-testid={testid} data-audio={audioSrc} data-poster={posterPhoto?.src}
    data-supersedes={posterPhoto?.supersedes?.join(" ")} />
));
jest.mock("./JourneyChronology", () => () => <section id="journey-chronology" data-testid="journey-chronology" />);
jest.mock("./TripFloatingActions", () => ({ sectionIds }) => <nav data-testid="trip-shortcuts" data-targets={sectionIds.join(" ")} />);
jest.mock("./JourneyStoryPostcard", () => () => <section data-testid="journey-story-postcard" />);
jest.mock("./FavoriteButton", () => () => null);

const src = path.resolve(__dirname, "..");
const routeSource = fs.readFileSync(path.join(src, "lib/routeComponents.js"), "utf8");
const routeIds = [...Object.keys(TRIP_PROGRAMS), "tourFinDeAno2025"];

// Resolve the router's real page imports, including named exports and aliases.
function pageFor(routeId) {
  const name = routeSource.match(new RegExp(`\\b${routeId}:\\s*(\\w+)`))?.[1];
  if (!name) throw new Error(`Missing route component: ${routeId}`);
  const defaultImport = routeSource.match(new RegExp(`import\\s+${name}\\s+from\\s+["']([^"']+)`));
  const namedImport = [...routeSource.matchAll(/import\s*\{([^}]+)\}\s*from\s*["']([^"']+)/g)]
    .find((match) => match[1].split(",").some((entry) => entry.trim() === name));
  const modulePath = defaultImport?.[1] || namedImport?.[2];
  if (!modulePath) throw new Error(`Missing page import: ${name}`);
  const pageModule = require(path.join(src, modulePath.replace("@/", "")));
  return defaultImport ? pageModule.default : pageModule[name];
}

test("the audit includes all 68 registered individual routes, including the special departure", () => {
  expect(routeIds).toHaveLength(68);
  expect(new Set(routeIds).size).toBe(68);
});

describe.each(["es", "en", "fr"])("customization rollout in %s", (lang) => {
  test.each(routeIds)("%s has exactly the approved section, in the correct position", (routeId) => {
    useLanguage.mockReturnValue({ lang });
    useLocation.mockReturnValue({ pathname: pathFor(lang, routeId) });
    const Page = pageFor(routeId);
    const container = document.createElement("div");
    container.innerHTML = renderToStaticMarkup(<Page />);
    const audio = programAudioGuideForRoute(routeId, lang);
    const player = container.querySelector(`[data-testid="program-audio-${routeId}"]`);
    const pending = container.querySelector(`[data-testid="program-audio-pending-${routeId}"]`);
    if (audio) {
      expect(player.dataset.audio).toBe(audio);
      expect(player.dataset.poster).toBe(PROGRAM_AUDIO_POSTERS[routeId].src);
      expect(player.dataset.supersedes).toBe(LEGACY_AUDIO_POSTERS.join(" "));
      expect(pending).toBeNull();
    } else {
      expect(player).toBeNull();
      if (routeId !== "tourFinDeAno2025") expect(pending).not.toBeNull();
    }

    const sections = container.querySelectorAll('[data-testid="trip-customization"]');
    expect(sections).toHaveLength(1);
    expect(sections[0].previousElementSibling.dataset.testid).toBe(
      routeId === "tourFinDeAno2025" ? "findeano-hero" : "program-description"
    );

    const reference = document.createElement("div");
    reference.innerHTML = renderToStaticMarkup(<TripCustomizationSection routeId={routeId} lang={lang} />);
    expect(sections[0].outerHTML).toBe(reference.firstElementChild.outerHTML);
    expect(sections[0].querySelector("a").getAttribute("href"))
      .toBe(`${pathFor(lang, "contact")}?trip=${routeId}`);

    const monthButtons = container.querySelectorAll('[aria-controls="best-month-panel"]');
    expect(monthButtons).toHaveLength(1);
    expect(monthButtons[0].closest("section").dataset.testid).toBe(
      routeId === "tourFinDeAno2025" ? "findeano-overview" : "program-quick"
    );
    expect(monthButtons[0].className).not.toMatch(/\b(fixed|sticky|absolute)\b/);
    expect(container.querySelector('[data-testid="best-month-fab"]')).toBeNull();

    const shortcuts = container.querySelectorAll('[data-testid="trip-shortcuts"]');
    expect(shortcuts).toHaveLength(1);
    const ids = shortcuts[0].dataset.targets.split(" ");
    expect(ids[0]).toBe(routeId === "tourFinDeAno2025" ? "overview" : "description");
    expect(ids).toEqual(expect.arrayContaining(["journey-chronology", "itinerary"]));
    expect(ids.includes("pricing")).toBe(!hasHiddenProgramPrices(routeId));
    expect(ids.includes("route-map")).toBe(Boolean(container.querySelector("#route-map")));
    ids.forEach(id => expect(container.querySelectorAll(`[id="${id}"]`)).toHaveLength(1));
  });
});
