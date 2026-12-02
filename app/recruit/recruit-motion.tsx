"use client";

import { useEffect } from "react";

export default function RecruitMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("arrived");
        observer.unobserve(entry.target);
      }
    }, { threshold: .12 });
    document.querySelectorAll(".recruit .reveal").forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return null;
}
