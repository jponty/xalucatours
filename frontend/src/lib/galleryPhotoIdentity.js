// Resize variants of the same original should not add another slide.
// Keep crop/composition parameters and don't collapse unknown URL providers.
export function galleryPhotoIdentity(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  const raw = value.trim();
  let url;
  try { url = new URL(raw, "https://xalucatours.com"); } catch { return raw; }

  const host = url.hostname;
  const proxyPath = url.pathname.match(/^\/api\/files\/(.+)$/)?.[1];
  const storagePath = host === "vcznwmkvphvkpkucciyw.supabase.co"
    ? url.pathname.match(/^\/storage\/v1\/object\/public\/xaluca\/(.+)$/)?.[1]
    : null;
  const bunnyPath = ["xalucatours-media.b-cdn.net", "media.xalucatours.com"].includes(host)
    ? url.pathname.slice(1)
    : null;

  const omit = {
    "images.unsplash.com": ["w", "q", "fm", "auto", "ixid", "ixlib"],
    "images.pexels.com": ["w", "dpr", "q", "auto", "cs"],
  };
  const objectPath = storagePath || bunnyPath || proxyPath;
  const ignored = objectPath ? ["w", "fmt", "width", "format", "quality"] : omit[host];
  if (!ignored) return raw;
  ignored.forEach((name) => url.searchParams.delete(name));
  url.searchParams.sort();
  const base = objectPath ? `xaluca-media:${objectPath}` : `${host}${url.pathname}`;
  return `${base}${url.search}${url.hash}`;
}

export function distinctGalleryPhotos(slides, source, identify = galleryPhotoIdentity) {
  const seen = new Set();
  return slides.filter((slide) => {
    const key = identify(source(slide));
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
