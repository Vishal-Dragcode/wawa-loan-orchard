export function clampScrollTarget(targetY: number, maxScrollY: number): number {
  if (!Number.isFinite(targetY) || !Number.isFinite(maxScrollY) || maxScrollY <= 0) {
    return 0;
  }
  return Math.min(maxScrollY, Math.max(0, targetY));
}

export function stepSmoothScroll(
  currentY: number,
  targetY: number,
  deltaMs: number,
  speed = 0.14,
): { nextY: number; settled: boolean } {
  if (!Number.isFinite(currentY) || !Number.isFinite(targetY)) {
    return { nextY: 0, settled: true };
  }

  const diff = targetY - currentY;
  if (Math.abs(diff) <= 0.45) {
    return { nextY: targetY, settled: true };
  }

  // Normalize smoothing across 60Hz, 120Hz, and 144Hz displays.
  const clampedDelta = Math.min(48, Math.max(4, Number.isFinite(deltaMs) ? deltaMs : 16.67));
  const factor = 1 - (1 - speed) ** (clampedDelta / 16.67);
  const nextY = currentY + diff * factor;

  return { nextY, settled: false };
}

export function isScrollableContainer(element: Element | null): boolean {
  let node: Element | null = element;
  while (node && node !== document.documentElement && node !== document.body) {
    if (node instanceof HTMLElement) {
      const style = window.getComputedStyle(node);
      const overflowY = style.overflowY;
      if (
        (overflowY === "auto" || overflowY === "scroll") &&
        node.scrollHeight > node.clientHeight + 2
      ) {
        return true;
      }
    }
    node = node.parentElement;
  }
  return false;
}

export function getMaxScrollY(): number {
  return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

const DEFAULT_HEADER_OFFSET = 92;

export function getElementScrollTargetY(
  element: HTMLElement,
  offset = DEFAULT_HEADER_OFFSET,
): number {
  const rect = element.getBoundingClientRect();
  return clampScrollTarget(window.scrollY + rect.top - offset, getMaxScrollY());
}

export type SmoothScrollController = {
  scrollToY: (targetY: number) => void;
  scrollToElement: (elementId: string) => void;
  destroy: () => void;
};

export function createSmoothScrollController(
  onProgress?: (progress: number, scrollY: number) => void,
): SmoothScrollController {
  let currentY = window.scrollY;
  let targetY = window.scrollY;
  let rafId: number | null = null;
  let lastTime = 0;
  let isAnimating = false;

  function emitProgress() {
    if (!onProgress) return;
    const maxY = getMaxScrollY();
    const y = window.scrollY;
    const ratio = maxY > 0 ? Math.min(1, Math.max(0, y / maxY)) : 0;
    onProgress(ratio, y);
  }

  function stopAnimation() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    isAnimating = false;
  }

  function tick(now: number) {
    const deltaMs = lastTime ? now - lastTime : 16.67;
    lastTime = now;

    const { nextY, settled } = stepSmoothScroll(currentY, targetY, deltaMs);
    currentY = nextY;
    window.scrollTo({ top: nextY, behavior: "auto" });
    emitProgress();

    if (settled) {
      stopAnimation();
      return;
    }

    rafId = window.requestAnimationFrame(tick);
  }

  function startAnimation() {
    if (isAnimating) return;
    isAnimating = true;
    lastTime = performance.now();
    rafId = window.requestAnimationFrame(tick);
  }

  function scrollToY(nextTargetY: number) {
    const clamped = clampScrollTarget(nextTargetY, getMaxScrollY());
    if (prefersReducedMotion()) {
      stopAnimation();
      window.scrollTo({ top: clamped, behavior: "auto" });
      currentY = clamped;
      targetY = clamped;
      emitProgress();
      return;
    }
    if (!isAnimating) {
      currentY = window.scrollY;
    }
    targetY = clamped;
    startAnimation();
  }

  function scrollToElement(elementId: string) {
    const el = document.getElementById(elementId);
    if (!el) return;
    scrollToY(getElementScrollTargetY(el));
  }

  function onWheel(event: WheelEvent) {
    if (prefersReducedMotion()) return;
    if (event.ctrlKey || event.metaKey || event.defaultPrevented) return;
    if (document.body.hasAttribute("data-scroll-locked")) return;
    if (isScrollableContainer(event.target as Element | null)) return;

    // Normalize line/page wheel steps into pixels.
    let deltaY = event.deltaY;
    if (event.deltaMode === 1) deltaY *= 36;
    else if (event.deltaMode === 2) deltaY *= window.innerHeight * 0.85;

    if (Math.abs(deltaY) < 0.01) return;

    event.preventDefault();
    if (!isAnimating) {
      currentY = window.scrollY;
      targetY = window.scrollY;
    }
    targetY = clampScrollTarget(targetY + deltaY, getMaxScrollY());
    startAnimation();
  }

  function onScroll() {
    if (!isAnimating) {
      currentY = window.scrollY;
      targetY = window.scrollY;
    }
    emitProgress();
  }

  function onAnchorClick(event: MouseEvent) {
    const target = event.target as Element | null;
    const link = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
    if (!link) return;
    const hash = link.getAttribute("href");
    if (!hash || hash === "#") return;
    const id = hash.slice(1);
    const el = document.getElementById(id);
    if (!el) return;

    event.preventDefault();
    scrollToY(getElementScrollTargetY(el));
    if (window.location.hash !== hash) {
      window.history.pushState(null, "", hash);
    }
  }

  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("click", onAnchorClick);
  emitProgress();

  return {
    scrollToY,
    scrollToElement,
    destroy() {
      stopAnimation();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onAnchorClick);
    },
  };
}
