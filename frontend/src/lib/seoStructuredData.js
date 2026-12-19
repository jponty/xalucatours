const CONTEXT = "https://schema.org";

export function getRouteStructuredData(routeId, { url, site, meta, lang, departures = [], routeUrl }) {
  const homepage = `${site}/`;
  const organizationId = `${homepage}#organization`;

  if (routeId === "home") {
    return {
      "@context": CONTEXT,
      "@type": ["Organization", "TravelAgency"],
      "@id": organizationId,
      name: "Xaluca Tours",
      url: homepage,
      email: "xalucatours@xaluca.com",
      telephone: "+34937268366",
      subjectOf: { "@type": "WebSite", "@id": `${homepage}#website`, url: homepage, name: "Xaluca Tours", publisher: { "@id": organizationId } },
    };
  }

  const name = meta.title.replace(/ · Xaluca Tours$/, "");
  const breadcrumb = (parent) => ({
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: { es: "Inicio", en: "Home", fr: "Accueil" }[lang], item: routeUrl?.("home") || homepage },
      ...(parent && routeUrl?.(parent) ? [{ "@type": "ListItem", position: 2, name: { es: "Viajes", en: "Tours", fr: "Voyages" }[lang], item: routeUrl(parent) }] : []),
      { "@type": "ListItem", position: parent && routeUrl?.(parent) ? 3 : 2, name, item: url },
    ],
  });
  const provider = { "@id": organizationId, "@type": "TravelAgency", name: "Xaluca Tours" };
  if (routeId !== "tourErrAtlasFez56" && /\/(?:programa|program|programme)[_-]\d+n[_-]\d+[dj](?:$|\/)/i.test(url)) {
    return {
      "@context": CONTEXT,
      "@type": "TouristTrip",
      "@id": `${url}#trip`,
      name: meta.title.replace(/ · Xaluca Tours$/, ""),
      description: meta.description,
      url,
      provider,
      subjectOf: { "@type": "WebPage", "@id": `${url}#webpage`, url, inLanguage: lang, breadcrumb: breadcrumb("toursLanding") },
    };
  }

  if (routeId === "tourBespoke") {
    return {
      "@context": CONTEXT, "@type": "Service", "@id": `${url}#service`,
      name, description: meta.description, url, provider,
      areaServed: { "@type": "Country", name: "Morocco" },
      subjectOf: { "@type": "WebPage", "@id": `${url}#webpage`, url, inLanguage: lang, breadcrumb: breadcrumb("toursLanding") },
    };
  }

  if (["contact", "toursLanding", "tourUpcoming", "tourShort", "tourSouth", "tourFull", "tourEscapadaTanger", "tourEscapadaMarrakech"].includes(routeId)) {
    const isContact = routeId === "contact";
    const items = routeId === "tourUpcoming" && routeUrl
      ? departures.flatMap(({ tripRouteId, title }) => {
        const href = tripRouteId && routeUrl(tripRouteId);
        const name = title?.[lang];
        return href && name ? [{ name, url: href }] : [];
      })
      : [];
    return {
      "@context": CONTEXT,
      "@type": isContact ? "ContactPage" : "CollectionPage",
      "@id": `${url}#webpage`,
      name: meta.title.replace(/ · Xaluca Tours$/, ""),
      description: meta.description,
      url,
      inLanguage: lang,
      breadcrumb: breadcrumb(routeId === "toursLanding" || isContact ? undefined : "toursLanding"),
      ...(isContact ? { about: { "@id": organizationId } } : {}),
      ...(items.length ? { mainEntity: {
        "@type": "ItemList",
        itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, ...item })),
      } } : {}),
    };
  }

  return null;
}
