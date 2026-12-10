import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Route } from "@/routes/index";

const Lab = Route.options.component!;
const welcome = () => screen.getByRole("dialog", { name: "Think like a tester" });
const infoButton = () => screen.getByRole("button", { name: "About the lab" });

beforeEach(() => window.localStorage.clear());
afterEach(() => vi.restoreAllMocks());

describe("Lab welcome", () => {
  it("opens on the first visit and remembers dismissal on the next visit", () => {
    const { unmount } = render(<Lab />);
    expect(welcome()).toHaveAccessibleDescription(/notes app saves your work/);

    fireEvent.click(within(welcome()).getByRole("button", { name: "Continue to the lab" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    unmount();
    render(<Lab />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(infoButton()).toBeVisible();
  });

  it("reopens from the info button and returns focus there after Escape", async () => {
    render(<Lab />);
    fireEvent.click(within(welcome()).getByRole("button", { name: "Close" }));

    const trigger = infoButton();
    fireEvent.click(trigger);
    fireEvent.keyDown(welcome(), { key: "Escape" });

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("can still be dismissed when browser storage is blocked", () => {
    const blocked = () => {
      throw new DOMException("Storage is blocked", "SecurityError");
    };
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(blocked);
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(blocked);

    render(<Lab />);
    fireEvent.click(within(welcome()).getByRole("button", { name: "Continue to the lab" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    fireEvent.click(infoButton());
    expect(welcome()).toBeVisible();
  });
});
