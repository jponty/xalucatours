import { galleryPhotoIdentity } from "./galleryPhotoIdentity";
import { ESCAPADAS_POSTCARD_PHOTOS, NORTHERN_PHOTOS } from "./verifiedPlacePhotos";

const fountain = "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?fit=crop";
const marrakechSouk = "/api/files/xaluca/library/pexels_36209321_68c02463.jpg";

// Scope each substitution to the audited itinerary, day, and exact file.
// The editor's saved gallery is not rewritten, and later selections win.
const corrections = {
  "viajes.norte.ciudades_imperiales.programa_6n_7d.day.1.ci-d1": [fountain, NORTHERN_PHOTOS.casablanca],
  "viajes.norte.ciudades_imperiales.programa_6n_7d.day.4.ci-d4": [fountain, ESCAPADAS_POSTCARD_PHOTOS.fezGate],
  "viajes.norte.ciudades_imperiales.programa_6n_7d.day.6.ci67-d6": [fountain, NORTHERN_PHOTOS.marrakech],
  "viajes.norte.tanger_fez.programa_4n_5d.day.5.tf45-d5": [marrakechSouk, NORTHERN_PHOTOS.fezAirport],
  "viajes.norte.tanger_fez.programa_5n_6d.day.6.tf56-d6": [marrakechSouk, NORTHERN_PHOTOS.fezAirport],
};

export function northDayPhotoReplacement(galleryKey, src) {
  const correction = corrections[galleryKey];
  if (!correction || !src) return null;
  const [retired, photo] = correction;
  return galleryPhotoIdentity(src) === galleryPhotoIdentity(retired) ? photo : null;
}

export function northDayPhotoCopy(galleryKey, src) {
  const photo = corrections[galleryKey]?.[1];
  return src && photo && galleryPhotoIdentity(src) === galleryPhotoIdentity(photo.src) ? photo : null;
}
