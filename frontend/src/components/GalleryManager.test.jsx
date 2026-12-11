import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import GalleryManager from './GalleryManager';
import DayImageGallery from './DayImageGallery';
import JourneyChronology from './JourneyChronology';
import NewYearDayGallery from './NewYearDayGallery';
import { PROGRAM_ENDURO_34 } from '@/lib/programs/enduroAventura34';
import { PROGRAM_ENDURO_45 } from '@/lib/programs/enduroAventura45';
import { ENDURO_RETURN_GALLERY_KEY, enduroDayPhotoCopy } from '@/lib/adventurePhotos';
import { FIN_DE_ANO_ITINERARY } from '@/lib/programs/finDeAno2026';
import { NORTHERN_PHOTOS } from '@/lib/verifiedPlacePhotos';
import { getDayGallery, setDayGalleryLocal } from '@/lib/dayGalleryStore';
import { toast } from 'sonner';

const mockShort = 'viajes.aventura.enduro.programa_3n_4d';
const mockLong = 'viajes.aventura.enduro.programa_4n_5d';
let mockPageNamespace = mockShort;
let mockLang = 'es';
const mockLegacyFin = {slot_id:'findeano.day.27-dic.image', url:'https://images.test/cms-fin.jpg', alt_i18n:{es:'Foto del editor'}};
const mockManifest = {slots:[mockLegacyFin], galleries:[1,2,3,4,5].map(n => ({
  key:`${mockLong}.day.${n}.dia-${n}`,
  images:[{url:`https://images.test/day${n}-a.jpg`},{url:`https://images.test/day${n}-b.jpg`}],
}))};
jest.mock('@/lib/supabaseImages', () => ({loadSupabaseImages: () => Promise.resolve(mockManifest), updateManifestGallery:jest.fn()}));
jest.mock('@/components/slotScope', () => ({
  namespaceForRouteId: id => id === 'tourEnduroAventura34' ? mockShort : id === 'tourEnduroAventura45' ? mockLong : id === 'tourFinDeAno2025' ? 'findeano2026' : id,
  useSlotId: name => `${mockPageNamespace}.${name}`,
}));
jest.mock('@/contexts/LanguageContext', () => ({pick:(t,l) => t?.[l] || t?.es, useLanguage: () => ({lang:mockLang})}));
jest.mock('@/contexts/EditModeContext', () => ({useEditMode: () => ({imageEditMode:false})}));
jest.mock('@/contexts/EditableGroupContext', () => ({EditableGroup:({children}) => children}));
jest.mock('@/components/EditableImage', () => ({
  __esModule:true, default: () => null, getSlotUrl: () => null, getImageSlot: () => undefined,
  subscribeImageSlot: () => () => {}, useImageSlotValue: slot => slot === mockLegacyFin.slot_id ? mockLegacyFin : undefined,
  ensureSlotsLoaded: () => Promise.resolve(),
}));
jest.mock('@/components/Img', () => ({Img:({src,alt}) => <img src={src} alt={alt || ''} />}));
jest.mock('@/components/ImageLibraryPicker', () => () => null);
jest.mock('@/components/ImageContactBubble', () => () => null);
jest.mock('sonner', () => ({toast:{success:jest.fn(),error:jest.fn()}}));

