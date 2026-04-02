const TOOLTIP_KEYS = new Set([
  "activeClassName",
  "ariaLabel",
  "children",
  "className",
  "closeButtonLabel",
  "component",
  "contentHeading",
  "dialog",
  "id",
  "interactiveBorder",
  "inversed",
  "maxWidth",
  "offset",
  "onClose",
  "onOpen",
  "placement",
  "showCloseButton",
  "title",
  "transitionDuration",
  "triggerAriaLabel",
  "zIndex",
]);

export function pickTriggerProps(props: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const key of Object.keys(props)) {
    if (!TOOLTIP_KEYS.has(key)) result[key] = props[key];
  }
  return result;
}
