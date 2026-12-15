import React, { createContext, useContext } from "react";
import { galleryWebpFor } from "@/lib/imageDeliveryPilot";

const PilotContext = createContext(false);
export const useImageDeliveryPilot = () => useContext(PilotContext);

export function ImageDeliveryPilot({ children }) {
  return <PilotContext.Provider value>{children}</PilotContext.Provider>;
}

// Keep the canonical photo URL on the img. In particular its alt, editor slot,
// captions and gallery identity never see the derived delivery URL.
export function PilotWebpPicture({ url, enabled, children }) {
  const src = enabled ? galleryWebpFor(url) : null;
  return src ? (
    <picture className="contents">
      <source type="image/webp" srcSet={src} />
      {children}
    </picture>
  ) : children;
}
