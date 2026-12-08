import { useEffect } from "react";

/** Elements that fade/slide in when they scroll into view. */
const REVEAL = ".sh, .feat, .more-wrap, .skills, .vids > *, .edu > *, .lg, .content, .contact, .pp-head, .hero-shot, .pp > *, .next";

/**
 * Small interaction layer for the whole site:
 * - scroll reveal for sections and cards (everyone, unless reduced motion is on);
 * - on mouse devices only: a cursor follower dot, 3D tilt on project cards, and "magnetic" main buttons.
 * Runs again whenever the page (`page`) changes, because the elements are re-created.
 */
export default function Effects({ page }: { page: string }) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: (() => void)[] = [];

    // 1) Scroll reveal
    if (!reduced && "IntersectionObserver" in window) {
      const els = Array.from(document.querySelectorAll<HTMLElement>(REVEAL));
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("shown");
              io.unobserve(e.target);
            }
          }),
        { rootMargin: "0px 0px -8% 0px" },
      );
      els.forEach((el) => {
        // Already on screen at load: show it without animating.
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
        el.classList.add("reveal");
        io.observe(el);
      });
      cleanups.push(() => {
        io.disconnect();
        els.forEach((el) => el.classList.remove("reveal", "shown"));
      });
    }

    if (mouse && !reduced) {
      // 2) Cursor follower (the normal cursor stays visible)
      const dot = document.createElement("div");
      dot.className = "cursor-dot";
      dot.setAttribute("aria-hidden", "true");
      document.body.appendChild(dot);
      const move = (e: PointerEvent) => {
        dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        const t = e.target as Element | null;
        dot.classList.toggle("big", !!t?.closest?.(".feat, .hero-shot.is-link"));
        dot.classList.toggle("on", true);
      };
      const leave = () => dot.classList.remove("on");
      window.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        window.removeEventListener("pointermove", move);
        document.removeEventListener("pointerleave", leave);
        dot.remove();
      });

      // 3) 3D tilt on project cards
      document.querySelectorAll<HTMLElement>(".feat").forEach((card) => {
        const onMove = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.015)`;
        };
        const onLeave = () => (card.style.transform = "");
        card.addEventListener("pointermove", onMove);
        card.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          card.removeEventListener("pointermove", onMove);
          card.removeEventListener("pointerleave", onLeave);
          card.style.transform = "";
        });
      });

      // 4) Magnetic main buttons: they lean a little toward the cursor
      document.querySelectorAll<HTMLElement>(".btn.primary").forEach((btn) => {
        const onMove = (e: PointerEvent) => {
          const r = btn.getBoundingClientRect();
          btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
        };
        const onLeave = () => (btn.style.transform = "");
        btn.addEventListener("pointermove", onMove);
        btn.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          btn.removeEventListener("pointermove", onMove);
          btn.removeEventListener("pointerleave", onLeave);
          btn.style.transform = "";
        });
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, [page]);

  return null;
}
