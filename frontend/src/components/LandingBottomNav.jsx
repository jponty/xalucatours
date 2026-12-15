import React, { useLayoutEffect, useState } from "react";
import { pick, useLanguage } from "@/contexts/LanguageContext";
import { pathFor } from "@/lib/routes";
import BottomShortcutBar from "./BottomShortcutBar";

const TITLE = { es: "Accesos rápidos de la página", en: "Page shortcuts", fr: "Raccourcis de la page" };
const CONTACT = { es: "Contacto", en: "Contact", fr: "Contact" };
const ANCHOR = "data-landing-shortcut-anchor";
const OFFSET = "--landing-shortcut-anchor-top";

export default function LandingBottomNav({ config }) {
  const { lang } = useLanguage();
  const [present, setPresent] = useState([]);
  const [active, setActive] = useState(null);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const content = document.querySelector("main") || document;
    const header = document.querySelector('[data-testid="site-header"]');
    const topNav = content.querySelector(`[data-testid="${config.navId}"]`);
    const anchors = new Map();
    const initialHash = window.location.hash.slice(1);
    let restoredHash = false;
    let frame = null;
    let deepLinkFrame = null;
    let offset = 0;

    const updateActive = () => {
      frame = null;
      const line = offset + 8;
      let closest = -Infinity;
      let current = null;
      anchors.forEach((element, id) => {
        const top = element.getBoundingClientRect().top;
        if (top <= line && top >= closest) {
          closest = top;
          current = id;
        }
      });
      setActive(current);
    };
    const schedule = () => {
      if (frame === null) frame = requestAnimationFrame(updateActive);
    };
    const refresh = () => {
      offset = (header?.offsetHeight || 0) + (topNav?.offsetHeight || 0) + 12;
      root.style.setProperty(OFFSET, `${offset}px`);
      for (const [id, element] of anchors) {
        if (!element.isConnected || element.id !== id) {
          element.removeAttribute(ANCHOR);
          anchors.delete(id);
        }
      }
      const ids = config.items.flatMap(({ id }) => {
        const element = document.getElementById(id);
        if (!element || !content.contains(element)) return [];
        if (anchors.get(id) !== element) element.setAttribute(ANCHOR, "");
        anchors.set(id, element);
        return [id];
      });
      setPresent(previous => ids.join("|") === previous.join("|") ? previous : ids);
      if (!restoredHash && anchors.has(initialHash)) {
        restoredHash = true;
        deepLinkFrame = requestAnimationFrame(() => anchors.get(initialHash)?.scrollIntoView?.());
      }
      schedule();
    };

    refresh();
    // Measure both bars even when they are visually retracted. On upward
    // jumps they can reappear, and must never cover the target heading.
    const resize = typeof ResizeObserver === "function" ? new ResizeObserver(refresh) : null;
    [header, topNav, content].filter(element => element instanceof Element)
      .forEach(element => resize?.observe(element));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", refresh);
    window.addEventListener("hashchange", schedule);
    return () => {
      resize?.disconnect();
      if (frame !== null) cancelAnimationFrame(frame);
      if (deepLinkFrame !== null) cancelAnimationFrame(deepLinkFrame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", refresh);
      window.removeEventListener("hashchange", schedule);
      anchors.forEach(element => element.removeAttribute(ANCHOR));
      root.style.removeProperty(OFFSET);
    };
  }, [config]);

  const items = config.items.filter(({ id }) => present.includes(id))
    .map(item => ({ ...item, label: pick(item.label, lang) }));
  return <BottomShortcutBar label={pick(TITLE, lang)} items={items} active={active}
    contactLabel={pick(CONTACT, lang)} contactPath={pathFor(lang, "contact")}
    testId="landing-bottom-nav" className="landing-bottom-nav" />;
}
