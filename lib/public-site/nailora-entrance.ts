export function observeNailoraEntrance(element: HTMLElement): () => void {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!("IntersectionObserver" in window) || motion.matches) return () => {};

  let revealed = false;
  let observer: IntersectionObserver | undefined;
  const reveal = () => {
    if (revealed) return;
    revealed = true;
    element.dataset.entered = "true";
    observer?.disconnect();
  };
  const revealImmediately = () => {
    element.dataset.entryImmediate = "true";
    reveal();
  };
  const observe = () => {
    if (revealed) return;
    observer?.disconnect();
    if (
      element.getBoundingClientRect().top < 0 ||
      element.matches(":focus-within")
    ) {
      revealImmediately();
      return;
    }
    const inset =
      element.dataset.entrance === "hero"
        ? 0
        : element.dataset.entrance === "section"
          ? window.innerWidth <= 767
            ? 0.04
            : 0.08
          : window.innerWidth <= 767
            ? 0.08
            : 0.15;
    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) reveal();
      },
      { rootMargin: `0px 0px -${window.innerHeight * inset}px 0px` },
    );
    observer.observe(element);
  };
  const onMotionChange = () => {
    if (motion.matches) revealImmediately();
  };

  element.dataset.entryReady = "true";
  observe();
  window.addEventListener("resize", observe);
  element.addEventListener("focusin", revealImmediately);
  motion.addEventListener("change", onMotionChange);
  return () => {
    observer?.disconnect();
    window.removeEventListener("resize", observe);
    element.removeEventListener("focusin", revealImmediately);
    motion.removeEventListener("change", onMotionChange);
    delete element.dataset.entryReady;
    delete element.dataset.entered;
    delete element.dataset.entryImmediate;
  };
}

export function observeNailoraEntrances(root: HTMLElement): () => void {
  const cleanups = Array.from(
    root.querySelectorAll<HTMLElement>("[data-entrance]"),
    (element) => observeNailoraEntrance(element),
  );
  return () => cleanups.forEach((cleanup) => cleanup());
}
