import galleryWebpManifest from "./galleryWebpManifest.json";

export const GRID_THREE_SIZES = "(min-width: 1280px) 380px, (min-width: 1024px) calc((100vw - 160px) / 3), (min-width: 640px) calc((100vw - 80px) / 2), calc(100vw - 48px)";
export const GRID_FOUR_SIZES = "(min-width: 1280px) 280px, (min-width: 1024px) calc((100vw - 168px) / 4), (min-width: 640px) calc((100vw - 72px) / 2), calc(100vw - 48px)";
export const CATALOGUE_CARD_SIZES = "(min-width: 1280px) 280px, (min-width: 1024px) calc((100vw - 152px) / 3), (min-width: 640px) calc((100vw - 76px) / 2), calc(100vw - 48px)";
export const HALF_PAGE_SIZES = "(min-width: 1280px) 570px, (min-width: 1024px) calc((100vw - 144px) / 2), (min-width: 768px) calc(100vw - 96px), calc(100vw - 48px)";

export function galleryWebpFor(url) {
  if (typeof url !== "string") return null;
  const match = url.match(/^(?:https:\/\/(?:www\.)?xalucatours\.com)?\/(gallery-photos\/[^/?#]+\.jpe?g)(\?[^#]*)?(?:#.*)?$/i);
  const path = match && galleryWebpManifest[match[1]];
  return path ? `/${path}${match[2] || ""}` : null;
}

export function muxPosterSrcSet(url) {
  if (!/^https:\/\/image\.mux\.com\/[^/]+\/thumbnail\.jpg(?:\?|$)/i.test(url || "")) return undefined;
  return [480, 640, 768, 960, 1280].map((width) => {
    const candidate = new URL(url);
    candidate.searchParams.set("width", width);
    return `${candidate} ${width}w`;
  }).join(", ");
}
