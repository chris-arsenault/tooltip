"use client";

import { useState, useRef, useEffect, useCallback, useLayoutEffect } from "react";
import { calcPosition, type PositionResult } from "./positioning";
import type { Placement } from "./types";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function useTooltipCallbacks(
  active: boolean,
  onOpen?: () => void,
  onClose?: () => void
): void {
  const prevActive = useRef(false);

  useEffect(() => {
    if (active && !prevActive.current) onOpen?.();
    else if (!active && prevActive.current) onClose?.();
    prevActive.current = active;
  }, [active, onOpen, onClose]);
}

export function useTooltipPosition(
  triggerRef: React.RefObject<HTMLElement | null>,
  tooltipRef: React.RefObject<HTMLElement | null>,
  active: boolean,
  placement: Placement,
  offset: [number, number]
): PositionResult | null {
  const [pos, setPos] = useState<PositionResult | null>(null);
  const offsetX = offset[0];
  const offsetY = offset[1];

  const update = useCallback(() => {
    if (!triggerRef.current || !tooltipRef.current) return;
    setPos(calcPosition(triggerRef.current, tooltipRef.current, placement, [offsetX, offsetY]));
  }, [triggerRef, tooltipRef, placement, offsetX, offsetY]);

  useIsomorphicLayoutEffect(() => {
    if (active) update();
  }, [active, update]);

  useEffect(() => {
    if (!active) return;
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [active, update]);

  return pos;
}

export function useEscapeDismiss(
  active: boolean,
  hide: () => void,
  triggerRef: React.RefObject<HTMLElement | null>
): void {
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        hide();
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [active, hide, triggerRef]);
}

export function useClickOutside(
  active: boolean,
  enabled: boolean,
  hide: () => void,
  tooltipRef: React.RefObject<HTMLElement | null>,
  triggerRef: React.RefObject<HTMLElement | null>
): void {
  useEffect(() => {
    if (!active || !enabled) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      const insideTooltip = tooltipRef.current?.contains(target);
      const insideTrigger = triggerRef.current?.contains(target);
      if (!insideTooltip && !insideTrigger) hide();
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [active, enabled, hide, tooltipRef, triggerRef]);
}

export function useFocusTrap(
  containerRef: React.RefObject<HTMLElement | null>,
  active: boolean
): void {
  useEffect(() => {
    if (!active || !containerRef.current) return;

    const container = containerRef.current;
    const selector =
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';
    const focusable = container.querySelectorAll<HTMLElement>(selector);

    if (focusable.length > 0) focusable[0].focus();
    else container.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== "Tab") return;
      const els = container.querySelectorAll<HTMLElement>(selector);
      if (els.length === 0) return;
      const first = els[0];
      const last = els[els.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    container.addEventListener("keydown", handleKeyDown);
    return () => container.removeEventListener("keydown", handleKeyDown);
  }, [active, containerRef]);
}
