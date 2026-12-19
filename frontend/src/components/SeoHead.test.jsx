import React, { act } from "react";
import { createRoot } from "react-dom/client";
import SeoHead from "./SeoHead";

test("canonical and social metadata use the public origin without tracking parameters or fragments", () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement("div");
  const root = createRoot(container);
  const previousPath = window.location.href;
  const staticCanonical = document.createElement("link");
  staticCanonical.rel = "canonical";
  staticCanonical.href = "https://xalucatours.com/";
  document.head.appendChild(staticCanonical);
  try {
    window.history.replaceState({}, "", "/contacto?trip=example&utm_source=test#contact-form");
    act(() => root.render(<SeoHead title="Contacto" description="Contacta con Xaluca Tours" lang="es" />));
    expect(document.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
    expect(document.head.querySelector('link[rel="canonical"]').href).toBe("https://xalucatours.com/contacto");
    expect(document.head.querySelector('meta[property="og:url"]').content).toBe("https://xalucatours.com/contacto");
    expect(document.head.querySelector('meta[property="og:image"]').content).toMatch(/^https:\/\/xalucatours\.com\//);
  } finally {
    act(() => root.unmount());
    container.remove();
    staticCanonical.remove();
    window.history.replaceState({}, "", previousPath);
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});

test("React replaces a prerendered JSON-LD script instead of duplicating it", () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement("div");
  const root = createRoot(container);
  const previousPath = window.location.href;
  const prerendered = document.createElement("script");
  prerendered.type = "application/ld+json";
  prerendered.dataset.seo = "dynamic";
  prerendered.text = JSON.stringify({ "@type": "Organization", name: "Xaluca Tours" });
  document.head.appendChild(prerendered);
  try {
    window.history.replaceState({}, "", "/");
    act(() => root.render(<SeoHead title="Xaluca Tours" lang="es" jsonLd={{ "@type": "Organization", name: "Xaluca Tours" }} />));
    const scripts = document.head.querySelectorAll('script[type="application/ld+json"][data-seo="dynamic"]');
    expect(scripts).toHaveLength(1);
    expect(JSON.parse(scripts[0].textContent).name).toBe("Xaluca Tours");
  } finally {
    act(() => root.unmount());
    container.remove();
    prerendered.remove();
    window.history.replaceState({}, "", previousPath);
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});

test("deduplicates static and dynamic hreflang without removing other alternate links", () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const root = createRoot(document.createElement("div"));
  const alternates = { es: "/viajesamedida", en: "/en/tailor-made-tours", fr: "/fr/voyages-sur-mesure" };
  const staticLinks = Object.entries({ ...alternates, "x-default": alternates.es }).map(([code, href]) => {
    const link = document.createElement("link");
    link.rel = "alternate";
    link.hreflang = code;
    link.href = href;
    document.head.appendChild(link);
    return link;
  });
  const feed = document.createElement("link"); feed.rel = "alternate"; feed.type = "application/rss+xml";
  document.head.appendChild(feed);
  try {
    act(() => root.render(<SeoHead title="Viajes a medida" hreflang={alternates} />));
    expect(document.head.querySelectorAll('link[rel="alternate"][hreflang]')).toHaveLength(4);
    for (const code of ["es", "en", "fr", "x-default"]) expect(document.head.querySelectorAll(`link[hreflang="${code}"]`)).toHaveLength(1);
    expect(feed.isConnected).toBe(true);
    act(() => root.render(<SeoHead title="Solo en español" />));
    expect(document.head.querySelectorAll('link[rel="alternate"][hreflang]')).toHaveLength(0);
  } finally {
    act(() => root.unmount()); staticLinks.forEach(link => link.remove()); feed.remove(); delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});
