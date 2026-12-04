import fs from "fs";
import path from "path";
import os from "os";
import { execFileSync } from "child_process";
import { ROUTES, SUPPORTED_LANGS, pathFor } from "./routes";
import { canonicalUrl } from "./siteConfig";
import { getSeoMeta } from "./seoMeta";
import { getRouteStructuredData } from "./seoStructuredData";
import { UPCOMING_DEPARTURES } from "./upcomingDepartures";

const STRUCTURED_ROUTES = {
  home: "Organization", tourDesiertoAtlas56: "TouristTrip",
  contact: "ContactPage", toursLanding: "CollectionPage", tourUpcoming: "CollectionPage",
};

const escapeHtml = (value) => value.replace(/[<>&"']/g, (char) => ({
  "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&#39;",
}[char]));

test("every route publishes identical clean-URL HTML and directory metadata on the new domain", () => {
  const output = fs.mkdtempSync(path.join(os.tmpdir(), "xaluca-social-pages-"));
  const seen = new Set();
  try {
    fs.copyFileSync(path.resolve("public/index.html"), path.join(output, "index.html"));
    execFileSync(process.execPath, [path.resolve("scripts/generate-social-pages.cjs"), "--output", output]);
    for (const id of Object.keys(ROUTES)) {
      if (id === "tourErrAtlasFez56") continue; // Retired detail URL redirects to its hub.
      for (const lang of SUPPORTED_LANGS) {
        const route = pathFor(lang, id).replace(/\/$/, "");
        const relative = route.replace(/^\//, "");
        const index = fs.readFileSync(path.join(output, relative, "index.html"), "utf8");
        expect(index).toContain(`<link rel="canonical" href="${canonicalUrl(route)}"`);
        expect(index).toContain(`<meta property="og:url" content="${canonicalUrl(route)}"`);
        expect(index).toContain("https://xalucatours.com/og-brand-sand.jpg?v=20261126-4");
        if (!seen.has(route)) expect(index).toContain(`<title>${escapeHtml(getSeoMeta(id, lang, route).title)}</title>`);
        seen.add(route);
        expect(index).toContain(`hreflang="${lang}"`);
        if (id === "favorites") expect(index).toContain('name="robots" content="noindex,follow"');
        if (STRUCTURED_ROUTES[id]) {
          const scripts = [...index.matchAll(/<script type="application\/ld\+json" data-seo="dynamic">(.*?)<\/script>/g)];
          expect(scripts).toHaveLength(1);
          const schema = JSON.parse(scripts[0][1]);
          expect(schema).toEqual(getRouteStructuredData(id, {
            url: canonicalUrl(route), site: "https://xalucatours.com", lang,
            meta: getSeoMeta(id, lang, route), departures: UPCOMING_DEPARTURES,
            routeUrl: (id) => ROUTES[id] ? canonicalUrl(pathFor(lang, id)) : undefined,
          }));
          expect(schema["@type"]).toBe(STRUCTURED_ROUTES[id]);
          if (id === "contact") expect(schema.about).toEqual({ "@id": "https://xalucatours.com/#organization" });
          if (id === "tourUpcoming") {
            expect(schema.mainEntity.itemListElement).toEqual(UPCOMING_DEPARTURES.filter((d) => d.tripRouteId).map((departure, i) => ({
              "@type": "ListItem", position: i + 1, name: departure.title[lang], url: canonicalUrl(pathFor(lang, departure.tripRouteId)),
            })));
          }
        }
        expect(index).not.toContain("xalucatravel.com");
        if (relative) expect(fs.readFileSync(path.join(output, `${relative}.html`), "utf8")).toBe(index);
      }
    }
  } finally {
    fs.rmSync(output, { recursive: true, force: true });
  }
});
