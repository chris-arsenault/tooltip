"use client";

import { useState, useRef, useCallback, useId } from "react";
import type { TooltipProps } from "./types";
import {
  useTooltipCallbacks,
  useTooltipPosition,
  useEscapeDismiss,
  useClickOutside,
  useFocusTrap,
} from "./hooks";
import { TooltipBody } from "./TooltipBody";
import { TooltipTrigger } from "./TooltipTrigger";
import { buildTooltipStyle } from "./buildTooltipStyle";
import { resolveProps } from "./resolveProps";
import { pickTriggerProps } from "./pickTriggerProps";

function resolveDescribedBy(
  dialog: boolean,
  active: boolean,
  contentId: string
): string | undefined {
  if (dialog) return undefined;
  if (active) return contentId;
  return undefined;
}

export function Tooltip(props: Readonly<TooltipProps>) {
  const r = resolveProps(props);
  const autoId = useId();
  const contentId = props.id ?? `tooltip-${autoId}`;
  const triggerRef = useRef<HTMLElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const [active, setActive] = useState(false);
  const show = useCallback(() => setActive(true), []);
  const hide = useCallback(() => setActive(false), []);
  const toggle = useCallback(() => setActive((p) => !p), []);

  useTooltipCallbacks(active, props.onOpen, props.onClose);
  const pos = useTooltipPosition(triggerRef, tooltipRef, active, r.placement, r.offset);
  useEscapeDismiss(active, hide, triggerRef);
  useClickOutside(active, r.dialog, hide, tooltipRef, triggerRef);
  useFocusTrap(tooltipRef, active && r.dialog);

  const hoverEnter = useCallback(() => !r.dialog && show(), [r.dialog, show]);
  const hoverLeave = useCallback(() => !r.dialog && hide(), [r.dialog, hide]);
  const style = buildTooltipStyle(pos, r.maxWidth, r.zIndex, active, r.transitionDuration);
  const triggerExtras = pickTriggerProps(props as unknown as Record<string, unknown>);

  return (
    <span className="ds-c-tooltip__container">
      <TooltipTrigger
        component={r.component}
        ariaLabel={props.ariaLabel}
        triggerAriaLabel={props.triggerAriaLabel}
        describedBy={resolveDescribedBy(r.dialog, active, contentId)}
        className={props.className}
        activeClassName={props.activeClassName}
        inversed={props.inversed}
        active={active}
        dialog={r.dialog}
        triggerRef={triggerRef}
        show={show}
        hide={hide}
        toggle={toggle}
        tooltipRef={tooltipRef}
        extraProps={triggerExtras}
      >
        {props.children}
      </TooltipTrigger>

      <TooltipBody
        ref={tooltipRef}
        contentId={contentId}
        dialog={r.dialog}
        inversed={props.inversed}
        placement={pos?.placement ?? r.placement}
        style={style}
        active={active}
        arrowX={pos?.arrowX}
        arrowY={pos?.arrowY}
        contentHeading={props.contentHeading}
        showCloseButton={props.showCloseButton}
        closeButtonLabel={props.closeButtonLabel}
        interactiveBorder={r.interactiveBorder}
        title={props.title}
        onClose={hide}
        onMouseEnter={!r.dialog ? hoverEnter : undefined}
        onMouseLeave={!r.dialog ? hoverLeave : undefined}
      />
    </span>
  );
}

export default Tooltip;