test('admin, public day and chronology share the gallery; saves stay on the new key and failures do not publish', async () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const originalFetch = global.fetch;
  global.fetch = jest.fn(async (_url, options) => ({ok:true,json:async () => JSON.parse(options.body)}));
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  try {
    await act(async () => root.render(<><GalleryManager /><DayImageGallery day={PROGRAM_ENDURO_34.days[2]} dayIndex={3} dayNum="03" dayLabel="Día" /><JourneyChronology days={PROGRAM_ENDURO_34.days} variant="enduro" /></>));
    expect(container.querySelector('[data-testid="gallery-trip-tourEnduroAventura67"]')).toBeNull();
    await act(async () => container.querySelector('[data-testid="gallery-trip-tourEnduroAventura34"]').click());
    expect(container.querySelector('[data-testid="gallery-trip-open-tourEnduroAventura34"]').getAttribute('href')).toBe('/viajes/aventura/enduro/programa_3n_4d');
    expect(container.querySelectorAll('[data-testid^="gallery-day-"]')).toHaveLength(4);
    const target = `${mockShort}.day.3.dia-3`;
    const editorImage = () => container.querySelector(`[data-testid="gallery-day-${target}"] img`).getAttribute('src');
    const publicImage = () => container.querySelector('[data-testid="day-gallery-viewer-dia-3"] img').getAttribute('src');
    const chronologyImage = () => container.querySelector('[data-testid="journey-chronology-day-3"] img').getAttribute('src');
    expect(editorImage()).toBe('https://images.test/day4-a.jpg');
    expect(publicImage()).toBe(editorImage());
    expect(chronologyImage()).toBe(editorImage());
    await act(async () => container.querySelector(`[data-testid="gallery-setmain-${target}-1"]`).click());
    expect(global.fetch.mock.calls[0][0]).toContain(target);
    expect(editorImage()).toBe('https://images.test/day4-b.jpg');
    expect(publicImage()).toBe(editorImage());
    expect(chronologyImage()).toBe(editorImage());
    expect(getDayGallery(`${mockLong}.day.4.dia-4`)[0].url).toBe('https://images.test/day4-a.jpg');
    toast.success.mockClear();
    global.fetch.mockResolvedValueOnce({ok:false});
    await act(async () => container.querySelector(`[data-testid="gallery-setmain-${target}-1"]`).click());
    expect(toast.success).not.toHaveBeenCalled();
    expect(toast.error).toHaveBeenCalled();
    expect(editorImage()).toBe(publicImage());
  } finally {
    await act(async () => root.unmount());
    container.remove();
    global.fetch = originalFetch;
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});

test('public day gallery omits fillers and duplicate overrides without trimming the saved list', async () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  const day = { id: 'check-unique', image: 'https://images.test/first.jpg', title: { es: 'Etapa' } };
  const key = `${mockShort}.day.9.${day.id}`;
  const one = { url: 'https://images.unsplash.com/photo-example?w=500', alt: 'Descripción del editor' };
  const two = { url: 'https://images.test/second.jpg', alt: 'Segunda imagen' };
  const saved = [one, { url: 'https://images.unsplash.com/photo-example?w=1200' }, two];
  const next = () => container.querySelector('[data-testid="day-gallery-next-check-unique"]');
  try {
    await act(async () => root.render(<DayImageGallery day={day} dayIndex={9} dayNum="09" dayLabel="Día" />));
    expect(next()).toBeNull();
    expect(container.querySelectorAll('[data-thumb-idx]')).toHaveLength(0);
    await act(async () => setDayGalleryLocal(key, saved));
    expect(container.querySelectorAll('[data-thumb-idx]')).toHaveLength(2);
    expect(container.querySelector('[alt="Descripción del editor"]').getAttribute('src')).toBe(one.url);
    await act(async () => next().click());
    expect(container.querySelector('[alt="Segunda imagen"]').getAttribute('src')).toBe(two.url);
    expect(getDayGallery(key)).toEqual(saved);
  } finally {
    await act(async () => root.unmount());
    setDayGalleryLocal(key, null);
    container.remove();
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});

