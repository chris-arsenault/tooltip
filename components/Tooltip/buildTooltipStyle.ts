import type { CSSProperties } from "react";
import type { PositionResult } from "./positioning";

export function buildTooltipStyle(
  pos: PositionResult | null,
  maxWidth: string,
  zIndex: number,
  active: boolean,
  transitionDuration: number
): CSSProperties {
  return {
    position: "fixed",
    left: pos?.x ?? -9999,
    top: pos?.y ?? -9999,
    maxWidth,
    zIndex,
    opacity: active ? 1 : 0,
    transition: `opacity ${transitionDuration}ms ease`,
    pointerEvents: active ? "auto" : "none",
  };
}
