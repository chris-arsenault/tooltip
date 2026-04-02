import type { ReactNode, ComponentPropsWithRef, ElementType } from "react";

export type Placement =
  | "top"
  | "top-start"
  | "top-end"
  | "bottom"
  | "bottom-start"
  | "bottom-end"
  | "left"
  | "left-start"
  | "left-end"
  | "right"
  | "right-start"
  | "right-end";

export const placements: Placement[] = [
  "top",
  "top-start",
  "top-end",
  "bottom",
  "bottom-start",
  "bottom-end",
  "right",
  "right-start",
  "right-end",
  "left",
  "left-start",
  "left-end",
];

export interface TooltipProps extends Omit<
  ComponentPropsWithRef<"button"> & ComponentPropsWithRef<"a">,
  "title" | "component" | "id" | "children" | "className" | "offset"
> {
  /** Classes applied to the tooltip trigger when the tooltip is active */
  activeClassName?: string;
  /** Accessible label for the tooltip trigger */
  ariaLabel?: string;
  /** Tooltip trigger content */
  children: ReactNode;
  /** Classes applied to the tooltip trigger */
  className?: string;
  /** Configurable text for the close button aria-label */
  closeButtonLabel?: string;
  /**
   * Element type or component used for the trigger.
   * @default 'button'
   */
  component?: ElementType;
  /** Heading rendered above `title` and inline with close button */
  contentHeading?: ReactNode;
  /**
   * Dialog mode: click-triggered, focus-trapped tooltip with interactive
   * content. See Deque tooltip-dialog pattern.
   */
  dialog?: boolean;
  /** `id` for the tooltip body. Auto-generated when omitted. */
  id?: string;
  /**
   * Size (px) of the invisible border around non-dialog tooltips that
   * prevents premature dismiss on pointer leave.
   * @default 15
   */
  interactiveBorder?: number;
  /** Render the inversed (dark-on-light) variant */
  inversed?: boolean;
  /**
   * `[skidding, distance]` offset relative to the trigger.
   * @default [0, 5]
   */
  offset?: [number, number];
  /** Called when the tooltip hides */
  onClose?: () => void;
  /** Called when the tooltip shows */
  onOpen?: () => void;
  /**
   * Placement relative to the trigger.
   * @default 'top'
   */
  placement?: Placement;
  /**
   * `maxWidth` applied to the tooltip body.
   * @default '300px'
   */
  maxWidth?: string;
  /** Show a close button inside the tooltip (recommended with `dialog`) */
  showCloseButton?: boolean;
  /** Content rendered inside the tooltip body */
  title: ReactNode;
  /**
   * CSS transition duration in ms.
   * @default 250
   */
  transitionDuration?: number;
  /** Alias for `ariaLabel` (web-component compat) */
  triggerAriaLabel?: string;
  /**
   * `zIndex` applied to the tooltip body.
   * @default 9999
   */
  zIndex?: number;
}
