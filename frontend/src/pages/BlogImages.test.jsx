import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { fetchRankspotPost, fetchRankspotPosts, normaliseRankspotPost } from "@/lib/rankspotBlog";
import BlogPage, { BlogPostPage } from "./BlogPage";

jest.mock("react-router-dom", () => ({
  Link: ({ to, children, ...props }) => <a href={to} {...props}>{children}</a>,
  useLocation: jest.fn(),
}));
jest.mock("@/contexts/LanguageContext", () => ({
  ...jest.requireActual("@/contexts/LanguageContext"),
  useLanguage: jest.fn(),
}));
jest.mock("@/lib/rankspotBlog", () => ({
  ...jest.requireActual("@/lib/rankspotBlog"),
  fetchRankspotPost: jest.fn(),
  fetchRankspotPosts: jest.fn(),
}));
jest.mock("@/lib/supabaseImages", () => ({
  loadSupabaseImages: async () => ({ slots: [
    {
      slot_id: "blog.que-comer-sur-marruecos.cover",
      url: "/api/files/xaluca/library/965987ebe8de4088a8144cd0c7786e5b.webp",
      alt_i18n: { es: "Texto editorial: vaso de té y pastas sobre una bandeja" },
    },
    {
      slot_id: "blog.musica-gnaoua-essaouira-sur.cover",
      url: "/api/files/xaluca/slots/landmark.khamlia-gnawa.gallery.0/d2db667652e048acb67137312faece33.webp",
    },
  ] }),
}));

const FOOD = "que-comer-sur-marruecos";
const MUSIC = "musica-gnaoua-essaouira-sur";
const DROMEDARIES = "excursiones-dromedario-erg-chebbi-merzouga";
const ERG_CHEBBI = "erg-chebbi-desde-merzouga-que-hacer-en-las-dunas";
const SAHARA = "viajes-desierto-sahara-desde-marrakech";
const RALLY = "titan-desert-bikepacking-marruecos";

const rankspot = (slug, filename) => normaliseRankspotPost({
  source_id: slug, slug, title: "Publicado con RankSpot", published_at: "2026-12-01T00:00:00.000Z",
  cover_image_url: `https://rankspot-space.sfo3.digitaloceanspaces.com/workspaces/test/${filename}`,
  content_html: '<p>Contenido conservado</p><img src="https://example.com/caravana.jpg" alt="Caravana dentro del artículo">',
});

let container;
let root;
beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  container = document.createElement("div");
  root = createRoot(container);
  fetchRankspotPost.mockResolvedValue(null);
  fetchRankspotPosts.mockResolvedValue([]);
});
afterEach(() => {
  act(() => root.unmount());
  delete global.IS_REACT_ACT_ENVIRONMENT;
});

async function open(slug, lang = "es") {
  useLanguage.mockReturnValue({ lang });
  useLocation.mockReturnValue({ pathname: `${lang === "es" ? "" : `/${lang}`}/blog${slug ? `/${slug}` : ""}` });
  await act(async () => root.render(slug ? <BlogPostPage /> : <BlogPage />));
}
const cardImage = (slug, related = false) => container.querySelector(
  `${related ? '[data-testid="blog-related"] ' : ""}[data-testid="blog-card-${slug}"] img`,
);
const cover = (slug) => container.querySelector(`section img[data-cms-image-slot="blog.${slug}.cover"]`);

test("related cards and the index use the same editor cover as the destination, with decorative card alt", async () => {
  await open();
  const index = cardImage(FOOD);
  expect(index.getAttribute("alt")).toBe("");
  expect(index.src).toContain("965987ebe8de4088a8144cd0c7786e5b.webp");
  await open(MUSIC);
  const related = cardImage(FOOD, true);
  expect(related.dataset.cmsImageSlot).toBe(`blog.${FOOD}.cover`);
  expect(related.src).toBe(index.src);
  expect(related.getAttribute("alt")).toBe("");
  await open(FOOD);
  expect(cover(FOOD).src).toBe(index.src);
  expect(cover(FOOD).alt).toBe("Texto editorial: vaso de té y pastas sobre una bandeja");
  expect(cardImage(MUSIC, true).src).toContain("d2db667652e048acb67137312faece33.webp");
});

test.each([
  ["es", /alrededor de una hoguera/], ["en", /gathered around a fire/], ["fr", /autour d’un feu/],
])("the identified editor photo gets a descriptive alt in %s", async (lang, description) => {
  await open(MUSIC, lang);
  expect(cover(MUSIC).alt).toMatch(description);
});

test("the RankSpot replacements reach the cards and article; HTML images are kept", async () => {
  const dromedaries = rankspot(DROMEDARIES, "7b66155f-4983-4042-973b-9b0160f5ec07.webp");
  const ergChebbi = rankspot(ERG_CHEBBI, "335dc061-4553-415b-b556-a3cd838aa846.webp");
  fetchRankspotPosts.mockResolvedValue([dromedaries, ergChebbi]);
  await open();
  expect(cardImage(DROMEDARIES).src).toContain("erg-chebbi-dromedary-caravan.jpg");
  expect(cardImage(ERG_CHEBBI).src).toContain("erg-chebbi-camp.jpg");
  fetchRankspotPost.mockResolvedValue(dromedaries);
  await open(DROMEDARIES);
  expect(cover(DROMEDARIES).alt).toMatch(/caravana de dromedarios/);
  expect(container.querySelector("article img").alt).toBe("Caravana dentro del artículo");
  expect(container.querySelector('[data-testid="blog-cover-credit"]').textContent).toContain("Merzougaloisirs");
  fetchRankspotPost.mockResolvedValue(ergChebbi);
  await open(ERG_CHEBBI);
  expect(cover(ERG_CHEBBI).alt).toMatch(/Refugio de cañas/);
  expect(rankspot(DROMEDARIES, "new-editorial-cover.webp").cover).toContain("new-editorial-cover.webp");
});

test("the original Pexels dunes appear once and the other article photos remain", async () => {
  await open(SAHARA, "fr");
  expect(cover(SAHARA).src).toContain("pexels_37441710_");
  expect(container.querySelectorAll('img[src*="pexels_37441710_"]')).toHaveLength(1);
  expect(container.querySelectorAll("article figure img")).toHaveLength(3);
  expect(container.querySelector("article figure img").alt).toContain("d’Agafay");
  expect(container.querySelector(`[data-testid="blog-cta-${SAHARA}"] img`).alt).toBe("");
});

test("the sports article uses the documented Merzouga Rally photo", async () => {
  await open(RALLY, "en");
  expect(cover(RALLY).src).toContain("merzouga-rally.jpg");
  expect(cover(RALLY).alt).toContain("Two rally motorcyclists");
  expect(container.querySelector('[data-testid="blog-cover-credit"]').textContent).toContain("2014 Merzouga Rally");
});

test("Night in Erg Chebbi uses a different, decorative camp photo for its closing block", async () => {
  const slug = "noche-en-erg-chebbi";
  await open(slug);
  const background = container.querySelector(`[data-testid="blog-cta-${slug}"] img`);
  expect(background.src).toContain("merzouga-camp-night.jpg");
  expect(background.src).not.toBe(cover(slug).src);
  expect(background.alt).toBe("");
});
