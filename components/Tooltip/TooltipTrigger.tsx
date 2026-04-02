"use client";

import {
  useCallback,
  type ElementType,
  type FocusEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { cx } from "./cx";

interface TooltipTriggerProps {
  readonly component: ElementType;
  readonly ariaLabel?: string;
  readonly triggerAriaLabel?: string;
  readonly describedBy?: string;
  readonly className?: string;
  readonly activeClassName?: string;
  readonly inversed?: boolean;
  readonly active: boolean;
  readonly dialog: boolean;
  readonly triggerRef: RefObject<HTMLElement | null>;
  readonly children: ReactNode;
  readonly show: () => void;
  readonly hide: () => void;
  readonly toggle: () => void;
  readonly tooltipRef: RefObject<HTMLElement | null>;
  readonly extraProps: Record<string, unknown>;
}

export function TooltipTrigger({
  component: TriggerComponent,
  ariaLabel,
  triggerAriaLabel,
  describedBy,
  className,
  activeClassName,
  inversed,
  active,
  dialog,
  triggerRef,
  children,
  show,
  hide,
  toggle,
  tooltipRef,
  extraProps,
}: TooltipTriggerProps) {
  const handleMouseEnter = useCallback(() => !dialog && show(), [dialog, show]);
  const handleMouseLeave = useCallback(() => !dialog && hide(), [dialog, hide]);
  const handleFocus = useCallback(() => !dialog && show(), [dialog, show]);
  const handleClick = useCallback(() => dialog && toggle(), [dialog, toggle]);

  const handleBlur = useCallback(
    (e: FocusEvent) => {
      if (!dialog) {
        hide();
        return;
      }
      const related = e.relatedTarget as Node | null;
      if (!related) return;
      const insideTooltip = tooltipRef.current?.contains(related);
      const insideTrigger = triggerRef.current?.contains(related);
      if (!insideTooltip && !insideTrigger) hide();
    },
    [dialog, hide, tooltipRef, triggerRef]
  );

  const triggerClasses = cx("ds-c-tooltip__trigger", className, {
    [activeClassName ?? ""]: !!activeClassName && active,
    "ds-c-tooltip__trigger--inverse": !!inversed,
  });

  return (
    <TriggerComponent
      type={TriggerComponent === "button" ? "button" : undefined}
      aria-label={ariaLabel || triggerAriaLabel || undefined}
      aria-describedby={describedBy}
      className={triggerClasses}
      ref={triggerRef}
      tabIndex={TriggerComponent === "a" ? 0 : undefined}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onClick={handleClick}
      {...extraProps}
    >
      {children}
    </TriggerComponent>
  );
}
