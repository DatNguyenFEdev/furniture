"use client";

import { useEffect } from "react";

export function Motion() {
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1 });

    const sections = document.querySelectorAll<HTMLElement>("[data-reveal]");
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top > innerHeight * 0.91) {
        section.classList.add("will-reveal");
        observer.observe(section);
      }
    });

    const hero = document.querySelector<HTMLElement>("[data-parallax]");
    let frame = 0;
    function update() {
      frame = 0;
      if (hero && window.scrollY <= innerHeight) {
        hero.style.setProperty("--offset", motion.matches ? "0px" : `${window.scrollY * 0.17}px`);
      }
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    if (hero) window.addEventListener("scroll", onScroll, { passive: true });
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      sections.forEach((section) => section.classList.remove("will-reveal", "in-view"));
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      motion.removeEventListener("change", update);
    };
  }, []);
  return null;
}
