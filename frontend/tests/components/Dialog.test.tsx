import { fireEvent, render, screen } from "@testing-library/react";
import { Dialog } from "../../src/components/Dialog";

describe("Dialog", () => {
  it("ignores a close event that arrives once it is open again", () => {
    const onClose = vi.fn();
    render(
      <Dialog title="Edit" onClose={onClose}>
        body
      </Dialog>,
    );

    // StrictMode closes and reopens on mount; the queued event comes after.
    fireEvent(screen.getByRole("dialog"), new Event("close"));

    expect(onClose).not.toHaveBeenCalled();
  });

  it("closes from its close button", () => {
    const onClose = vi.fn();
    render(
      <Dialog title="Edit" onClose={onClose}>
        body
      </Dialog>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Close" }));

    expect(onClose).toHaveBeenCalledOnce();
  });

  it("stays open on a tap beside the handle, closes on one on the scrim", () => {
    const onClose = vi.fn();
    render(
      <Dialog title="Edit" onClose={onClose}>
        body
      </Dialog>,
    );
    const dialog = screen.getByRole("dialog");

    // The handle's row spans the sheet: the tap lands on it, not on the dialog itself.
    fireEvent.pointerDown(dialog.firstElementChild!);
    fireEvent.click(dialog.firstElementChild!);
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.pointerDown(dialog);
    fireEvent.click(dialog);
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("stays open after a drag from inside that ends on the scrim", () => {
    const onClose = vi.fn();
    render(
      <Dialog title="Edit" onClose={onClose}>
        <input aria-label="Name" />
      </Dialog>,
    );
    const dialog = screen.getByRole("dialog");

    // Selecting a field's text past the sheet's edge: the click lands on the dialog itself.
    fireEvent.pointerDown(screen.getByRole("textbox", { name: "Name" }));
    fireEvent.click(dialog);

    expect(onClose).not.toHaveBeenCalled();
  });
});
