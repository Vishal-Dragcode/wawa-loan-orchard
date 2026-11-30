import { describe, expect, it } from "vitest";

import { clampScrollTarget, stepSmoothScroll } from "@/lib/smooth-scroll";

describe("smooth scroll physics helpers", () => {
  it("clamps scroll targets cleanly between 0 and maxScrollY", () => {
    expect(clampScrollTarget(-120, 2000)).toBe(0);
    expect(clampScrollTarget(650, 2000)).toBe(650);
    expect(clampScrollTarget(2800, 2000)).toBe(2000);
    expect(clampScrollTarget(Number.NaN, 2000)).toBe(0);
  });

  it("converges smoothly toward target across animation steps", () => {
    let current = 0;
    const target = 600;
    let settled = false;

    for (let i = 0; i < 120 && !settled; i++) {
      const step = stepSmoothScroll(current, target, 16.67);
      expect(step.nextY).toBeGreaterThanOrEqual(current);
      expect(step.nextY).toBeLessThanOrEqual(target);
      current = step.nextY;
      settled = step.settled;
    }

    expect(settled).toBe(true);
    expect(current).toBe(target);
  });

  it("settles immediately when already within sub-pixel threshold", () => {
    const result = stepSmoothScroll(499.7, 500, 16.67);
    expect(result).toEqual({ nextY: 500, settled: true });
  });
});
