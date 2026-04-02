"use client";

import { forwardRef, useMemo, type CSSProperties, type ReactNode } from "react";
import type { Placement } from "./types";
import { cx } from "./cx";
import { TooltipHeader } from "./TooltipHeader";

const STATIC_SIDE: Record<string, string> = {
  top: "bottom",
  right: "left",
  bottom: "top",
  left: "right",
};

interface TooltipBodyProps {
  readonly contentId: string;
  readonly dialog: boolean;
  readonly inversed?: boolean;
  readonly placement: Placement;
  readonly style: CSSProperties;
  readonly active: boolean;
  readonly arrowX?: number;
  readonly arrowY?: number;
  readonly contentHeading?: ReactNode;
  readonly showCloseButton?: boolean;
  readonly closeButtonLabel?: string;
  readonly interactiveBorder: number;
  readonly title: ReactNode;
  readonly onClose: () => void;
  readonly onMouseEnter?: () => void;
  readonly onMouseLeave?: () => void;
}

export const TooltipBody = forwardRef<HTMLDivElement, TooltipBodyProps>(
  function TooltipBody(props, ref) {
    const { placement, arrowX, arrowY, interactiveBorder } = props;
    const side = placement.split("-")[0];

    const arrowStyle: CSSProperties = useMemo(
      () => ({
        ...(arrowX != null ? { left: `${arrowX}px` } : {}),
        ...(arrowY != null ? { top: `${arrowY}px` } : {}),
        [STATIC_SIDE[side]]: "-5px",
      }),
      [arrowX, arrowY, side]
    );

    const borderStyle: CSSProperties = useMemo(
      () => ({
        left: `-${interactiveBorder}px`,
        top: `-${interactiveBorder}px`,
        border: `${interactiveBorder}px solid transparent`,
        zIndex: -999,
      }),
      [interactiveBorder]
    );

    return (
      <div
        id={props.contentId}
        role={props.dialog ? "dialog" : "tooltip"}
        tabIndex={props.dialog ? -1 : undefined}
        ref={ref}
        className={cx("ds-c-tooltip", { "ds-c-tooltip--inverse": !!props.inversed })}
        style={props.style}
        data-placement={placement}
        aria-hidden={!props.active}
        onMouseEnter={props.onMouseEnter}
        onMouseLeave={props.onMouseLeave}
      >
        <span className="ds-c-tooltip__arrow" style={arrowStyle} />
        <div className="ds-c-tooltip__content">
          <TooltipHeader
            contentHeading={props.contentHeading}
            showCloseButton={props.showCloseButton}
            closeButtonLabel={props.closeButtonLabel}
            onClose={props.onClose}
          />
          {props.title}
        </div>
        {!props.dialog && <span className="ds-c-tooltip__interactive-border" style={borderStyle} />}
      </div>
    );
  }
);
