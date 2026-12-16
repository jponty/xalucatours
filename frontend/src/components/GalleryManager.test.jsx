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
import { NORTHERN_PHOTOS, SIDIALI_LAKE_PHOTOS, VERIFIED_PLACE_PHOTOS } from '@/lib/verifiedPlacePhotos';
import { ESSAOUIRA_PORT_PHOTO } from '@/lib/marrakechEssaouiraDayPhotos';
import { PROGRAM_OZF_67 } from '@/lib/programs/ouarzazateSidialiFez67';
import { PROGRAM_EM_67, PROGRAM_ME_67, PROGRAM_ME_78, PROGRAM_MEM_67, PROGRAM_MES_67 } from '@/lib/programData';
import { atlasDayPhotoCopy } from '@/lib/atlasDayPhotos';
import { northDayPhotoCopy } from '@/lib/northDayPhotos';
import { galleryPhotoIdentity } from '@/lib/galleryPhotoIdentity';
import { PROGRAM_CI_RIF_78 } from '@/lib/programs/ciudadesImperialesRif78';
import { correctSixNightDayGallery, sixNightDayPhotoCopy, SIX_NIGHT_DAY_KEYS as sixNightKeys } from '@/lib/sixNightDayPhotos';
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
  areImageSlotsReady: () => true, ensureSlotsLoaded: () => Promise.resolve(),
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

test('the Essaouira transfer gallery replaces only the audited duplicate and leaves future editor selections intact', async () => {
  const previous = global.IS_REACT_ACT_ENVIRONMENT;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const namespace = 'viajes.marrakech_essaouira.programa_6n_7d';
  const key = `${namespace}.day.4.dia-3`;
  mockPageNamespace = namespace;
  mockLang = 'fr';
  const day = PROGRAM_MES_67.days[3];
  const duplicate = { url: '/api/files/xaluca/library/unsplash_bzFHhYKdIa0_87f2f7d1.jpg', alt: 'Marrakech → Essaouira' };
  const extra = { url: 'https://images.test/medina.jpg', alt: 'La médina' };
  const container = document.createElement('div');
  const root = createRoot(container);
  const photo = () => container.querySelector('[data-testid="day-gallery-viewer-dia-3"] img');
  try {
    await act(async () => {
      setDayGalleryLocal(key, [duplicate, extra]);
      root.render(<DayImageGallery day={day} dayIndex={4} dayNum="04" dayLabel="Jour" />);
    });
    expect(photo().getAttribute('src')).toBe(ESSAOUIRA_PORT_PHOTO.src);
    expect(photo().getAttribute('alt')).toBe(ESSAOUIRA_PORT_PHOTO.alt.fr);
    expect(container.querySelector('[data-testid="day-gallery-caption-dia-3"]').textContent).toBe(ESSAOUIRA_PORT_PHOTO.caption.fr);
    expect(getDayGallery(key)).toEqual([duplicate, extra]);
    await act(async () => container.querySelector('[data-testid="day-gallery-next-dia-3"]').click());
    expect(photo().getAttribute('src')).toBe(extra.url);
    await act(async () => setDayGalleryLocal(key, [extra]));
    expect(photo().getAttribute('src')).toBe(extra.url);
    expect(photo().getAttribute('alt')).toBe(extra.alt);
  } finally {
    await act(async () => root.unmount());
    setDayGalleryLocal(key, null);
    mockPageNamespace = mockShort;
    mockLang = 'es';
    global.IS_REACT_ACT_ENVIRONMENT = previous;
  }
});

