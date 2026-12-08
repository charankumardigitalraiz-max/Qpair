import { useState, useEffect, useRef } from "react";

/**
 * Bidirectional IntersectionObserver hook so sections and cards
 * animate smoothly both when scrolling down and when scrolling back up.
 */
export function useScrollReveal<T extends HTMLElement = HTMLElement>(
  threshold = 0.12
) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold,
        rootMargin: "-20px 0px -20px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}
