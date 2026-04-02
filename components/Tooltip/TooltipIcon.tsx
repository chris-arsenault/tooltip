"use client";

import type { SVGProps } from "react";

export interface TooltipIconProps extends SVGProps<SVGSVGElement> {
  /** Render the inversed (light) variant */
  readonly inversed?: boolean;
}

export function TooltipIcon({ inversed, className, ...svgProps }: Readonly<TooltipIconProps>) {
  const classes = ["ds-c-tooltip-icon", inversed && "ds-c-tooltip-icon--inverse", className]
    .filter(Boolean)
    .join(" ");

  return (
    <span className="ds-c-tooltip-icon__container">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        className={classes}
        {...svgProps}
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <circle cx="12" cy="8" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    </span>
  );
}

export default TooltipIcon;
