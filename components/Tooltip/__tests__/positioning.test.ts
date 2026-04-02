import { describe, it, expect, beforeEach, vi } from "vitest";
import { calcPosition } from "../positioning";

function makeTrigger(rect: Partial<DOMRect>): HTMLElement {
  const el = document.createElement("button");
  vi.spyOn(el, "getBoundingClientRect").mockReturnValue({
    x: 0,
    y: 0,
    width: 100,
    height: 40,
    top: 200,
    left: 300,
    right: 400,
    bottom: 240,
    toJSON: () => ({}),
    ...rect,
  });
  return el;
}

function makeTooltip(width: number, height: number): HTMLElement {
  const el = document.createElement("div");
  Object.defineProperty(el, "offsetWidth", { value: width });
  Object.defineProperty(el, "offsetHeight", { value: height });
  return el;
}

describe("calcPosition", () => {
  beforeEach(() => {
    Object.defineProperty(window, "innerWidth", { value: 1024, writable: true });
    Object.defineProperty(window, "innerHeight", { value: 768, writable: true });
  });

  it("positions tooltip above trigger for placement=top", () => {
    const trigger = makeTrigger({
      top: 200,
      left: 300,
      right: 400,
      bottom: 240,
      width: 100,
      height: 40,
    });
    const tooltip = makeTooltip(150, 50);

    const result = calcPosition(trigger, tooltip, "top", [0, 5]);

    expect(result.placement).toBe("top");
    expect(result.y).toBeLessThan(200);
  });

  it("positions tooltip below trigger for placement=bottom", () => {
    const trigger = makeTrigger({
      top: 200,
      left: 300,
      right: 400,
      bottom: 240,
      width: 100,
      height: 40,
    });
    const tooltip = makeTooltip(150, 50);

    const result = calcPosition(trigger, tooltip, "bottom", [0, 5]);

    expect(result.placement).toBe("bottom");
    expect(result.y).toBeGreaterThan(240);
  });

  it("positions tooltip to the left for placement=left", () => {
    const trigger = makeTrigger({
      top: 200,
      left: 300,
      right: 400,
      bottom: 240,
      width: 100,
      height: 40,
    });
    const tooltip = makeTooltip(150, 50);

    const result = calcPosition(trigger, tooltip, "left", [0, 5]);

    expect(result.placement).toBe("left");
    expect(result.x).toBeLessThan(300);
  });

  it("positions tooltip to the right for placement=right", () => {
    const trigger = makeTrigger({
      top: 200,
      left: 300,
      right: 400,
      bottom: 240,
      width: 100,
      height: 40,
    });
    const tooltip = makeTooltip(150, 50);

    const result = calcPosition(trigger, tooltip, "right", [0, 5]);

    expect(result.placement).toBe("right");
    expect(result.x).toBeGreaterThan(400);
  });

  it("flips from top to bottom when no room above", () => {
    const trigger = makeTrigger({
      top: 10,
      left: 300,
      right: 400,
      bottom: 50,
      width: 100,
      height: 40,
    });
    const tooltip = makeTooltip(150, 50);

    const result = calcPosition(trigger, tooltip, "top", [0, 5]);

    expect(result.placement).toBe("bottom");
  });

  it("flips from bottom to top when no room below", () => {
    const trigger = makeTrigger({
      top: 710,
      left: 300,
      right: 400,
      bottom: 750,
      width: 100,
      height: 40,
    });
    const tooltip = makeTooltip(150, 50);

    const result = calcPosition(trigger, tooltip, "bottom", [0, 5]);

    expect(result.placement).toBe("top");
  });

  it("flips from left to right when no room on left", () => {
    const trigger = makeTrigger({
      top: 200,
      left: 10,
      right: 110,
      bottom: 240,
      width: 100,
      height: 40,
    });
    const tooltip = makeTooltip(150, 50);

    const result = calcPosition(trigger, tooltip, "left", [0, 5]);

    expect(result.placement).toBe("right");
  });

  it("applies skidding offset (cross-axis)", () => {
    const trigger = makeTrigger({
      top: 200,
      left: 300,
      right: 400,
      bottom: 240,
      width: 100,
      height: 40,
    });
    const tooltip = makeTooltip(150, 50);

    const noSkid = calcPosition(trigger, tooltip, "top", [0, 5]);
    const withSkid = calcPosition(trigger, tooltip, "top", [20, 5]);

    expect(withSkid.x).toBe(noSkid.x + 20);
  });

  it("applies distance offset (main-axis)", () => {
    const trigger = makeTrigger({
      top: 200,
      left: 300,
      right: 400,
      bottom: 240,
      width: 100,
      height: 40,
    });
    const tooltip = makeTooltip(150, 50);

    const close = calcPosition(trigger, tooltip, "top", [0, 5]);
    const far = calcPosition(trigger, tooltip, "top", [0, 20]);

    expect(far.y).toBeLessThan(close.y);
  });

  it("returns arrow position for horizontal placement", () => {
    const trigger = makeTrigger({
      top: 200,
      left: 300,
      right: 400,
      bottom: 240,
      width: 100,
      height: 40,
    });
    const tooltip = makeTooltip(150, 50);

    const result = calcPosition(trigger, tooltip, "top", [0, 5]);

    expect(result.arrowX).toBeDefined();
    expect(result.arrowY).toBeUndefined();
  });

  it("returns arrow position for vertical placement", () => {
    const trigger = makeTrigger({
      top: 200,
      left: 300,
      right: 400,
      bottom: 240,
      width: 100,
      height: 40,
    });
    const tooltip = makeTooltip(150, 50);

    const result = calcPosition(trigger, tooltip, "left", [0, 5]);

    expect(result.arrowY).toBeDefined();
    expect(result.arrowX).toBeUndefined();
  });

  it("handles top-start alignment", () => {
    const trigger = makeTrigger({
      top: 200,
      left: 300,
      right: 400,
      bottom: 240,
      width: 100,
      height: 40,
    });
    const tooltip = makeTooltip(150, 50);

    const result = calcPosition(trigger, tooltip, "top-start", [0, 5]);

    expect(result.x).toBe(300);
  });

  it("handles top-end alignment", () => {
    const trigger = makeTrigger({
      top: 200,
      left: 300,
      right: 400,
      bottom: 240,
      width: 100,
      height: 40,
    });
    const tooltip = makeTooltip(150, 50);

    const result = calcPosition(trigger, tooltip, "top-end", [0, 5]);

    expect(result.x).toBe(400 - 150);
  });

  it("clamps tooltip to viewport when it overflows horizontally", () => {
    const trigger = makeTrigger({
      top: 200,
      left: 950,
      right: 1050,
      bottom: 240,
      width: 100,
      height: 40,
    });
    const tooltip = makeTooltip(200, 50);

    const result = calcPosition(trigger, tooltip, "top", [0, 5]);

    expect(result.x + 200).toBeLessThanOrEqual(1024);
  });
});
