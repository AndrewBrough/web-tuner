"use client";

import { useEffect, type RefObject } from "react";

/**
 * While `open`, keeps `--vv-top` and `--vv-height` on the element in step
 * with window.visualViewport: the part of the page left showing when an
 * on-screen keyboard is up. CSS uses them to centre the element in that
 * part. iOS Safari and Android Chrome both shrink the visual viewport for
 * the keyboard, but not the layout viewport a fixed <dialog> centres in.
 *
 * When the space shrinks, a focused field inside is scrolled back into view.
 */
export function useVisualViewport(
  ref: RefObject<HTMLElement | null>,
  open: boolean,
) {
  useEffect(() => {
    const element = ref.current;
    const viewport = window.visualViewport;
    if (!open || !element || !viewport) return;

    let frame = 0;
    let lastHeight = viewport.height;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        element.style.setProperty("--vv-top", `${viewport.offsetTop}px`);
        element.style.setProperty("--vv-height", `${viewport.height}px`);
        const shrank = viewport.height < lastHeight;
        lastHeight = viewport.height;
        const focused = document.activeElement;
        if (shrank && focused instanceof HTMLElement && element.contains(focused)) {
          focused.scrollIntoView({ block: "nearest" });
        }
      });
    };

    update();
    viewport.addEventListener("resize", update);
    viewport.addEventListener("scroll", update);
    return () => {
      cancelAnimationFrame(frame);
      viewport.removeEventListener("resize", update);
      viewport.removeEventListener("scroll", update);
      element.style.removeProperty("--vv-top");
      element.style.removeProperty("--vv-height");
    };
  }, [ref, open]);
}
