import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tooltip } from "../Tooltip";
import { TooltipIcon } from "../TooltipIcon";

const MOCK_RECT: DOMRect = {
  x: 100,
  y: 100,
  width: 80,
  height: 30,
  top: 100,
  left: 100,
  right: 180,
  bottom: 130,
  toJSON: () => ({}),
};

function mockElementRects() {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(MOCK_RECT);
  Object.defineProperty(HTMLElement.prototype, "offsetWidth", { configurable: true, value: 200 });
  Object.defineProperty(HTMLElement.prototype, "offsetHeight", { configurable: true, value: 40 });
}

function getTooltipEl() {
  return screen.getByRole("tooltip", { hidden: true });
}

function getDialogEl() {
  return screen.getByRole("dialog", { hidden: true });
}

beforeEach(() => {
  mockElementRects();
  Object.defineProperty(window, "innerWidth", { value: 1024, writable: true });
  Object.defineProperty(window, "innerHeight", { value: 768, writable: true });
});

afterEach(() => vi.restoreAllMocks());

describe("Tooltip", () => {
  it("renders trigger content", () => {
    render(<Tooltip title="Info">Hover me</Tooltip>);
    expect(screen.getByText("Hover me")).toBeInTheDocument();
  });

  it("renders tooltip body with role=tooltip", () => {
    render(<Tooltip title="Info">Hover me</Tooltip>);
    expect(getTooltipEl()).toBeInTheDocument();
  });

  it("tooltip is hidden by default", () => {
    render(<Tooltip title="Info">Hover me</Tooltip>);
    expect(getTooltipEl()).toHaveAttribute("aria-hidden", "true");
  });

  it("shows tooltip on mouse enter", async () => {
    render(<Tooltip title="Hello">Hover me</Tooltip>);
    await act(() => fireEvent.mouseEnter(screen.getByText("Hover me")));
    expect(getTooltipEl()).toHaveAttribute("aria-hidden", "false");
  });

  it("hides tooltip on mouse leave", async () => {
    render(<Tooltip title="Hello">Hover me</Tooltip>);
    const trigger = screen.getByText("Hover me");
    await act(() => fireEvent.mouseEnter(trigger));
    await act(() => fireEvent.mouseLeave(trigger));
    expect(getTooltipEl()).toHaveAttribute("aria-hidden", "true");
  });

  it("shows tooltip on focus", async () => {
    render(<Tooltip title="Focus">Focus me</Tooltip>);
    await act(() => fireEvent.focus(screen.getByText("Focus me")));
    expect(getTooltipEl()).toHaveAttribute("aria-hidden", "false");
  });

  it("hides tooltip on blur", async () => {
    render(<Tooltip title="Focus">Focus me</Tooltip>);
    const trigger = screen.getByText("Focus me");
    await act(() => fireEvent.focus(trigger));
    await act(() => fireEvent.blur(trigger));
    expect(getTooltipEl()).toHaveAttribute("aria-hidden", "true");
  });

  it("calls onOpen and onClose callbacks", async () => {
    const onOpen = vi.fn();
    const onClose = vi.fn();
    render(
      <Tooltip title="Info" onOpen={onOpen} onClose={onClose}>
        Hover me
      </Tooltip>
    );
    const trigger = screen.getByText("Hover me");
    await act(() => fireEvent.mouseEnter(trigger));
    expect(onOpen).toHaveBeenCalledOnce();
    await act(() => fireEvent.mouseLeave(trigger));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("sets aria-describedby on trigger when active", async () => {
    render(
      <Tooltip title="Info" id="my-tip">
        Trigger
      </Tooltip>
    );
    const trigger = screen.getByText("Trigger");
    expect(trigger).not.toHaveAttribute("aria-describedby");
    await act(() => fireEvent.mouseEnter(trigger));
    expect(trigger).toHaveAttribute("aria-describedby", "my-tip");
  });

  it("uses custom id", () => {
    render(
      <Tooltip title="Info" id="custom-id">
        Trigger
      </Tooltip>
    );
    expect(getTooltipEl()).toHaveAttribute("id", "custom-id");
  });

  it("applies className and activeClassName to trigger", async () => {
    render(
      <Tooltip title="Info" className="my-trigger" activeClassName="my-active">
        Trigger
      </Tooltip>
    );
    const trigger = screen.getByText("Trigger");
    expect(trigger).toHaveClass("my-trigger");
    expect(trigger).not.toHaveClass("my-active");
    await act(() => fireEvent.mouseEnter(trigger));
    expect(trigger).toHaveClass("my-active");
  });

  it("renders with component='a'", () => {
    render(
      <Tooltip component="a" href="#test" title="Link tooltip">
        Link
      </Tooltip>
    );
    const trigger = screen.getByText("Link");
    expect(trigger.tagName).toBe("A");
    expect(trigger).toHaveAttribute("href", "#test");
  });

  it("sets data-placement attribute", () => {
    render(
      <Tooltip title="Info" placement="bottom">
        Trigger
      </Tooltip>
    );
    expect(getTooltipEl()).toHaveAttribute("data-placement", "bottom");
  });

  it("applies inversed class", () => {
    render(
      <Tooltip title="Info" inversed>
        Trigger
      </Tooltip>
    );
    expect(getTooltipEl()).toHaveClass("ds-c-tooltip--inverse");
  });

  it("does not leak tooltip props to the trigger DOM element", () => {
    render(
      <Tooltip title="Info" showCloseButton closeButtonLabel="X" contentHeading="Head">
        Trigger
      </Tooltip>
    );
    const trigger = screen.getByText("Trigger");
    expect(trigger).not.toHaveAttribute("showCloseButton");
    expect(trigger).not.toHaveAttribute("closeButtonLabel");
    expect(trigger).not.toHaveAttribute("contentHeading");
  });
});

describe("Tooltip dialog mode", () => {
  it("renders with role=dialog", () => {
    render(
      <Tooltip dialog title="Content">
        Click me
      </Tooltip>
    );
    expect(getDialogEl()).toBeInTheDocument();
  });

  it("opens on click, not hover", async () => {
    const user = userEvent.setup();
    render(
      <Tooltip dialog title="Content">
        Click me
      </Tooltip>
    );
    const trigger = screen.getByText("Click me");

    await act(() => fireEvent.mouseEnter(trigger));
    expect(getDialogEl()).toHaveAttribute("aria-hidden", "true");

    await user.click(trigger);
    expect(getDialogEl()).toHaveAttribute("aria-hidden", "false");
  });

  it("shows close button when showCloseButton is true", async () => {
    const user = userEvent.setup();
    render(
      <Tooltip dialog showCloseButton title="Content">
        Click me
      </Tooltip>
    );
    await user.click(screen.getByText("Click me"));
    expect(screen.getByLabelText("Close")).toBeInTheDocument();
  });

  it("closes on close button click", async () => {
    const user = userEvent.setup();
    render(
      <Tooltip dialog showCloseButton title="Content">
        Click me
      </Tooltip>
    );
    await user.click(screen.getByText("Click me"));
    expect(getDialogEl()).toHaveAttribute("aria-hidden", "false");
    await user.click(screen.getByLabelText("Close"));
    expect(getDialogEl()).toHaveAttribute("aria-hidden", "true");
  });

  it("uses custom closeButtonLabel", async () => {
    const user = userEvent.setup();
    render(
      <Tooltip dialog showCloseButton closeButtonLabel="Dismiss" title="Content">
        Click me
      </Tooltip>
    );
    await user.click(screen.getByText("Click me"));
    expect(screen.getByLabelText("Dismiss")).toBeInTheDocument();
  });

  it("closes on Escape key", async () => {
    const user = userEvent.setup();
    render(
      <Tooltip dialog title="Content">
        Click me
      </Tooltip>
    );
    await user.click(screen.getByText("Click me"));
    expect(getDialogEl()).toHaveAttribute("aria-hidden", "false");
    await user.keyboard("{Escape}");
    expect(getDialogEl()).toHaveAttribute("aria-hidden", "true");
  });

  it("does not set aria-describedby in dialog mode", async () => {
    const user = userEvent.setup();
    render(
      <Tooltip dialog title="Content">
        Click me
      </Tooltip>
    );
    await user.click(screen.getByText("Click me"));
    expect(screen.getByText("Click me")).not.toHaveAttribute("aria-describedby");
  });

  it("renders contentHeading", async () => {
    const user = userEvent.setup();
    render(
      <Tooltip dialog showCloseButton contentHeading={<strong>Heading</strong>} title="Body">
        Click me
      </Tooltip>
    );
    await user.click(screen.getByText("Click me"));
    expect(screen.getByText("Heading")).toBeInTheDocument();
  });
});

describe("TooltipIcon", () => {
  it("renders an SVG in a container span", () => {
    const { container } = render(<TooltipIcon />);
    const span = container.querySelector(".ds-c-tooltip-icon__container");
    expect(span).toBeInTheDocument();
    expect(span?.querySelector("svg")).toBeInTheDocument();
  });

  it("applies the icon class", () => {
    const { container } = render(<TooltipIcon />);
    expect(container.querySelector("svg")).toHaveClass("ds-c-tooltip-icon");
  });

  it("applies inversed class", () => {
    const { container } = render(<TooltipIcon inversed />);
    expect(container.querySelector("svg")).toHaveClass("ds-c-tooltip-icon--inverse");
  });

  it("passes through extra SVG props", () => {
    const { container } = render(<TooltipIcon data-testid="icon" />);
    expect(container.querySelector("svg")).toHaveAttribute("data-testid", "icon");
  });
});
