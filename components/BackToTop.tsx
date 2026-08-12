"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/**
 * Sits above the chat launcher (which occupies bottom-right) so the two
 * floating controls never overlap.
 */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="grad-cta fixed bottom-24 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-full shadow-lg transition-transform hover:scale-110"
    >
      <ArrowUp size={20} aria-hidden="true" />
    </button>
  );
}