test('all eight Imperial Cities and Rif lead photos have localized alt in the gallery and timeline', async () => {
  const previous = global.IS_REACT_ACT_ENVIRONMENT;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const namespace = 'viajes.norte.ciudadesimperiales_rif.programa_7n_8d';
  const azrou = VERIFIED_PLACE_PHOTOS['poi.cedros-atlas.gallery.1'];
  const { days } = PROGRAM_CI_RIF_78;
  const saved = require('../../public/supabase-images.json').galleries.filter(({ key }) => key.startsWith(`${namespace}.day.`));
  expect(saved).toHaveLength(8);
  mockPageNamespace = namespace;
  const container = document.createElement('div');
  const root = createRoot(container);
  const viewer = (day) => container.querySelector(`[data-testid="day-gallery-viewer-${day.id}"] img`);
  const card = (i) => container.querySelector(`[data-testid="journey-chronology-day-${i + 1}"] img`);
  try {
    await act(async () => saved.forEach(({ key, images }) => setDayGalleryLocal(key, images)));
    for (const lang of ['es', 'en', 'fr']) {
      mockLang = lang;
      await act(async () => root.render(<>
        {days.map((day, i) => <DayImageGallery key={day.id} day={day} dayIndex={i + 1} dayNum={`0${i + 1}`} />)}
        <JourneyChronology days={days} lang={lang} variant="cirf" />
      </>));
      days.forEach((day, i) => {
        const key = `${namespace}.day.${i + 1}.${day.id}`;
        const original = saved.find((record) => record.key === key).images;
        const src = i === 5 ? azrou.src : original[0].url;
        const alt = northDayPhotoCopy(key, src).alt[lang];
        expect(alt).not.toBe(day.title.es);
        for (const image of [viewer(day), card(i)]) {
          expect(image.alt).toBe(alt);
          expect(galleryPhotoIdentity(image.getAttribute('src'))).toBe(galleryPhotoIdentity(src));
        }
        expect(getDayGallery(key)).toEqual(original);
      });
    }
    const day6record = saved.find(({ key }) => key.endsWith('.6.cirf-d-fmrk'));
    const newPhoto = { url: 'https://images.test/new-day-6.jpg', alt_i18n: { fr: 'Photo ajoutée par la rédaction' } };
    await act(async () => setDayGalleryLocal(day6record.key, [newPhoto, ...day6record.images.slice(1)]));
    expect(viewer(days[5]).getAttribute('src')).toBe(newPhoto.url);
    expect(card(5).alt).toBe(newPhoto.alt_i18n.fr);
    const day2record = saved.find(({ key }) => key.endsWith('.2.cirf-d2'));
    await act(async () => setDayGalleryLocal(day2record.key, [{ ...day2record.images[0], alt_i18n: { fr: 'Description rédigée' } }]));
    expect(viewer(days[1]).alt).toBe('Description rédigée');
    expect(card(1).alt).toBe('Description rédigée');
  } finally {
    await act(async () => root.unmount());
    saved.forEach(({ key }) => setDayGalleryLocal(key, null));
    mockPageNamespace = mockShort;
    mockLang = 'es';
    global.IS_REACT_ACT_ENVIRONMENT = previous;
  }
});

test('the six-night corrections agree between the public daily viewer and the chronology in every language', async () => {
  const previous = global.IS_REACT_ACT_ENVIRONMENT;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const view = document.createElement('div');
  const root = createRoot(view);
  const cases = [
    [PROGRAM_ME_67, 4, sixNightKeys.atlas], [PROGRAM_ME_67, 6, sixNightKeys.erg],
    [PROGRAM_EM_67, 4, sixNightKeys.todra], [PROGRAM_EM_67, 5, sixNightKeys.mgoun],
    [PROGRAM_MEM_67, 1, sixNightKeys.arrival], [PROGRAM_MEM_67, 3, sixNightKeys.crossing],
  ];
  const manifest = require('../../public/supabase-images.json');
  const matches = (src) => galleryPhotoIdentity(src);
  try {
    await act(async () => cases.forEach(([, , key]) => setDayGalleryLocal(key, manifest.galleries.find((g) => g.key === key).images)));
    for (const [program, dayIndex, key] of cases) {
      mockPageNamespace = key.split('.day.')[0];
      const day = program.days[dayIndex - 1];
      const source = getDayGallery(key);
      const corrected = correctSixNightDayGallery(key, source);
      for (const lang of ['es', 'en', 'fr']) {
        mockLang = lang;
        await act(async () => root.render(<React.Fragment key={key}>
          <DayImageGallery day={day} dayIndex={dayIndex} dayNum={`0${dayIndex}`} />
          <JourneyChronology days={program.days} lang={lang} />
        </React.Fragment>));
        const viewer = view.querySelector(`[data-testid="day-gallery-viewer-${day.id}"] img`);
        const timeline = view.querySelector(`[data-testid="journey-chronology-day-${dayIndex}"] img`);
        for (const image of [viewer, timeline]) {
          expect(matches(image.getAttribute('src'))).toBe(matches(corrected[0].url));
          expect(image.alt).toBe(sixNightDayPhotoCopy(key, corrected[0].url).alt[lang]);
        }
        expect(view.querySelectorAll('[data-thumb-idx]')).toHaveLength(corrected.length);
      }
      expect(getDayGallery(key)).toBe(source);
    }
  } finally {
    await act(async () => root.unmount());
    cases.forEach(([, , key]) => setDayGalleryLocal(key, null));
    mockPageNamespace = mockShort;
    mockLang = 'es';
    global.IS_REACT_ACT_ENVIRONMENT = previous;
  }
});

