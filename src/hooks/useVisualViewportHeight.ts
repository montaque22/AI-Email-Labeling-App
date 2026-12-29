import { useEffect, useState } from "react";

export function useVisualViewportHeight(enabled = true) {
  const [height, setHeight] = useState<number | null>(() => enabled ? getVisualViewportHeight() : null);

  useEffect(() => {
    if (!enabled) return;
    const viewport = window.visualViewport;
    const update = () => setHeight(getVisualViewportHeight());
    update();
    viewport?.addEventListener("resize", update);
    viewport?.addEventListener("scroll", update);
    window.addEventListener("orientationchange", update);
    window.addEventListener("resize", update);
    return () => {
      viewport?.removeEventListener("resize", update);
      viewport?.removeEventListener("scroll", update);
      window.removeEventListener("orientationchange", update);
      window.removeEventListener("resize", update);
    };
  }, [enabled]);

  return enabled ? height : null;
}

function getVisualViewportHeight() {
  if (typeof window === "undefined") return null;
  return Math.round(window.visualViewport?.height ?? window.innerHeight);
}
