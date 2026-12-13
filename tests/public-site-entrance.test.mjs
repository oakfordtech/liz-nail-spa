import assert from "node:assert/strict";
import { test } from "node:test";
import "./helpers/public-site-render.mjs";
const { observeNailoraEntrance, observeNailoraEntrances } =
  await import("../lib/public-site/nailora-entrance.ts");

function environment({ supported = true, reduced = false, top = 900 } = {}) {
  const observers = [];
  const listeners = {
    window: new Map(),
    element: new Map(),
    motion: new Map(),
  };
  const target = (kind) => ({
    addEventListener: (name, handler) => {
      if (!listeners[kind].has(name)) listeners[kind].set(name, new Set());
      listeners[kind].get(name).add(handler);
    },
    removeEventListener: (name, handler) => {
      assert.ok(listeners[kind].get(name)?.has(handler));
      listeners[kind].get(name).delete(handler);
      if (!listeners[kind].get(name).size) listeners[kind].delete(name);
    },
  });
  const motion = { ...target("motion"), matches: reduced };
  class Observer {
    constructor(callback, options) {
      this.callback = callback;
      this.options = options;
      this.disconnected = false;
      observers.push(this);
    }
    observe(element) {
      this.element = element;
    }
    disconnect() {
      this.disconnected = true;
    }
  }
  const previousWindow = globalThis.window;
  const previousObserver = globalThis.IntersectionObserver;
  const window = {
    ...target("window"),
    innerHeight: 1000,
    innerWidth: 1024,
    matchMedia: () => motion,
  };
  if (supported) window.IntersectionObserver = Observer;
  globalThis.window = window;
  globalThis.IntersectionObserver = Observer;
  const element = {
    ...target("element"),
    dataset: {},
    getBoundingClientRect: () => ({ top }),
    matches: () => false,
  };
  return {
    element,
    window,
    motion,
    observers,
    listeners,
    emit(kind, name) {
      for (const handler of listeners[kind].get(name) ?? []) handler();
    },
    restore() {
      if (previousWindow === undefined) delete globalThis.window;
      else globalThis.window = previousWindow;
      if (previousObserver === undefined)
        delete globalThis.IntersectionObserver;
      else globalThis.IntersectionObserver = previousObserver;
    },
  };
}

test("entrance retains a visible default without IntersectionObserver or with reduced motion", () => {
  for (const options of [{ supported: false }, { reduced: true }]) {
    const env = environment(options);
    try {
      const cleanup = observeNailoraEntrance(env.element);
      assert.deepEqual(env.element.dataset, {});
      assert.equal(env.observers.length, 0);
      cleanup();
    } finally {
      env.restore();
    }
  }
});

test("entrance updates its 15% viewport inset on resize and reveals only once", () => {
  const env = environment();
  try {
    const cleanup = observeNailoraEntrance(env.element);
    assert.equal(env.element.dataset.entryReady, "true");
    assert.equal(env.observers[0].options.rootMargin, "0px 0px -150px 0px");
    env.observers[0].callback([{ isIntersecting: false }]);
    assert.equal(env.element.dataset.entered, undefined);
    env.window.innerHeight = 600;
    env.emit("window", "resize");
    assert.equal(env.observers[0].disconnected, true);
    assert.equal(env.observers[1].options.rootMargin, "0px 0px -90px 0px");
    env.observers[1].callback([{ isIntersecting: true }]);
    assert.equal(env.element.dataset.entered, "true");
    assert.equal(env.observers[1].disconnected, true);
    env.emit("window", "resize");
    assert.equal(env.observers.length, 2);
    cleanup();
    assert.deepEqual(env.element.dataset, {});
    for (const map of Object.values(env.listeners)) assert.equal(map.size, 0);
  } finally {
    env.restore();
  }
});

for (const trigger of ["restored-scroll", "focus", "reduced-motion"]) {
  test(`entrance exposes content immediately for ${trigger}`, () => {
    const env = environment({ top: trigger === "restored-scroll" ? -30 : 900 });
    env.element.dataset.entrance = "section";
    try {
      const cleanup = observeNailoraEntrance(env.element);
      if (trigger === "focus") env.emit("element", "focusin");
      if (trigger === "reduced-motion") {
        env.motion.matches = true;
        env.emit("motion", "change");
      }
      assert.equal(env.element.dataset.entered, "true");
      assert.equal(env.element.dataset.entryImmediate, "true");
      cleanup();
      assert.deepEqual(env.element.dataset, { entrance: "section" });
    } finally {
      env.restore();
    }
  });
}

test("entrance thresholds adapt to mobile content and desktop before entry", () => {
  for (const [profile, width, inset] of [
    ["hero", 390, 0],
    ["section", 390, 40],
    ["section", 768, 80],
    ["section", 1440, 80],
    ["heading", 390, 80],
    ["block", 767, 80],
    ["block", 768, 150],
  ]) {
    const env = environment();
    try {
      env.element.dataset.entrance = profile;
      env.window.innerWidth = width;
      const cleanup = observeNailoraEntrance(env.element);
      assert.equal(
        env.observers[0].options.rootMargin,
        `0px 0px -${inset}px 0px`,
      );
      if (profile === "heading" && width === 390) {
        env.window.innerWidth = 1024;
        env.emit("window", "resize");
        assert.equal(env.observers[1].options.rootMargin, "0px 0px -150px 0px");
      }
      cleanup();
      assert.deepEqual(env.element.dataset, { entrance: profile });
    } finally {
      env.restore();
    }
  }
});

test("the site coordinator prepares every marked block and cleans up all subscriptions", () => {
  const env = environment();
  try {
    const second = { ...env.element, dataset: { entrance: "block" } };
    const root = {
      querySelectorAll(selector) {
        assert.equal(selector, "[data-entrance]");
        return [env.element, second];
      },
    };
    const cleanup = observeNailoraEntrances(root);
    assert.equal(env.observers.length, 2);
    assert.equal(env.element.dataset.entryReady, "true");
    assert.equal(second.dataset.entryReady, "true");
    env.observers[0].callback([{ isIntersecting: true }]);
    assert.equal(env.element.dataset.entered, "true");
    assert.equal(second.dataset.entered, undefined);
    cleanup();
    assert.deepEqual(env.element.dataset, {});
    assert.deepEqual(second.dataset, { entrance: "block" });
    for (const observer of env.observers)
      assert.equal(observer.disconnected, true);
    for (const map of Object.values(env.listeners)) assert.equal(map.size, 0);
  } finally {
    env.restore();
  }
});
