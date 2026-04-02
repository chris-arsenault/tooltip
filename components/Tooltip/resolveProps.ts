import type { TooltipProps } from "./types";
import type { Placement } from "./types";
import type { ElementType } from "react";

export interface ResolvedTooltipProps {
  component: ElementType;
  dialog: boolean;
  interactiveBorder: number;
  maxWidth: string;
  offset: [number, number];
  placement: Placement;
  transitionDuration: number;
  zIndex: number;
}

export function resolveProps(props: Readonly<TooltipProps>): ResolvedTooltipProps {
  return {
    component: props.component ?? "button",
    dialog: props.dialog ?? false,
    interactiveBorder: props.interactiveBorder ?? 15,
    maxWidth: props.maxWidth ?? "300px",
    offset: props.offset ?? [0, 5],
    placement: props.placement ?? "top",
    transitionDuration: props.transitionDuration ?? 250,
    zIndex: props.zIndex ?? 9999,
  };
}
