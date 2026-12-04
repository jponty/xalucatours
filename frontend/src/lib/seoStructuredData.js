const CONTEXT = "https://schema.org";

export function getRouteStructuredData(routeId, { url, site, meta }) {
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

  return null;
}
