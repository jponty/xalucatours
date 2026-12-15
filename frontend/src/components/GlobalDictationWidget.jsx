import React from "react";
import { useLocation } from "react-router-dom";
import { redirectForPath, resolvePath } from "@/lib/routes";
import { isTripDetailRoute } from "@/lib/tripPrograms";
import { LANDING_SHORTCUTS } from "@/lib/landingShortcuts";
import { SHOW_LANDING_BOTTOM_NAV } from "@/lib/featureFlags";
import HomeDictationWidget from "./HomeDictationWidget";
import LandingBottomNav from "./LandingBottomNav";

// Presentation and form logic remain in the original shared widget. This
// wrapper only decides which public routes can show it.
export default function GlobalDictationWidget() {
  const { pathname } = useLocation();
  const { routeId } = resolvePath(redirectForPath(pathname) || pathname);
  if (isTripDetailRoute(routeId)) return null;

  // Navigation unmounts any open dialog/recorder and resets its form context.
  const config = LANDING_SHORTCUTS[routeId];
  const bottomNav = SHOW_LANDING_BOTTOM_NAV && config ? <LandingBottomNav config={config} /> : null;
  return <HomeDictationWidget key={pathname} bottomNav={bottomNav} />;
}
