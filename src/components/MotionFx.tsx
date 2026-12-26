import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import Lenis from "lenis";

/**
 * Site-wide motion layer:
 *  - Lenis inertia smooth scrolling
 *  - Scroll progress bar
 *  - Scroll-reveal for content below the fold (auto-applied, staggered in grids)
 *  - Button interactions: magnetic hover, springy leave, press + ripple on click
 *
 * Everything is disabled or reduced when the visitor prefers reduced motion.
 */

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const REVEAL_SELECTOR = [
  "h1", "h2", "h3", "h4", "p", "img", "form", "ul", "ol",
  ".glass-photo",
  '[style*="display: grid"] > *',
  '[style*="display: flex"][style*="flex-wrap: wrap"] > *',
].join(",");

/** Marks anything that looks like a button (pill/rounded, filled or bordered). */
function markButtons(root: ParentNode) {
  root.querySelectorAll<HTMLElement>("a, button").forEach((el) => {
    if (el.dataset.fx) return;
    const cs = getComputedStyle(el);
    const radius = parseFloat(cs.borderTopLeftRadius) || 0;
    const hasFill =
      cs.backgroundImage !== "none" ||
      (cs.backgroundColor !== "rgba(0, 0, 0, 0)" && cs.backgroundColor !== "transparent");
    const hasBorder = parseFloat(cs.borderTopWidth) > 0;
    const isCompact = el.offsetHeight <= 72;
    if (radius >= 6 && (hasFill || hasBorder) && isCompact) {
      el.dataset.fx = "btn";
      el.classList.add("fx-btn");
    }
  });
}

function setupReveal(root: HTMLElement) {
  const els = Array.from(root.querySelectorAll<HTMLElement>(REVEAL_SELECTOR)).filter(
    (el) => !el.closest("header") && !el.closest(".fx-btn"),
  );

  const vh = window.innerHeight;
  const pending: HTMLElement[] = [];

  els.forEach((el) => {
    // Document order: an ancestor is handled before its descendants, so nested
    // matches (a <p> inside a revealed card) don't animate twice.
    if (el.dataset.reveal || el.parentElement?.closest("[data-reveal]")) return;
    const rect = el.getBoundingClientRect();
    // Leave above-the-fold content alone: it has its own entrance animations.
    if (rect.top < vh * 0.92) {
      el.dataset.reveal = "skip";
      return;
    }
    el.dataset.reveal = el.tagName === "IMG" || el.classList.contains("glass-photo") ? "media" : "up";
    // Stagger siblings that sit in the same grid / wrap row.
    const parent = el.parentElement;
    if (parent) {
      const idx = Array.from(parent.children).indexOf(el);
      el.style.setProperty("--reveal-delay", `${Math.min(idx, 6) * 80}ms`);
    }
    pending.push(el);
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        el.classList.add("is-revealed");
        io.unobserve(el);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );
  pending.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

function setupButtons(): () => void {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = prefersReducedMotion();

  const onMove = (e: PointerEvent) => {
    if (!fine || reduce) return;
    const btn = (e.target as HTMLElement).closest<HTMLElement>(".fx-btn");
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    // Magnetic pull toward the cursor (max ~6px) + sheen follows the cursor.
    btn.style.setProperty("--mx", `${((x / r.width) - 0.5) * 10}px`);
    btn.style.setProperty("--my", `${((y / r.height) - 0.5) * 8}px`);
    btn.style.setProperty("--gx", `${(x / r.width) * 100}%`);
    btn.style.setProperty("--gy", `${(y / r.height) * 100}%`);
  };

  const onOut = (e: PointerEvent) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>(".fx-btn");
    if (!btn || btn.contains(e.relatedTarget as Node)) return;
    // Spring back to rest — the CSS transition gives it a soft overshoot.
    btn.style.setProperty("--mx", "0px");
    btn.style.setProperty("--my", "0px");
    btn.classList.remove("is-pressed");
  };

  const onDown = (e: PointerEvent) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>(".fx-btn");
    if (!btn) return;
    btn.classList.add("is-pressed");
    if (reduce) return;
    const r = btn.getBoundingClientRect();
    const size = Math.max(r.width, r.height) * 2.2;
    const ripple = document.createElement("span");
    ripple.className = "fx-ripple";
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - r.left - size / 2}px`;
    ripple.style.top = `${e.clientY - r.top - size / 2}px`;
    btn.appendChild(ripple);
    ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
  };

  const onUp = () => {
    document.querySelectorAll(".fx-btn.is-pressed").forEach((b) => b.classList.remove("is-pressed"));
  };

  document.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerout", onOut, { passive: true });
  document.addEventListener("pointerdown", onDown, { passive: true });
  document.addEventListener("pointerup", onUp, { passive: true });
  document.addEventListener("pointercancel", onUp, { passive: true });
  return () => {
    document.removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerout", onOut);
    document.removeEventListener("pointerdown", onDown);
    document.removeEventListener("pointerup", onUp);
    document.removeEventListener("pointercancel", onUp);
  };
}

export function MotionFx() {
  const { pathname } = useLocation();
  const lenisRef = useRef<Lenis | null>(null);
  const barRef = useRef<HTMLDivElement>(null);

  // Smooth scrolling + progress bar + button listeners (once).
  useEffect(() => {
    let raf = 0;
    if (!prefersReducedMotion()) {
      const lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
      lenisRef.current = lenis;
      const loop = (time: number) => {
        lenis.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const cleanupButtons = setupButtons();
    return () => {
      cancelAnimationFrame(raf);
      lenisRef.current?.destroy();
      lenisRef.current = null;
      window.removeEventListener("scroll", onScroll);
      cleanupButtons();
    };
  }, []);

  // On each route: jump to top, then mark buttons + reveal targets.
  useEffect(() => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);

    let cleanupReveal = () => {};
    const id = requestAnimationFrame(() => {
      const root = document.getElementById("page-root");
      if (!root) return;
      markButtons(document);
      if (!prefersReducedMotion()) cleanupReveal = setupReveal(root);
    });

    // Catch buttons rendered later (e.g. menus, filtered lists).
    const mo = new MutationObserver((records) => {
      if (records.some((r) => Array.from(r.addedNodes).some((n) => n.nodeType === 1 && !(n as Element).classList.contains("fx-ripple")))) {
        markButtons(document);
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(id);
      cleanupReveal();
      mo.disconnect();
    };
  }, [pathname]);

  return <div ref={barRef} className="scroll-progress" aria-hidden="true" />;
}
