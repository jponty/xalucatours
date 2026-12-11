import fs from "fs";
import path from "path";
import IMG from "./imageBank";
import { getTripPostcards } from "./programPostcards";
import { ESCAPADAS_POSTCARD_PHOTOS, NORTHERN_PHOTOS } from "./verifiedPlacePhotos";
import { northDayPhotoCopy, northDayPhotoReplacement } from "./northDayPhotos";

const manifest = require("../../public/supabase-images.json");
const langs = ["es", "en", "fr"];
const galleries = [
  ["viajes.norte.ciudades_imperiales.programa_6n_7d.day.1.ci-d1", NORTHERN_PHOTOS.casablanca],
  ["viajes.norte.ciudades_imperiales.programa_6n_7d.day.4.ci-d4", ESCAPADAS_POSTCARD_PHOTOS.fezGate],
  ["viajes.norte.ciudades_imperiales.programa_6n_7d.day.6.ci67-d6", NORTHERN_PHOTOS.marrakech],
  ["viajes.norte.tanger_fez.programa_4n_5d.day.5.tf45-d5", NORTHERN_PHOTOS.fezAirport],
  ["viajes.norte.tanger_fez.programa_5n_6d.day.6.tf56-d6", NORTHERN_PHOTOS.fezAirport],
];

test.each(galleries)("only the audited saved source is replaced in %s", (key, photo) => {
  const saved = manifest.galleries.find((g) => g.key === key).images;
  expect(saved.length).toBeGreaterThan(1);
  expect(northDayPhotoReplacement(key, saved[0].url)).toBe(photo);
  expect(saved.slice(1).every(({ url }) => !northDayPhotoReplacement(key, url))).toBe(true);
  expect(northDayPhotoReplacement("unrelated-gallery", saved[0].url)).toBeNull();
  expect(northDayPhotoReplacement(key, "/api/files/xaluca/library/new-photo.jpg")).toBeNull();
  expect(northDayPhotoReplacement(key, photo.src)).toBeNull();
  expect(northDayPhotoCopy(key, photo.src)).toBe(photo);
  expect(fs.statSync(path.join(__dirname, "../../public", photo.src)).size).toBeGreaterThan(1000);
  expect(photo.credit.licenseUrl).toContain("creativecommons.org");
  for (const lang of langs) {
    expect(photo.caption[lang]).toBeTruthy();
    expect(photo.alt[lang]).toBeTruthy();
    expect(photo.alt[lang]).not.toBe(photo.caption[lang]);
  }
});

test("the CDN's optimized variant of the exact Marrakech image also resolves, but a different crop isn't assumed to match", () => {
  const key = galleries[3][0];
  const base = "https://xalucatours-media.b-cdn.net/xaluca/library/";
  expect(northDayPhotoReplacement(key, `${base}pexels_36209321_68c02463.jpg?width=640&format=avif`)).toBe(NORTHERN_PHOTOS.fezAirport);
  expect(northDayPhotoReplacement(key, `${base}pexels_36209321_560228ee.jpg`)).toBeNull();
});

test("all nine northern itineraries use the verified stamps only where appropriate", () => {
  const verifyStamp = (postcard, photo) => {
    expect(postcard.stamp).toBe(photo.src);
    for (const lang of langs) {
      expect(postcard.stamp_alt[lang]).toBe(photo.alt[lang]);
      expect(postcard.stamp_caption[lang]).toBe(photo.caption[lang]);
    }
    if (photo.credit) expect(postcard.stamp_credit).toBe(photo.credit);
  };
  for (const id of ["tourCiudadesImperiales45", "tourCiudadesImperiales67"]) {
    const [volubilis, riad, rabat] = getTripPostcards(id);
    verifyStamp(volubilis, NORTHERN_PHOTOS.volubilis);
    verifyStamp(rabat, NORTHERN_PHOTOS.oudayas);
    expect(riad.stamp).toBe(IMG.riadFountain); // provenance still unconfirmed
  }
  for (const id of ["tourCiudadesImperiales56", "tourCiudadesImperialesRif67", "tourCiudadesImperialesRif78"]) {
    const [first, fez, last] = getTripPostcards(id);
    verifyStamp(fez, ESCAPADAS_POSTCARD_PHOTOS.fezSunset);
    expect(first.stamp).toBe(IMG.chefBlueCity);
    expect(last.stamp).toBe(IMG.chefAlley);
  }
  for (const id of ["tourTangerFez56", "tourFezTanger67"]) {
    const [tangier, chefchaouen, asilah] = getTripPostcards(id);
    expect(tangier.stamp).toBe(IMG.essaouiraPort); // provenance still unconfirmed
    expect(chefchaouen.stamp).toBe(IMG.chefStreet);
    verifyStamp(asilah, NORTHERN_PHOTOS.asilah);
  }
  for (const id of ["tourTangerFez45", "tourFezTanger56"]) {
    const [tangier, chefchaouen, tetouan] = getTripPostcards(id);
    expect(tangier.stamp).toBe(IMG.essaouiraPort);
    expect(chefchaouen.stamp).toBe(IMG.chefStreet);
    expect(JSON.stringify(getTripPostcards(id))).not.toMatch(/asilah/i);
    verifyStamp(tetouan, NORTHERN_PHOTOS.tetouan);
  }
});
