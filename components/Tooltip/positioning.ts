import type { Placement } from "./types";

const ARROW_SIZE = 8;

interface Coords {
  x: number;
  y: number;
}

export interface PositionResult {
  x: number;
  y: number;
  placement: Placement;
  arrowX?: number;
  arrowY?: number;
}

const OPPOSITE: Record<string, string> = {
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left",
};

function getOppositePlacement(p: Placement): Placement {
  const [side, align] = p.split("-");
  const flipped = OPPOSITE[side] ?? side;
  return (align ? `${flipped}-${align}` : flipped) as Placement;
}

function parsePlacement(p: Placement): { side: string; align?: string } {
  const [side, align] = p.split("-");
  return { side, align };
}

function computeCoords(
  trigger: DOMRect,
  tooltip: { width: number; height: number },
  placement: Placement,
  offset: [number, number]
): Coords {
  const [skidding, distance] = offset;
  const { side, align } = parsePlacement(placement);

  let x = 0;
  let y = 0;

  if (side === "top" || side === "bottom") {
    x = trigger.left + trigger.width / 2 - tooltip.width / 2;
    y = side === "top" ? trigger.top - tooltip.height - distance : trigger.bottom + distance;
    if (align === "start") x = trigger.left;
    else if (align === "end") x = trigger.right - tooltip.width;
    x += skidding;
  } else {
    y = trigger.top + trigger.height / 2 - tooltip.height / 2;
    x = side === "left" ? trigger.left - tooltip.width - distance : trigger.right + distance;
    if (align === "start") y = trigger.top;
    else if (align === "end") y = trigger.bottom - tooltip.height;
    y += skidding;
  }

  return { x, y };
}

const VIEWPORT_PADDING = 8;

function overflows(side: string, coords: Coords, size: { width: number; height: number }): boolean {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const p = VIEWPORT_PADDING;

  if (side === "top") return coords.y < p;
  if (side === "bottom") return coords.y + size.height > vh - p;
  if (side === "left") return coords.x < p;
  if (side === "right") return coords.x + size.width > vw - p;
  return false;
}

function clampToViewport(coords: Coords, size: { width: number; height: number }): Coords {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const p = VIEWPORT_PADDING;

  return {
    x: Math.max(p, Math.min(coords.x, vw - p - size.width)),
    y: Math.max(p, Math.min(coords.y, vh - p - size.height)),
  };
}

function computeArrow(
  placement: Placement,
  coords: Coords,
  triggerRect: DOMRect,
  tooltipSize: { width: number; height: number }
): { arrowX?: number; arrowY?: number } {
  const { side } = parsePlacement(placement);
  const centerX = triggerRect.left + triggerRect.width / 2;
  const centerY = triggerRect.top + triggerRect.height / 2;

  if (side === "top" || side === "bottom") {
    const arrowX = Math.min(
      Math.max(centerX - coords.x - ARROW_SIZE / 2, ARROW_SIZE),
      tooltipSize.width - ARROW_SIZE * 2
    );
    return { arrowX };
  }

  const arrowY = Math.min(
    Math.max(centerY - coords.y - ARROW_SIZE / 2, ARROW_SIZE),
    tooltipSize.height - ARROW_SIZE * 2
  );
  return { arrowY };
}

export function calcPosition(
  triggerEl: HTMLElement,
  tooltipEl: HTMLElement,
  requestedPlacement: Placement,
  offset: [number, number]
): PositionResult {
  const triggerRect = triggerEl.getBoundingClientRect();
  const tooltipSize = { width: tooltipEl.offsetWidth, height: tooltipEl.offsetHeight };

  let placement = requestedPlacement;
  let coords = computeCoords(triggerRect, tooltipSize, placement, offset);

  const side = parsePlacement(placement).side;
  if (overflows(side, coords, tooltipSize)) {
    const flipped = getOppositePlacement(placement);
    const flippedCoords = computeCoords(triggerRect, tooltipSize, flipped, offset);
    const flippedSide = parsePlacement(flipped).side;

    if (!overflows(flippedSide, flippedCoords, tooltipSize)) {
      placement = flipped;
      coords = flippedCoords;
    }
  }

  const clamped = clampToViewport(coords, tooltipSize);
  const arrowData = computeArrow(placement, clamped, triggerRect, tooltipSize);

  return { x: clamped.x, y: clamped.y, placement, ...arrowData };
}
