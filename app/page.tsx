"use client";

import { useCallback } from "react";
import { Tooltip, TooltipIcon } from "../components/Tooltip";

function Section({ title, children }: Readonly<{ title: string; children: React.ReactNode }>) {
  return (
    <section className="demo-section">
      <h2 className="demo-section__title">{title}</h2>
      <div className="demo-section__body">{children}</div>
    </section>
  );
}

function PlacementDemo() {
  return (
    <Section title="Placements">
      <div className="demo-row">
        {(["top", "bottom", "left", "right"] as const).map((p) => (
          <Tooltip key={p} title={`Placed on ${p}`} placement={p}>
            <span className="demo-link">{p}</span>
          </Tooltip>
        ))}
      </div>
    </Section>
  );
}

function DialogDemo() {
  return (
    <Section title="Dialog mode (click to open, focus-trapped)">
      <Tooltip
        dialog
        showCloseButton
        title={
          <div>
            <p className="demo-dialog-text">
              This is a dialog tooltip. It traps focus and has a close button.
            </p>
            <button type="button" className="demo-link">
              Interactive button inside
            </button>
          </div>
        }
      >
        Click me
      </Tooltip>
    </Section>
  );
}

function InversedDemo() {
  return (
    <Section title="Inversed (dark trigger)">
      <div className="demo-dark-bg">
        <Tooltip title="Inversed tooltip content" inversed>
          <span className="demo-light-text">Hover (inversed)</span>
        </Tooltip>
      </div>
    </Section>
  );
}

function CallbackDemo() {
  const handleOpen = useCallback(() => console.log("tooltip opened"), []);
  const handleClose = useCallback(() => console.log("tooltip closed"), []);
  return (
    <Section title="onOpen / onClose callbacks">
      <Tooltip title="Check the console" onOpen={handleOpen} onClose={handleClose}>
        Open console &amp; hover
      </Tooltip>
    </Section>
  );
}

const LARGE_OFFSET: [number, number] = [0, 20];

function OffsetDemo() {
  return (
    <Section title="Custom offset">
      <Tooltip title="20px away from trigger" offset={LARGE_OFFSET}>
        Large offset
      </Tooltip>
    </Section>
  );
}

export default function Home() {
  return (
    <main className="demo-main">
      <h1 className="demo-title">Tooltip Demo</h1>
      <p className="demo-subtitle">
        React 19 / Next.js 16 compatible drop-in replacement for <code>@cmsgov/design-system</code>{" "}
        Tooltip.
      </p>

      <Section title="Basic tooltip (hover/focus)">
        <Tooltip title="This is a basic tooltip">Hover me</Tooltip>
      </Section>

      <PlacementDemo />

      <Section title="With TooltipIcon trigger">
        <Tooltip title="Helpful contextual information">
          <TooltipIcon />
        </Tooltip>
      </Section>

      <Section title="Custom maxWidth">
        <Tooltip
          title="This tooltip has a wider max-width so it can display longer content."
          maxWidth="450px"
        >
          Wider tooltip
        </Tooltip>
      </Section>

      <DialogDemo />

      <Section title="Dialog with heading">
        <Tooltip
          dialog
          showCloseButton
          contentHeading={<strong>Heading</strong>}
          title="Dialog tooltip content with a heading row."
        >
          Click for dialog with heading
        </Tooltip>
      </Section>

      <InversedDemo />

      <Section title="Link trigger (component='a')">
        <Tooltip component="a" href="#link" title="Tooltip on a link element">
          Link trigger
        </Tooltip>
      </Section>

      <OffsetDemo />

      <CallbackDemo />

      <Section title="Active className">
        <Tooltip title="Trigger has active styles" activeClassName="demo-active">
          Hover to see active class
        </Tooltip>
      </Section>
    </main>
  );
}
