import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { resolvePath, pathFor } from "@/lib/routes";
import { galleryPhotoIdentity } from "@/lib/galleryPhotoIdentity";
import { loadSupabaseImages } from "@/lib/supabaseImages";
import { SlotScope } from "@/components/slotScope";
import {
  BESPOKE_EDITOR_PHOTOS, BUSINESS_EVENTS_PHOTO, CASE_ILLUSTRATIONS, CASE_ILLUSTRATION_LABEL, LOCAL_TEAM_PHOTO,
} from "@/lib/serviceEditorialPhotos";
import { IncentiveCases, IncentiveVerticalRow } from "./IncentivosPage";
import { TripPillars } from "./QueHacemosPage";
import { TripTypesGrid } from "./ViajesAMedidaPage";

let mockLang = "es", mockPath = "/incentivos";
jest.mock("@/contexts/LanguageContext", () => ({ useLanguage: () => ({ lang: mockLang }), pick: (value, lang) => value?.[lang] || value?.es }));
jest.mock("@/contexts/EditModeContext", () => ({ useEditMode: () => ({ editMode: false }) }));
jest.mock("@/lib/supabaseImages", () => ({ loadSupabaseImages: jest.fn() }));
jest.mock("react-router-dom", () => ({
  useLocation: () => ({ pathname: mockPath }),
  Link: ({ to, children, ...rest }) => <a href={to} {...rest}>{children}</a>,
}));
jest.mock("@/components/BestMonthFab", () => ({ BestMonthButton: () => null }));
jest.mock("@/components/JourneyPageSections", () => ({}));
jest.mock("@/components/ContactForm", () => () => null);
jest.mock("@/components/FeaturedDepartureBanner", () => () => null);
jest.mock("@/components/ImageLibraryPicker", () => () => null);
jest.mock("@/components/EditableImageMeta", () => () => null);
jest.mock("@/components/SlotUsagePanel", () => () => null);
jest.mock("@/components/ImageContactBubble", () => () => null);
jest.mock("@/components/CardBrandOverlay", () => () => null);

const caseSlot = (id, scope = "") => `incentivos.${scope}cases.${id}.image`;
const bespokeSlot = id => `bespoke.type.${id}.image`;
const businessSlot = "incentivos.verticals.negocios.image";
const teamSlot = "quehacemos.pillars.equipo.image";
const saved = (slot, url, fields = {}) => ({ slot_id: slot, url, ...fields });
const cdn = url => url.replace("/api/files/", "https://xalucatours-media.b-cdn.net/") + "?width=1280&format=avif";
const title = { es: "Negocios", en: "Business", fr: "Affaires" };

test("fixes the five reviewed slots, labels illustrations and preserves original bespoke photos in ES, EN and FR", async () => {
  const updated = "/gallery-photos/new-editor-selection.jpg";
  const editorAlt = { es: "Descripción del editor", en: "Editor’s description", fr: "Description de l’éditeur" };
  loadSupabaseImages.mockResolvedValue({ slots: [
    saved(businessSlot, cdn(BUSINESS_EVENTS_PHOTO.supersedes[0])),
    saved(teamSlot, cdn(LOCAL_TEAM_PHOTO.supersedes[0])),
    ...Object.entries(CASE_ILLUSTRATIONS).map(([id, photo]) => saved(caseSlot(id), cdn(photo.supersedes[0]), { alt_i18n: { es: "Alt anterior" } })),
    saved(caseSlot("bmw-launch", "later."), updated, { alt_i18n: editorAlt }),
    saved(caseSlot("vodafone-emea", "later."), null, { cleared: true }),
    ...Object.entries(BESPOKE_EDITOR_PHOTOS).map(([id, photo]) => saved(bespokeSlot(id), cdn(photo.editorSource))),
  ] });

  const container = document.createElement("div");
  const root = createRoot(container);
  const actEnvironment = global.IS_REACT_ACT_ENVIRONMENT;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const render = async (route, jsx) => {
    mockPath = pathFor(mockLang, route);
    expect(resolvePath(mockPath).routeId).toBe(route);
    await act(async () => root.render(jsx));
  };
  const image = slot => container.querySelector(`img[data-cms-image-slot="${slot}"]`);
  try {
    for (const lang of ["es", "en", "fr"]) {
      mockLang = lang;
      await render("events", <>
        <SlotScope id="verticals"><IncentiveVerticalRow item={{ id: "negocios", title, body: title }} index={0} lang={lang} /></SlotScope>
        <IncentiveCases lang={lang} />
        <div data-testid="later"><SlotScope id="later"><IncentiveCases lang={lang} /></SlotScope></div>
      </>);
      expect(image(businessSlot).getAttribute("src")).toBe(BUSINESS_EVENTS_PHOTO.src);
      expect(image(businessSlot).alt).toBe(BUSINESS_EVENTS_PHOTO.alt[lang]);
      for (const [id, photo] of Object.entries(CASE_ILLUSTRATIONS)) {
        const element = image(caseSlot(id));
        expect(element.getAttribute("src")).toBe(photo.src);
        expect(element.alt).toBe(photo.alt[lang]);
        expect(element.closest("figure").querySelector("figcaption").textContent).toBe(CASE_ILLUSTRATION_LABEL[lang]);
      }
      expect(image(caseSlot("bmw-launch", "later.")).getAttribute("src")).toBe(updated);
      expect(image(caseSlot("bmw-launch", "later.")).alt).toBe(editorAlt[lang]);
      expect(image(caseSlot("vodafone-emea", "later."))).toBeNull();
      expect(container.querySelector('[data-testid="later"] [data-testid="inc-case-vodafone-emea"] figcaption')).toBeNull();

      await render("whatWeDo", <TripPillars lang={lang} />);
      expect(image(teamSlot).getAttribute("src")).toBe(LOCAL_TEAM_PHOTO.src);
      expect(image(teamSlot).alt).toBe(LOCAL_TEAM_PHOTO.alt[lang]);

      await render("tourBespoke", <TripTypesGrid t={{}} lang={lang} />);
      for (const [id, photo] of Object.entries(BESPOKE_EDITOR_PHOTOS)) {
        const element = image(bespokeSlot(id));
        expect(galleryPhotoIdentity(element.getAttribute("src"))).toBe(galleryPhotoIdentity(photo.editorSource));
        expect(element.alt).toBe(photo.alt[lang]);
      }
      expect(image(bespokeSlot("deportivo")).className).toContain(BESPOKE_EDITOR_PHOTOS.deportivo.focusClass);
      expect(image(bespokeSlot("aventura")).className).not.toContain("object-[50%_75%]");
    }
  } finally {
    await act(async () => root.unmount());
    global.IS_REACT_ACT_ENVIRONMENT = actEnvironment;
  }
});
