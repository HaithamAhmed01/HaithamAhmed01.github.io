// Headings and cards ease in on scroll, using GSAP (see the importmap in index.html).
// Without GSAP, or when the visitor prefers less motion, the page simply shows everything.
import { $, prefersLessMotion } from "../core/dom.js";

export async function initScrollAnimations() {
  if (prefersLessMotion()) return;
  try {
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
    gsap.registerPlugin(ScrollTrigger);
    animateEntrances(gsap, ScrollTrigger);
    focusFirstQuote(ScrollTrigger);
    if (matchMedia("(hover: hover)").matches) tiltCards(gsap);
    $("language-button").addEventListener("click", () => setTimeout(() => ScrollTrigger.refresh(), 50));
  } catch {}
}

function animateEntrances(gsap, ScrollTrigger) {
  const enter = (selector, from, stagger = 0.08) => {
    const belowTheFold = [...document.querySelectorAll(selector)].filter((el) => el.getBoundingClientRect().top > innerHeight);
    if (!belowTheFold.length) return;
    gsap.set(belowTheFold, { opacity: 0, ...from });
    ScrollTrigger.batch(belowTheFold, {
      start: "top 90%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          opacity: 1, x: 0, y: 0, rotationX: 0, rotationY: 0,
          duration: 1, ease: "power3.out", stagger, overwrite: true, clearProps: "opacity,transform",
        }),
    });
  };
  enter("main section > h2, .contact h2", { y: 70 });
  enter("#numbers > div", { y: 50 });
  enter("#earlier-list article", { y: 70, rotationY: -35, transformPerspective: 900 }, 0.09);
  enter("#experience-list .job, #skills-list .skill-row, #approach-list > div", { y: 46 });
  enter(".contact form > *", { y: 36 });
}

// The first recommendation comes into focus word by word as it is read.
// The words are looked up every time, so a language switch keeps working.
function focusFirstQuote(ScrollTrigger) {
  const update = ({ progress }) => {
    const words = document.querySelectorAll(".quote-large .word");
    words.forEach((word, i) => (word.style.opacity = Math.max(0.2, Math.min(1, progress * (words.length + 6) - i))));
  };
  ScrollTrigger.create({ trigger: ".quote-large", start: "top 88%", end: "top 38%", onUpdate: update, onRefresh: update });
}

// The small phones lean towards the pointer.
function tiltCards(gsap) {
  const row = $("earlier-list");
  row.addEventListener("pointermove", (event) => {
    const card = event.target.closest("article");
    if (!card) return;
    const box = card.getBoundingClientRect();
    gsap.to(card.querySelector(".tile"), {
      transformPerspective: 700,
      rotationY: ((event.clientX - box.left) / box.width - 0.5) * 18,
      rotationX: (0.5 - (event.clientY - box.top) / box.height) * 10,
      duration: 0.5,
    });
  });
  row.addEventListener("pointerout", (event) => {
    const card = event.target.closest("article");
    if (!card || card.contains(event.relatedTarget)) return;
    gsap.to(card.querySelector(".tile"), { rotationX: 0, rotationY: 0, duration: 0.8, ease: "power3.out" });
  });
}
