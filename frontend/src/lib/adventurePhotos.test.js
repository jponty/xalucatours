import fs from "fs";
import path from "path";
import { ADVENTURE_SLOT_PHOTOS, ENDURO_PHOTOS, correctEnduroDayGallery, enduroAuthoredAlt, enduroDayPhotoCopy } from "./adventurePhotos";
import { getTripPostcards } from "./programPostcards";
import { isVerifiedPlacePhotoActive } from "./verifiedPlacePhotos";
import { tripHeroImage } from "./tripHero";

test("the seven corrected slots are exact, trilingual, and do not replace newer editor images or cleared slots", () => {
  expect(Object.keys(ADVENTURE_SLOT_PHOTOS)).toHaveLength(7);
  for (const photo of Object.values(ADVENTURE_SLOT_PHOTOS)) {
    for (const retired of photo.supersedes) {
      const cdn = retired.replace('/api/files/', 'https://xalucatours-media.b-cdn.net/');
      expect(isVerifiedPlacePhotoActive(photo, { url: cdn })).toBe(true);
    }
    expect(isVerifiedPlacePhotoActive(photo, { url: '/api/files/xaluca/library/editor.webp' })).toBe(false);
    expect(isVerifiedPlacePhotoActive(photo, { cleared: true })).toBe(false);
    expect(new Set(Object.values(photo.caption)).size).toBe(3);
    expect(new Set(Object.values(photo.alt)).size).toBe(3);
    if (photo.src.startsWith('/gallery-photos')) {
      expect(fs.statSync(path.join(__dirname, '../../public', photo.src)).size).toBeGreaterThan(1000);
      expect(photo.credit.source).toMatch(/^https:\/\//);
      expect(photo.credit.licenseUrl).toMatch(/^https:\/\//);
    }
  }
  expect(tripHeroImage('tourEnduroAventura34')).toBe(ENDURO_PHOTOS.track.src);
  expect(tripHeroImage('tourEnduroAventura45')).toBe(ENDURO_PHOTOS.sunset.src);
});

test.each(['tourEnduroAventura34', 'tourEnduroAventura45'])('the %s postcards match the southern route and describe the actual photographs', (id) => {
  const [track, village, camp] = getTripPostcards(id);
  expect(track.stamp).toBe(ENDURO_PHOTOS.track.src);
  expect(JSON.stringify(track.body)).not.toContain('Atlas');
  expect(village.stamp).toContain('photo-1489749798305');
  expect(camp.stamp).toBe('/gallery-photos/erg-chebbi-camp.jpg');
  for (const photo of [track, village, camp]) {
    for (const lang of ['es', 'en', 'fr']) {
      expect(photo.stamp_alt[lang]).toBeTruthy();
      expect(photo.stamp_alt[lang]).not.toBe(photo.stamp_caption[lang]);
    }
  }
});

test('localized gallery copy is scoped by URL and stays off other trips; the dunes photo stays in the dunes stage', () => {
  const key = 'viajes.aventura.enduro.programa_4n_5d.day.4.dia-4';
  const camel = '/api/files/xaluca/library/pexels_4869960_20b19e0e.jpg';
  const gallery = [{ url: camel }];
  expect(correctEnduroDayGallery(key, gallery, (p) => p.url)).toBe(gallery);
  expect(enduroDayPhotoCopy(key, camel).caption.en).toContain('Merzouga');
  expect(enduroDayPhotoCopy('another.route', camel)).toBeUndefined();
  expect(enduroAuthoredAlt('Enduro/16.jpg')).toBe('');
  expect(enduroAuthoredAlt('Regreso')).toBe('');
  expect(enduroAuthoredAlt('A rider on a track')).toBe('A rider on a track');
});
