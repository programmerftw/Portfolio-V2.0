// Geometry and cleanup regression checks. These do not replace a browser layout test.
import assert from "node:assert/strict";
const { initStoryLine } = await import(
  new URL("../lib/story/line.js", import.meta.url)
);
const originalConsoleError = console.error;
for (const width of [1440, 900, 820, 819, 565, 390, 320]) {
  let errors = [];
  console.error = (...args) => errors.push(args);
  const mobile = width < 820;
  const height = mobile ? 720 : 900;
  let id = 0;
  const frames = new Map();
  globalThis.requestAnimationFrame = (fn) => {
    frames.set(++id, fn);
    return id;
  };
  globalThis.cancelAnimationFrame = (n) => frames.delete(n);
  const classes = () => {
    const set = new Set();
    return {
      add: (...s) => s.forEach((x) => set.add(x)),
      remove: (...s) => s.forEach((x) => set.delete(x)),
      toggle: (s, on) => (on ? set.add(s) : set.delete(s)),
      contains: (s) => set.has(s),
    };
  };
  const nodes = new Map();
  class Element {
    constructor(rect = { x: 0, y: 0, w: 1, h: 1 }) {
      this.rect = rect;
      this.attrs = {};
      this.children = [];
      this.classList = classes();
      this.style = {};
      this.clientWidth = rect.w;
      this.scrollHeight = rect.h;
    }
    getBoundingClientRect() {
      const { x, y, w, h } = this.rect;
      return {
        left: x,
        top: y,
        width: w,
        height: h,
        right: x + w,
        bottom: y + h,
      };
    }
    setAttribute(key, value) {
      this.attrs[key] = String(value);
    }
    removeAttribute(key) {
      delete this.attrs[key];
    }
    appendChild(child) {
      this.children.push(child);
      child.parent = this;
      if (child.isSpan)
        child.rect = {
          x: this.rect.x,
          y: this.rect.y + this.rect.h * 0.82,
          w: 0,
          h: 0,
        };
      return child;
    }
    remove() {
      if (this.parent)
        this.parent.children = this.parent.children.filter((c) => c !== this);
    }
    replaceChildren() {
      this.children = [];
    }
  }
  const add = (selector, x, y, w, h) => {
    const el = new Element({ x, y, w, h });
    nodes.set(selector, el);
    return el;
  };
  add("#page", 0, 0, width, 4000);
  add("#line", 0, 0, width, 4000);
  add("#tip", 0, 0, 0, 0);
  add("#hello", 0, 0, width, mobile ? 950 : 900);
  add(
    "#a-portrait",
    mobile ? width * 0.2 : width * 0.13,
    mobile ? 500 : 210,
    mobile ? width * 0.58 : 324,
    mobile ? (width * 0.58 * 632) / 438 : 468,
  );
  add(
    ".hello-text",
    mobile ? 24 : width * 0.52,
    mobile ? 170 : 470,
    mobile ? width - 48 : 420,
    mobile ? 250 : 180,
  );
  add(
    "#a-lead",
    mobile ? 24 : width * 0.52,
    mobile ? 180 : 480,
    mobile ? width - 48 : 460,
    mobile ? 48 : 72,
  );
  add(
    "#a-art",
    mobile ? 34 : width * 0.14,
    mobile ? 1300 : 1140,
    mobile ? width - 68 : 500,
    mobile ? 350 : 410,
  );
  add(
    ".bread-copy",
    mobile ? 24 : width * 0.56,
    mobile ? 1090 : 1250,
    mobile ? width - 48 : 400,
    mobile ? 200 : 230,
  );
  add(
    "#a-phrase",
    mobile ? 24 : width * 0.56,
    mobile ? 1150 : 1340,
    mobile ? width - 48 : 230,
    38,
  );
  add("#things-title", width * 0.32, mobile ? 1800 : 1730, width * 0.45, 42);
  add(
    "#a-rows",
    mobile ? 24 : width * 0.2,
    mobile ? 1900 : 1880,
    mobile ? width - 48 : width * 0.6,
    450,
  );
  add("#a-circle", mobile ? 24 : width * 0.2, mobile ? 1920 : 1900, 150, 32);
  add(
    "#a-tally",
    mobile ? 24 : width * 0.25,
    mobile ? 2420 : 2430,
    mobile ? width - 48 : width * 0.5,
    50,
  );
  add(".tally-note", width * 0.2, mobile ? 2510 : 2520, width * 0.6, 110);
  add(".photos-head", 0, 2770, width, 100);
  add(
    "#a-pile",
    mobile ? 24 : width * 0.16,
    2920,
    mobile ? width - 48 : width * 0.68,
    800,
  );
  add("#a-me", width / 2 - 56, 3900, 112, 112);
  add("#hi-title", width * 0.4, 4060, width * 0.2, 42);
  add("#a-links", width * 0.2, 4260, width * 0.6, 100);
  const docRoot = new Element();
  docRoot.scrollHeight = 4600;
  const listeners = new Map();
  globalThis.document = {
    documentElement: docRoot,
    querySelector: (s) => nodes.get(s),
    createElement: () => {
      const el = new Element();
      el.isSpan = true;
      return el;
    },
    createElementNS: () => new Element(),
    fonts: { ready: Promise.resolve() },
  };
  globalThis.window = {
    innerHeight: height,
    scrollY: 0,
    matchMedia: (q) => ({
      matches: q.includes("reduced-motion") ? true : mobile,
      addEventListener() {},
      removeEventListener() {},
    }),
    addEventListener: (event, fn) => listeners.set(event, fn),
    removeEventListener: (event) => listeners.delete(event),
  };
  globalThis.ResizeObserver = class {
    observe() {}
    disconnect() {}
  };
  globalThis.getComputedStyle = () => ({ fontSize: mobile ? "48px" : "72px" });
  const dispose = initStoryLine();
  assert.equal(errors.length, 0, `Line build errors at ${width}: ${errors}`);
  assert.equal(typeof window.__lineShowAll, "function");
  window.__lineShowAll();
  const paths = nodes.get("#line").children;
  assert(paths.length > 20, `No drawing at ${width}`);
  for (const path of paths) {
    assert(
      !/NaN|Infinity|undefined/.test(path.attrs.d),
      `Invalid geometry at ${width}`,
    );
    assert(path.attrs.d.startsWith("M"));
    assert(Number(path.attrs.pathLength) > 0);
  }
  dispose();
  assert.equal(nodes.get("#line").children.length, 0);
  assert.equal(listeners.size, 0);
  assert.equal(window.__lineShowAll, undefined);
  console.log(
    `Continuous line: valid geometry and lifecycle cleanup at ${width}px.`,
  );
}
console.error = originalConsoleError;
