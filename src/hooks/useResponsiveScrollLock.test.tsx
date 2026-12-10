// @vitest-environment jsdom

import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useBodyScrollLock, useIsMobileViewport } from "./useResponsiveScrollLock";

function HelperScrollLock() {
  const isMobileViewport = useIsMobileViewport();
  useBodyScrollLock(isMobileViewport);
  return null;
}

describe("responsive helper scroll lock", () => {
  afterEach(() => {
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
    vi.unstubAllGlobals();
  });

  it("keeps the page scrollable on desktop", () => {
    stubMatchMedia(false);
    render(<HelperScrollLock />);

    expect(document.body.style.overflow).toBe("");
    expect(document.documentElement.style.overflow).toBe("");
  });

  it("locks page scrolling on mobile", () => {
    stubMatchMedia({ narrowViewport: true });
    render(<HelperScrollLock />);

    expect(document.body.style.overflow).toBe("hidden");
    expect(document.documentElement.style.overflow).toBe("hidden");
  });

  it("keeps mobile layout on a coarse-pointer phone in landscape", () => {
    stubMatchMedia({ coarsePointer: true, narrowViewport: false });
    render(<HelperScrollLock />);

    expect(document.body.style.overflow).toBe("hidden");
    expect(document.documentElement.style.overflow).toBe("hidden");
  });
});

function stubMatchMedia(options: { coarsePointer?: boolean; narrowViewport?: boolean } | boolean) {
  const { coarsePointer = false, narrowViewport = false } = typeof options === "boolean"
    ? { narrowViewport: options }
    : options;
  vi.stubGlobal("matchMedia", vi.fn().mockImplementation((query: string) => ({
    addEventListener: vi.fn(),
    matches: query.includes("pointer: coarse") ? coarsePointer : narrowViewport,
    media: query,
    removeEventListener: vi.fn(),
  })));
}