const atlasNamespace = 'viajes.marrakech_ergchebbi.programa_7n_8d';
const media = 'https://xalucatours-media.b-cdn.net/xaluca/';
const copiedKhamlia = [
  'slots/landmark.khamlia-gnawa.gallery.0/d2db667652e048acb67137312faece33.webp',
  'slots/landmark.khamlia-gnawa.gallery.1/a539a1ee5647446aa9eec36c512fe257.webp',
  'slots/landmark.khamlia-gnawa.gallery.2/8f15dd2b891b4c40ae083ca6cd473f07.webp',
  'slots/landmark.khamlia-gnawa.gallery.1/a67192a4cd86400395f4f522bf8515a6.webp',
  'slots/poi.kasbah-tombouctou.gallery.0/5b59d766057147429f647577be21971a.webp',
  'slots/sur-gallery-kasbahs.image.3/f7279c630350497c8df127c208014bc0.webp',
  'slots/poi.kasbah-xaluca-erfoud.gallery.1/7d10f82ccc5441dfaeb609d1d515ad01.webp',
  'slots/landmark.kasbah-xaluca.gallery.1/5aa07813e7a14470ae90af16a253fd64.webp',
  'slots/poi.kasbah-xaluca-erfoud.gallery.1/3ba8e97f9f464cf699d8074ab681694b.webp',
  'slots/landmark.kasbah-xaluca.gallery.0/3a1802acbcb7473ca7d219db02b7d519.webp',
].map(path => ({ url: media + path, alt: PROGRAM_ME_78.days[6].title.es }));
const duplicatedZiz = { url: media + 'library/pexels_36430916_81fc2607.jpg', alt: 'Pexels · Taha Bensalmia.jpg' };
const atlasKey = index => `${atlasNamespace}.day.${index}.${PROGRAM_ME_78.days[index - 1].id}`;
const editedStage = { url: 'https://images.test/atlas-by-the-editor.jpg', alt: 'Description de l’éditeur' };

test.each(['es', 'en', 'fr'])('the Atlas fixes keep the correct Khamlia and Ziz photos and localize captions in %s', async (lang) => {
  const previous = global.IS_REACT_ACT_ENVIRONMENT;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  mockPageNamespace = atlasNamespace;
  mockLang = lang;
  const rootNode = document.createElement('div');
  const root = createRoot(rootNode);
  const days = PROGRAM_ME_78.days;
  const key4 = atlasKey(4);
  const galleries = [4, 5, 7, 8].map(index => ({
    key: atlasKey(index),
    images: index === 4 || index === 7 ? copiedKhamlia : [duplicatedZiz, editedStage],
  }));
  const query = id => rootNode.querySelector(`[data-testid="${id}"]`);
  const mgoun = VERIFIED_PLACE_PHOTOS['poi.gargantas-mgoun.gallery.0'];
  const boutaghrar = VERIFIED_PLACE_PHOTOS['poi.boutaghrar.gallery.1'];
  const expected = [[4, mgoun.src], [5, '/gallery-photos/todra-gorge-road.jpg'], [7, copiedKhamlia[0].url], [8, duplicatedZiz.url]];
  const actualMain = () => query('day-gallery-viewer-dia-4').querySelector('img');
  try {
    await act(async () => {
      galleries.forEach(({ key, images }) => setDayGalleryLocal(key, images));
      root.render(<>
        <DayImageGallery day={days[3]} dayIndex={4} dayNum="04" dayLabel="Atlas" />
        <JourneyChronology days={days} lang={lang} variant="me" />
      </>);
    });
    for (const [index, src] of expected) {
      const copy = atlasDayPhotoCopy(atlasKey(index), src);
      expect(query(`journey-chronology-day-${index}`).querySelector('img').getAttribute('src')).toBe(src);
      expect(query(`journey-chronology-day-${index}`).querySelector('img').getAttribute('alt')).toBe(copy.alt[lang]);
      expect(query(`journey-chronology-caption-${index}`).textContent).toBe(copy.caption[lang]);
    }
    expect(rootNode.querySelectorAll('[data-thumb-idx]')).toHaveLength(2);
    expect(actualMain().getAttribute('src')).toBe(mgoun.src);
    expect(query('day-gallery-caption-dia-4').textContent).toBe(mgoun.caption[lang]);
    expect(actualMain().getAttribute('alt')).toBe(mgoun.alt[lang]);
    await act(async () => query('day-gallery-next-dia-4').click());
    expect(actualMain().getAttribute('src')).toBe(boutaghrar.src);
    expect(getDayGallery(key4)).toBe(copiedKhamlia);
    expect(getDayGallery(atlasKey(7))).toBe(copiedKhamlia);

    await act(async () => setDayGalleryLocal(key4, [editedStage]));
    expect(actualMain().getAttribute('src')).toBe(editedStage.url);
    expect(actualMain().getAttribute('alt')).toBe(editedStage.alt);
    expect(query('journey-chronology-day-4').querySelector('img').getAttribute('src')).toBe(editedStage.url);

  } finally {
    await act(async () => root.unmount());
    galleries.forEach(({ key }) => setDayGalleryLocal(key, null));
    mockPageNamespace = mockShort;
    mockLang = 'es';
    global.IS_REACT_ACT_ENVIRONMENT = previous;
  }
});

