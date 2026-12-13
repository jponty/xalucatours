// Older gallery records use the uploaded filename as the default alt text.
export function galleryAuthoredAlt(value) {
  const text = typeof value === "string" ? value.trim() : "";
  return /\.(?:avif|gif|heic|heif|jpe?g|png|svg|tiff?|webp)(?:\s*\(\d+\))?$/i.test(text) ? "" : text;
}
