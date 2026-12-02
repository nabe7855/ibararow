"use client";

import { useEffect, useRef } from "react";

export default function StoryMotion() {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const main = marker.current?.closest("main");
    if (!main || !("IntersectionObserver" in window)) return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("story-arrived");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -12% 0px" });

    const visibleBottom = Math.min(
      main.closest(".site-scrollport")?.getBoundingClientRect().bottom ?? window.innerHeight,
      window.innerHeight,
    );
    for (const element of main.querySelectorAll("[data-story-reveal]")) {
      // Leave content already on screen steady, including after anchor navigation.
      if (element.getBoundingClientRect().top < visibleBottom * .88) continue;
      observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  return <span aria-hidden="true" className="story-progress" ref={marker} />;
}
