"use client";

import type { ReactNode } from "react";
import { cx } from "./cx";

function CloseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="12"
      height="12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

interface TooltipHeaderProps {
  readonly contentHeading?: ReactNode;
  readonly showCloseButton?: boolean;
  readonly closeButtonLabel?: string;
  readonly onClose: () => void;
}

export function TooltipHeader({
  contentHeading,
  showCloseButton,
  closeButtonLabel,
  onClose,
}: TooltipHeaderProps) {
  if (!contentHeading && !showCloseButton) return null;

  return (
    <div
      className={cx("ds-c-tooltip__header", {
        "ds-c-tooltip__header--right": !contentHeading,
      })}
    >
      {contentHeading}
      {showCloseButton && (
        <button
          type="button"
          className="ds-c-tooltip__close-button"
          onClick={onClose}
          aria-label={closeButtonLabel ?? "Close"}
        >
          <CloseIcon />
        </button>
      )}
    </div>
  );
}
