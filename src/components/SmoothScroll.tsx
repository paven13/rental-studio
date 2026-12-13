"use client";

import { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";

/** Clicking a link to the page you are already on glides back to the top. */
function ScrollTopOnSamePageLink() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const link = (e.target as Element).closest("a");
      if (!link || link.target === "_blank") return;

      const url = new URL(link.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        url.hash
      ) {
        return;
      }

      e.preventDefault();
      lenis.scrollTo(0);
    };

    // Capture phase, so next/link sees the click as already handled.
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [lenis]);

  return null;
}

export function SmoothScroll() {
  return (
    <>
      <ReactLenis root options={{ autoRaf: true, stopInertiaOnNavigate: true }} />
      <ScrollTopOnSamePageLink />
    </>
  );
}
