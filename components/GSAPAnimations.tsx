"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function GSAPAnimations() {
  useEffect(() => {
    // Synced with PageTransition curtain reveal (~1.2s + 0.15s delay)
    const heroDelay = 1.0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      // reveal helper: fade + rise when the element scrolls into view
      const rise = (sel: string, opts: gsap.TweenVars = {}, start = "top 85%") =>
        gsap.utils.toArray<HTMLElement>(sel).forEach((el) =>
          gsap.fromTo(el, { opacity: 0, y: 34 }, {
            opacity: 1, y: 0, duration: 0.8, ease: "power3.out", clearProps: "transform",
            scrollTrigger: { trigger: el, start }, ...opts,
          })
        );

      // ——— HERO: copy slides up, rings rise one after another, lettuce and badges pop ———
      gsap.timeline({ delay: heroDelay })
        .fromTo("[data-hero-eyebrow]", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 0)
        .fromTo("[data-hero-line]", { y: "105%" }, { y: "0%", duration: 1.0, ease: "power4.out", stagger: 0.1 }, 0.15)
        .fromTo("[data-hero-desc]", { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 0.55)
        .fromTo("[data-hero-cta]", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 0.7)
        .fromTo("[data-ring]", { yPercent: 40 }, { yPercent: 0, duration: 1.1, ease: "power4.out", stagger: 0.09, clearProps: "transform" }, 0.2)
        .fromTo("[data-hero-head]", { opacity: 0, y: 120, scale: 0.7 }, { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: "back.out(1.5)", clearProps: "transform" }, 0.6)
        .fromTo("[data-hero-badge]", { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.7, ease: "back.out(2)", stagger: 0.12, clearProps: "transform" }, 0.95);

      // ——— STORY ———
      gsap.fromTo("[data-about-visual]", { opacity: 0, scale: 0.8, rotate: -20 }, {
        opacity: 1, scale: 1, rotate: 0, duration: 1.2, ease: "back.out(1.3)", clearProps: "transform",
        scrollTrigger: { trigger: "[data-about-visual]", start: "top 80%" },
      });
      gsap.fromTo("[data-about-line]", { y: "105%" }, {
        y: "0%", duration: 1.0, ease: "power4.out", stagger: 0.1,
        scrollTrigger: { trigger: "[data-about-h2]", start: "top 82%" },
      });
      rise("[data-about-tag]");
      rise("[data-about-p]", { duration: 0.7 }, "top 90%");
      rise("[data-stat]", { duration: 0.6 }, "top 92%");
      rise("[data-about-cta]", {}, "top 92%");

      // ——— LETTUCE: pinned sideways scroll on wide screens ———
      rise("[data-variety-head]");
      if (!reduce) {
        const mm = gsap.matchMedia();
        mm.add("(min-width: 901px)", () => {
          const track = document.querySelector<HTMLElement>("[data-variety-track]");
          const pin = document.querySelector<HTMLElement>("[data-variety-pin]");
          if (!track || !pin) return;
          const distance = () => track.scrollWidth - window.innerWidth;
          gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: pin, start: "top top", end: () => "+=" + distance(),
              pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1,
            },
          });
        });
      }

      // ——— PRICING: packets drop in ———
      rise("[data-price-copy]");
      gsap.fromTo("[data-packet]", { opacity: 0, y: -80, rotate: 0 }, {
        opacity: 1, y: 0, duration: 1, ease: "bounce.out", stagger: 0.18, clearProps: "transform",
        scrollTrigger: { trigger: "[data-packet]", start: "top 85%" },
      });

      // ——— HOW WE GROW: the stem grows with the scroll, leaves sprout ———
      rise("[data-process-head]");
      gsap.fromTo("[data-stem]", { scaleY: 0 }, {
        scaleY: 1, ease: "none",
        scrollTrigger: { trigger: "[data-stem-wrap]", start: "top 70%", end: "bottom 70%", scrub: true },
      });
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el, i) => {
        gsap.fromTo(el, { opacity: 0, x: i % 2 ? 60 : -60, scale: 0.85 }, {
          opacity: 1, x: 0, scale: 1, duration: 0.9, ease: "back.out(1.6)", clearProps: "transform",
          scrollTrigger: { trigger: el, start: "top 80%" },
        });
      });

      // ——— ORDER ———
      rise("[data-order-in]");
    });

    return () => ctx.revert();
  }, []);

  return null;
}