test('reviewed Gran Sur photos keep editor copy, filter the duplicate and describe the selected image in both viewers', async () => {
  const day = { id: 'trk89-d2', title: { es: 'Chefchaouen · Volubilis · Moulay Idriss · Meknes · Fez' } };
  mockPageNamespace = 'viajes.gransur.tanger-rak.programa_8n_9d';
  const key = `${mockPageNamespace}.day.2.${day.id}`;
  const base = 'https://xalucatours-media.b-cdn.net/xaluca/library/';
  const editorAlt = 'Mercado visto desde la plaza';
  const images = [
    {url: `${base}pexels_19629321_badf9334.jpg`, alt: day.title.es},
    {url: `${base}pexels_19629321_b748d6ed.jpg`, alt: 'Pexels · Janeth Charris.jpg'},
    {url: `${base}pexels_4652060_ed88e887.jpg`, alt: editorAlt},
  ];
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  const byTest = (id) => document.querySelector(`[data-testid="${id}-${day.id}"]`);
  try {
    await act(async () => root.render(<DayImageGallery day={day} dayIndex={2} dayNum="02" dayLabel="Día" />));
    await act(async () => setDayGalleryLocal(key, images));
    const viewer = byTest('day-gallery-viewer');
    expect(container.querySelectorAll('[data-thumb-idx]')).toHaveLength(2);
    expect(viewer.querySelector('img').getAttribute('alt')).toBe('Casas en lo alto de una colina verde vistas desde el valle');
    expect(byTest('day-gallery-caption').textContent).toBe('Pueblo sobre la colina');
    await act(async () => byTest('day-gallery-open').click());
    expect(byTest('day-gallery-lightbox-image').getAttribute('alt')).toBe(viewer.querySelector('img').getAttribute('alt'));
    expect(byTest('day-gallery-lightbox-caption').textContent).toBe('Pueblo sobre la colina');
    await act(async () => byTest('day-gallery-lightbox-next').click());
    expect(byTest('day-gallery-lightbox-image').getAttribute('alt')).toBe(editorAlt);
    expect(getDayGallery(key)).toEqual(images);
  } finally {
    await act(async () => root.unmount());
    setDayGalleryLocal(key, null);
    mockPageNamespace = mockShort;
    container.remove();
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});

test.each(['es', 'en', 'fr'])('Northern corrections keep the editor gallery and show the same caption and alt in %s', async (lang) => {
  mockLang = lang;
  mockPageNamespace = 'viajes.norte.ciudades_imperiales.programa_6n_7d';
  const day = {
    id: 'ci-d1',
    image: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?fit=crop&w=800',
    title: { es: 'Casablanca', en: 'Casablanca', fr: 'Casablanca' },
    body: { es: 'Primera etapa', en: 'First stage', fr: 'Première étape' },
  };
  const key = `${mockPageNamespace}.day.1.${day.id}`;
  const corrected = NORTHERN_PHOTOS.casablanca;
  const editorial = { url: 'https://images.test/editor-casablanca.jpg', alt: 'Editorial photo description' };
  const saved = [{ url: day.image, alt: 'Retired photo description' }, editorial];
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  const byTest = (id) => document.querySelector(`[data-testid="${id}"]`);
  const gallery = () => byTest(`day-gallery-viewer-${day.id}`).querySelector('img');
  const chronology = () => byTest('journey-chronology-day-1').querySelector('img');
  try {
    await act(async () => root.render(<>
      <DayImageGallery day={day} dayIndex={1} dayNum="01" dayLabel="Día" />
      <JourneyChronology days={[day]} lang={lang} variant="enduro" />
    </>));
    expect(chronology().getAttribute('src')).toBe(corrected.src); // legacy fallback
    await act(async () => setDayGalleryLocal(key, saved));
    for (const image of [gallery(), chronology()]) {
      expect(image.getAttribute('src')).toBe(corrected.src);
      expect(image.getAttribute('alt')).toBe(corrected.alt[lang]);
    }
    expect(byTest(`day-gallery-caption-${day.id}`).textContent).toBe(corrected.caption[lang]);
    expect(byTest('journey-chronology-caption-1').textContent).toBe(corrected.caption[lang]);
    await act(async () => byTest(`day-gallery-open-${day.id}`).click());
    expect(byTest(`day-gallery-lightbox-image-${day.id}`).getAttribute('alt')).toBe(corrected.alt[lang]);
    expect(byTest(`day-gallery-lightbox-caption-${day.id}`).textContent).toBe(corrected.caption[lang]);
    expect(getDayGallery(key)).toEqual(saved);
    await act(async () => byTest(`day-gallery-lightbox-next-${day.id}`).click());
    expect(byTest(`day-gallery-lightbox-image-${day.id}`).getAttribute('alt')).toBe(editorial.alt);
    await act(async () => setDayGalleryLocal(key, [editorial, saved[0]]));
    expect(chronology().getAttribute('src')).toBe(editorial.url);
    expect(chronology().getAttribute('alt')).toBe(editorial.alt);
    expect(byTest('journey-chronology-caption-1')).toBeNull();
  } finally {
    await act(async () => root.unmount());
    setDayGalleryLocal(key, null);
    mockPageNamespace = mockShort;
    mockLang = 'es';
    container.remove();
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});

test.each(['es', 'en', 'fr'])('Enduro return shows the existing airport photo and preserves editorial media in %s', async (lang) => {
  mockLang = lang;
  mockPageNamespace = mockLong;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const day = PROGRAM_ENDURO_45.days[4];
  const airport = '/api/files/xaluca/slots/landmark.errachidia-airport.gallery.1/e4525b3c8b58410297360cffa912e842.webp';
  const photo = enduroDayPhotoCopy(ENDURO_RETURN_GALLERY_KEY, airport);
  const dune = { url: '/api/files/xaluca/slots/landmark.mirador-desierto.gallery.1/fc093d3636374e9ea8f25545369d0ff2.webp', alt: 'Regreso' };
  const camel = { url: '/api/files/xaluca/library/pexels_4869960_922b5d94.webp' };
  const editor = { url: 'https://images.test/selected.png', alt: 'A carefully written photo description' };
  const terminal = { url: airport, alt: 'landmark.errachidia-airport.gallery.1.webp' };
  const saved = [dune, camel, editor, terminal];
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  const byTest = (id) => document.querySelector(`[data-testid="${id}"]`);
  const chronologyImage = () => byTest('journey-chronology-day-5').querySelector('img');
  try {
    await act(async () => root.render(<>
      <DayImageGallery day={day} dayIndex={5} dayNum="05" dayLabel="Día" />
      <JourneyChronology days={PROGRAM_ENDURO_45.days} lang={lang} variant="enduro" />
    </>));
    await act(async () => setDayGalleryLocal(ENDURO_RETURN_GALLERY_KEY, saved));
    expect(container.querySelectorAll('[data-thumb-idx]')).toHaveLength(2);
    expect(chronologyImage().getAttribute('src').endsWith(airport)).toBe(true);
    expect(chronologyImage().getAttribute('alt')).toBe(photo.alt[lang]);
    expect(byTest('journey-chronology-caption-5').textContent).toBe(photo.caption[lang]);
    await act(async () => byTest('day-gallery-open-dia-5').click());
    expect(byTest('day-gallery-lightbox-image-dia-5').getAttribute('alt')).toBe(photo.alt[lang]);
    expect(byTest('day-gallery-lightbox-caption-dia-5').textContent).toBe(photo.caption[lang]);
    await act(async () => byTest('day-gallery-lightbox-next-dia-5').click());
    expect(byTest('day-gallery-lightbox-image-dia-5').getAttribute('alt')).toBe(editor.alt);
    expect(getDayGallery(ENDURO_RETURN_GALLERY_KEY)).toEqual(saved);
    await act(async () => setDayGalleryLocal(ENDURO_RETURN_GALLERY_KEY, [editor, dune, terminal]));
    expect(chronologyImage().getAttribute('src')).toBe(editor.url);
    expect(chronologyImage().getAttribute('alt')).toBe(editor.alt);
  } finally {
    await act(async () => root.unmount());
    setDayGalleryLocal(ENDURO_RETURN_GALLERY_KEY, null);
    mockPageNamespace = mockShort;
    mockLang = 'es';
    container.remove();
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});

test('Fin de Año preserves the legacy photo, supports keyboard navigation and shares editable photos with the chronology', async () => {
  const day = FIN_DE_ANO_ITINERARY[0];
  const key = `findeano2026.day.1.${day.id}`;
  mockPageNamespace = 'findeano2026';
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const originalFetch = global.fetch;
  global.fetch = jest.fn(async (_url, options) => ({ok:true,json:async () => JSON.parse(options.body)}));
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  const gallery = () => container.querySelector(`[data-testid="findeano-gallery-${day.id}"]`);
  const src = () => gallery().querySelector('img')?.getAttribute('src');
  try {
    await act(async () => root.render(<>
      <GalleryManager />
      <NewYearDayGallery day={day} index={0} lang="es" />
      <JourneyChronology days={[day]} variant="newYear" />
    </>));
    await act(async () => container.querySelector('[data-testid="gallery-trip-tourFinDeAno2025"]').click());
    expect(container.querySelectorAll('[data-testid^="gallery-day-"]')).toHaveLength(6);
    expect(src()).toBe(day.image);
    const next = gallery().querySelector('[aria-label="Foto siguiente"]');
    await act(async () => next.click());
    expect(src()).toBe(mockLegacyFin.url);
    expect(gallery().querySelector('figcaption').textContent).toContain('Foto del editor');
    await act(async () => next.dispatchEvent(new KeyboardEvent('keydown', { key:'ArrowLeft', bubbles:true })));
    expect(src()).toBe(day.image);
    await act(async () => container.querySelector(`[data-testid="gallery-setmain-${key}-1"]`).click());
    expect(global.fetch.mock.calls[0][0]).toContain(key);
    expect(getDayGallery(key)[0].url).toBe(mockLegacyFin.url);
    expect(container.querySelector('[data-testid="journey-chronology-day-1"] img').getAttribute('src')).toBe(mockLegacyFin.url);
    await act(async () => setDayGalleryLocal(key, []));
    expect(gallery()).toBeNull();
  } finally {
    await act(async () => root.unmount());
    setDayGalleryLocal(key, null);
    mockPageNamespace = mockShort;
    container.remove();
    global.fetch = originalFetch;
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});