test.each(['es', 'en', 'fr'])('the Gran Sur stage uses the credited lake photo in both views in %s', async (lang) => {
  const previous = global.IS_REACT_ACT_ENVIRONMENT;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  mockPageNamespace = 'viajes.gransur.ozz_sidiali_fez.programa_6n_7d';
  mockLang = lang;
  const days = PROGRAM_OZF_67.days;
  const day = days[4];
  const key = `${mockPageNamespace}.day.5.${day.id}`;
  const saved = [copiedKhamlia[4], editedStage];
  const container = document.createElement('div');
  const root = createRoot(container);
  const lake = SIDIALI_LAKE_PHOTOS[1];
  const query = id => container.querySelector(`[data-testid="${id}"]`);
  try {
    await act(async () => {
      setDayGalleryLocal(key, saved);
      root.render(<>
        <DayImageGallery day={day} dayIndex={5} dayNum="05" dayLabel="Atlas" />
        <JourneyChronology days={days} lang={lang} variant="ozf" />
      </>);
    });
    for (const image of [query('journey-chronology-day-5').querySelector('img'), query(`day-gallery-viewer-${day.id}`).querySelector('img')]) {
      expect(image.getAttribute('src')).toBe(lake.src);
      expect(image.getAttribute('alt')).toBe(lake.alt[lang]);
    }
    expect(query('journey-chronology-caption-5').textContent).toBe(lake.caption[lang]);
    expect(query(`day-gallery-caption-${day.id}`).textContent).toBe(lake.caption[lang]);
    expect(getDayGallery(key)).toBe(saved);
  } finally {
    await act(async () => root.unmount());
    setDayGalleryLocal(key, null);
    mockPageNamespace = mockShort;
    mockLang = 'es';
    global.IS_REACT_ACT_ENVIRONMENT = previous;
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
    const logo = gallery().querySelector(`[data-testid="findeano-gallery-${day.id}-logo"]`);
    const monogram = gallery().querySelector(`[data-testid="findeano-gallery-${day.id}-monogram"]`);
    for (const badge of [logo, monogram]) {
      expect(badge.getAttribute('aria-hidden')).toBe('true');
      expect(badge.classList.contains('pointer-events-none')).toBe(true);
    }
    const next = gallery().querySelector('[aria-label="Foto siguiente"]');
    await act(async () => next.click());
    expect(src()).toBe(mockLegacyFin.url);
    expect(gallery().contains(logo)).toBe(true);
    expect(gallery().contains(monogram)).toBe(true);
    expect(gallery().querySelector('figcaption').textContent).toContain('Foto del editor');
    await act(async () => next.dispatchEvent(new KeyboardEvent('keydown', { key:'ArrowLeft', bubbles:true })));
    expect(src()).toBe(day.image);
    const newThumb = gallery().querySelector('[aria-label*="Kasbah de Taourirt"]');
    expect(newThumb.querySelector('img').getAttribute('alt')).toBe('');
    expect(newThumb.querySelector('img').getAttribute('src')).toBe('/gallery-photos/ouarzazate-taourirt-thumb.jpg');
    await act(async () => newThumb.click());
    expect(src()).toBe('/gallery-photos/ouarzazate-taourirt.jpg');
    expect(newThumb.getAttribute('aria-pressed')).toBe('true');
    expect(gallery().querySelector('img').getAttribute('alt')).toContain('Muralla y torres');
    expect(gallery().querySelector('figcaption').textContent).toContain('Antony Stanley');
    await act(async () => container.querySelector(`[data-testid="gallery-setmain-${key}-1"]`).click());
    expect(global.fetch.mock.calls[0][0]).toContain(key);
    expect(getDayGallery(key)[0].url).toBe(mockLegacyFin.url);
    expect(container.querySelector('[data-testid="journey-chronology-day-1"] img').getAttribute('src')).toBe(mockLegacyFin.url);
    await act(async () => setDayGalleryLocal(key, [{ url: mockLegacyFin.url, alt: 'Selección explícita del editor' }]));
    expect(src()).toBe(mockLegacyFin.url);
    expect(gallery().querySelector('[aria-label*="Kasbah de Taourirt"]')).toBeNull();
    expect(gallery().querySelector('img').getAttribute('alt')).toBe('Foto del editor');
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
