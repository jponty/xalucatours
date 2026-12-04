const CONTEXT = "https://schema.org";

export function getRouteStructuredData(routeId, { url, site, meta, lang, departures = [], routeUrl }) {
  const homepage = `${site}/`;
  const organizationId = `${homepage}#organization`;

  if (routeId === "home") {
    return {
      "@context": CONTEXT,
      "@type": "Organization",
      "@id": organizationId,
      name: "Xaluca Tours",
      url: homepage,
      email: "xalucatours@xaluca.com",
      telephone: "+34937268366",
    };
  }

  if (routeId === "tourDesiertoAtlas56") {
    return {
      "@context": CONTEXT,
      "@type": "TouristTrip",
      "@id": `${url}#trip`,
      name: meta.title.replace(/ · Xaluca Tours$/, ""),
      description: meta.description,
      url,
      provider: { "@id": organizationId, "@type": "Organization", name: "Xaluca Tours" },
    };
  }

  if (["contact", "toursLanding", "tourUpcoming"].includes(routeId)) {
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
      ...(isContact ? { about: { "@id": organizationId } } : {}),
      ...(items.length ? { mainEntity: {
        "@type": "ItemList",
        itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, ...item })),
      } } : {}),
    };
  }

  return null;
}
