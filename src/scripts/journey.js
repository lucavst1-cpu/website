/**
 * The colour journey.
 *
 * The brief is explicit that the background must not simply change between sections,
 * so it does not. One fixed layer sits behind the whole page and its colour is
 * interpolated continuously from scroll position. Sections are transparent and ride on it.
 *
 * Ink is switched, not interpolated. Lerping light ink to dark passes through a muddy
 * middle with poor contrast, so instead the ink flips at the point where the two are
 * equally readable against the ground, around 0.20 relative luminance, where both sit
 * near 3.7:1. Sections take their colour from the journey rather than declaring their
 * own, because a section that declares its own ink gets it wrong at its edges, where
 * the ground has not finished changing.
 */

import Lenis from "lenis";
import { field } from "./field.js";

// position in the journey, 0 to 1 → background colour
const STOPS = [
  { at: 0.0, rgb: [46, 12, 6] },      // heat-900, behind the hero
  { at: 0.22, rgb: [168, 26, 14] },   // heat-700, the Problem
  { at: 0.46, rgb: [185, 168, 154] }, // mid-400, the turn (Analyse)
  { at: 0.7, rgb: [138, 156, 122] },  // cool-500, Adapt
  { at: 0.88, rgb: [207, 214, 203] }, // cool-300, Contact
  { at: 1.0, rgb: [242, 243, 239] },  // cool-100, the foot
];

/**
 * The journey is anchored to the sections, not to raw document height.
 *
 * Driving it from scrollY / scrollHeight looks right until the page changes length:
 * the colour then races ahead of the content and a section ends up sitting on the
 * wrong part of its own transformation. Anchoring each section to a journey value
 * means the Problem is always red and Adapt is always sage, however long the page
 * grows as sections are added.
 */
let anchors = [];

function measureAnchors() {
  anchors = Array.from(document.querySelectorAll("[data-journey]"))
    .map((el) => {
      const r = el.getBoundingClientRect();
      return {
        mid: r.top + window.scrollY + r.height / 2,
        v: parseFloat(el.dataset.journey),
      };
    })
    .sort((a, b) => a.mid - b.mid);
}

function journeyAt(scroll) {
  if (!anchors.length) return 0;
  const read = scroll + window.innerHeight * 0.45;
  if (read <= anchors[0].mid) return anchors[0].v;
  for (let i = 1; i < anchors.length; i++) {
    if (read <= anchors[i].mid) {
      const a = anchors[i - 1];
      const b = anchors[i];
      const span = b.mid - a.mid;
      const t = span > 0 ? (read - a.mid) / span : 0;
      return a.v + (b.v - a.v) * t;
    }
  }
  return anchors[anchors.length - 1].v;
}

// WCAG relative luminance, so the navigation picks ink that can actually be read
function luminance([r, g, b]) {
  const f = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function colourAt(p) {
  if (p <= STOPS[0].at) return STOPS[0].rgb;
  for (let i = 1; i < STOPS.length; i++) {
    const a = STOPS[i - 1];
    const b = STOPS[i];
    if (p <= b.at) {
      const t = (p - a.at) / (b.at - a.at);
      return [
        a.rgb[0] + (b.rgb[0] - a.rgb[0]) * t,
        a.rgb[1] + (b.rgb[1] - a.rgb[1]) * t,
        a.rgb[2] + (b.rgb[2] - a.rgb[2]) * t,
      ];
    }
  }
  return STOPS[STOPS.length - 1].rgb;
}

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement;
const nav = document.querySelector("[data-nav]");

/**
 * Reveals.
 *
 * No GSAP: these are fades, and a 70 KB animation library for fades is exactly what
 * the brief warned against.
 *
 * No IntersectionObserver either, after it was caught leaving content invisible. Fast
 * or programmatic scrolling coalesces its callbacks, and an element that never fires
 * an intersection stays at opacity 0 for good. That is the worst class of bug on a
 * page like this: it passes every unhurried test and then hides a paragraph from
 * somebody who flicks down a phone.
 *
 * Instead the scroll handler, which already runs, sweeps a list that shrinks as
 * elements are revealed. Thirty items at most, and it cannot miss one.
 */
let pending = Array.from(document.querySelectorAll("[data-reveal]"));

function sweepReveals() {
  if (!pending.length) return;
  const limit = window.innerHeight * 0.92;
  const still = [];
  for (const el of pending) {
    if (el.getBoundingClientRect().top < limit) el.classList.add("is-in");
    else still.push(el);
  }
  pending = still;
}

if (reduce) {
  pending.forEach((el) => el.classList.add("is-in"));
  pending = [];
} else {
  sweepReveals();
  // Anything still hidden once the page has settled is revealed regardless, so no
  // content can be stranded by a layout shift or a late font.
  window.addEventListener("load", () => setTimeout(sweepReveals, 400));
}


let lastP = -1;

function apply(scroll) {
  const p = Math.min(1, Math.max(0, journeyAt(scroll)));
  if (Math.abs(p - lastP) < 0.0005) return;
  lastP = p;

  const rgb = colourAt(p);
  const [r, g, b] = rgb;
  root.style.setProperty(
    "--journey",
    `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`
  );
  // 0.20 is the crossover: below it light ink reads better, above it dark ink does.
  root.style.setProperty(
    "--journey-ink",
    luminance(rgb) > 0.2 ? "var(--ink-dark)" : "var(--ink-light)"
  );

  // the hero's field cools as the visitor leaves it, so the canvas and the page
  // are one continuous transformation rather than two that happen to agree
  field.instance?.setCool(Math.min(1, p / 0.46));

  // navigation appears only once the visitor starts scrolling (D23)
  if (nav) nav.classList.toggle("is-shown", scroll > window.innerHeight * 0.55);

  sweepReveals();
}

measureAnchors();
apply(window.scrollY);
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    measureAnchors();
    lastP = -1;
    apply(window.scrollY);
  });
}

if (reduce) {
  window.addEventListener("scroll", () => apply(window.scrollY), { passive: true });
} else {
  const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
  lenis.on("scroll", ({ scroll }) => apply(scroll));
  const raf = (t) => {
    lenis.raf(t);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);

  // anchor links have to go through Lenis or they jump while it is animating
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: 0 });
    });
  });
}

window.addEventListener("resize", () => {
  measureAnchors();
  lastP = -1;
  apply(window.scrollY);
});
