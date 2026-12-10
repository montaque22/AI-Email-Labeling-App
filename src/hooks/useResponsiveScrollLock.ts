import { useEffect, useState } from "react";

const MOBILE_VIEWPORT_QUERY = "(max-width: 767px)";
const MOBILE_DEVICE_QUERY = "(hover: none) and (pointer: coarse)";

export function useIsMobileViewport() {
  const [isMobile, setIsMobile] = useState(() => matchesMobileViewport());

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const viewportQuery = window.matchMedia(MOBILE_VIEWPORT_QUERY);
    const deviceQuery = window.matchMedia(MOBILE_DEVICE_QUERY);
    const updateViewport = () => setIsMobile(viewportQuery.matches || deviceQuery.matches);
    updateViewport();
    viewportQuery.addEventListener("change", updateViewport);
    deviceQuery.addEventListener("change", updateViewport);
    return () => {
      viewportQuery.removeEventListener("change", updateViewport);
      deviceQuery.removeEventListener("change", updateViewport);
    };
  }, []);

  return isMobile;
}

export function useBodyScrollLock(shouldLock: boolean) {
  useEffect(() => {
    if (!shouldLock) {
      return;
    }

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [shouldLock]);
}

function matchesMobileViewport() {
  return typeof window !== "undefined"
    && typeof window.matchMedia === "function"
    && (window.matchMedia(MOBILE_VIEWPORT_QUERY).matches || window.matchMedia(MOBILE_DEVICE_QUERY).matches);
}
