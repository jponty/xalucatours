import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import fs from "node:fs";
import path from "node:path";
import { ImageDeliveryPilot } from "./ImageDeliveryPilot";
import { Img } from "./Img";
import { galleryWebpFor, muxPosterSrcSet } from "@/lib/imageDeliveryPilot";
import { buildSrcSet } from "@/lib/imageUrl";
import manifest from "@/lib/galleryWebpManifest.json";

jest.mock("@/lib/adminRegistry", () => ({ useAdminRegistryEntry: () => {} }));

test("the 58 original photos remain available and their derivatives are smaller WebP files", () => {
  const assets = path.join(__dirname, "../../public");
  expect(Object.keys(manifest)).toHaveLength(58);
  expect(new Set(Object.values(manifest)).size).toBe(58);
  for (const [original, derivative] of Object.entries(manifest)) {
    const bytes = fs.readFileSync(path.join(assets, derivative));
    expect(bytes.toString("ascii", 8, 12)).toBe("WEBP");
    expect(bytes.length).toBeLessThan(fs.statSync(path.join(assets, original)).size);
  }
});

test("the pilot offers a WebP without replacing the canonical source or editor alt", () => {
  const src = "/gallery-photos/toubkal-hikers.jpg";
  const markup = (photo) => new DOMParser().parseFromString(renderToStaticMarkup(photo), "text/html");
  const plain = markup(<Img src={src} alt="Descripción del editor" />);
  expect(plain.querySelector("picture")).toBeNull();
  const pilot = markup(<ImageDeliveryPilot><Img src={src} alt="Descripción del editor" /></ImageDeliveryPilot>);
  expect(pilot.querySelector("source").getAttribute("type")).toBe("image/webp");
  expect(pilot.querySelector("source").getAttribute("srcset")).toBe("/gallery-photos/webp/toubkal-hikers.webp");
  expect(pilot.querySelector("img").getAttribute("src")).toBe(src);
  expect(pilot.querySelector("img").getAttribute("alt")).toBe("Descripción del editor");
  expect(galleryWebpFor("https://images.example.com" + src)).toBeNull();
  expect(galleryWebpFor("/gallery-photos/unknown.jpg")).toBeNull();
  expect(galleryWebpFor("https://xalucatours.com" + src + "?v=2")).toBe("/gallery-photos/webp/toubkal-hikers.webp?v=2");
});

test("the pilot asks the existing CDN to resize photos without changing the object path", () => {
  const src = "https://cdn.visitxaluca.com/La%20Belle%20Etoile/photo.jpg?width=1280&quality=80";
  expect(buildSrcSet(src, [480])).toBeUndefined();
  const [optimized, descriptor] = buildSrcSet(src, [480], true).split(" ");
  const url = new URL(optimized);
  expect(url.pathname).toBe(new URL(src).pathname);
  expect(url.searchParams.get("width")).toBe("480");
  expect(descriptor).toBe("480w");
  expect(muxPosterSrcSet("https://image.mux.com/video/thumbnail.jpg?width=1280&time=0")).toContain("width=480&time=0 480w");
});
