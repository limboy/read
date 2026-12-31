/**
 * Runs the interactive demos of an imported article (see scripts/ciechanowski.mjs).
 *
 * The demo scripts own one set of elements, found by id, and can only start once per
 * page. The article, however, shows its text up to three times (both languages, and side
 * by side). So each demo exists once and moves to wherever it is currently visible.
 */

type DemoActions = Record<string, ((value: boolean | Event) => void) | undefined>;

/** Where each running demo currently is. */
const homes = new Map<string, HTMLElement>();
/** The caption texts each slot came with, which differ by language. */
const captionTexts = new WeakMap<HTMLElement, string[]>();
let starting: Promise<void> | undefined;
let started = false;

const captionsIn = (slot: HTMLElement) =>
  Array.from(slot.querySelectorAll<HTMLElement>("[data-caption]"));

/** The scripts look for these ids and classes, so only one slot per demo may have them. */
function adopt(slot: HTMLElement) {
  for (const el of slot.querySelectorAll<HTMLElement>("[data-id]")) {
    el.id = el.dataset.id!;
  }
  for (const el of captionsIn(slot)) {
    if (el.dataset.caption) el.classList.add(el.dataset.caption);
  }
}

function placeDemos(root: HTMLElement) {
  const slots = Array.from(root.querySelectorAll<HTMLElement>("[data-demo]"));
  // Before anything moves, as a demo takes its captions along.
  for (const slot of slots) {
    if (!captionTexts.has(slot)) {
      captionTexts.set(slot, captionsIn(slot).map((el) => el.innerHTML));
    }
  }

  let moved = false;
  const placed = new Set<string>();
  for (const slot of slots) {
    const name = slot.dataset.demo!;
    if (placed.has(name) || slot.getClientRects().length === 0) continue;
    placed.add(name);

    const home = homes.get(name);
    if (home === slot) continue;
    if (home) slot.replaceChildren(...home.childNodes);
    else adopt(slot);
    homes.set(name, slot);
    moved = true;

    // Side by side, one demo serves both languages.
    const row = slot.closest(".bilingual-row");
    const versions = row
      ? slots.filter((el) => el.dataset.demo === name && row.contains(el))
      : [slot];
    captionsIn(slot).forEach((el, i) => {
      el.innerHTML = versions
        .map((version) => captionTexts.get(version)?.[i])
        .filter(Boolean)
        .join("<br>");
    });
  }

  // The canvases only measure themselves when the window changes size.
  if (moved && started) window.dispatchEvent(new Event("resize"));
}

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Could not load ${src}`));
    document.head.append(script);
  });
}

async function startDemos(root: HTMLElement, path: string) {
  await loadScript(`${path}/base.js`);
  await loadScript(`${path}/article.js`);

  // Pausing everything also toggles these two. Our own text is switched in runAction().
  for (const id of ["global_animate_on", "global_animate_off"]) {
    const stub = document.createElement("span");
    stub.id = id;
    stub.hidden = true;
    document.body.append(stub);
  }

  // The view may have changed while loading, and every demo has to be in the page now.
  placeDemos(root);
  document.dispatchEvent(new Event("demos:start"));
  started = true;
}

function runAction(event: MouseEvent) {
  const button = (event.target as Element).closest<HTMLElement>("[data-demo-action]");
  if (!button || !started) return;

  const [name, value] = button.dataset.demoAction!.split(":");
  const action = (window as unknown as DemoActions)[name];
  // One of them expects the event that it would get as a click handler.
  action?.(value === undefined ? event : value === "true");
  if (name === "global_animate") {
    document.documentElement.toggleAttribute("data-demos-paused", value === "false");
  }
}

/** Shows the demos in `root`. Call again whenever its content changes. */
export function showDemos(root: HTMLElement, path: string): () => void {
  const place = () => placeDemos(root);
  // Crossing this width swaps the side-by-side view for a single language.
  const wide = window.matchMedia("(min-width: 64rem)");

  place();
  starting ??= startDemos(root, path).catch((err) =>
    console.error("Could not start the demos", err),
  );
  wide.addEventListener("change", place);
  root.addEventListener("click", runAction);

  return () => {
    wide.removeEventListener("change", place);
    root.removeEventListener("click", runAction);
  };
}
