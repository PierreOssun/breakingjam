import {
  type MouseEvent,
  type PointerEvent,
  type SyntheticEvent,
  useLayoutEffect,
  useRef,
} from "react";

/** A native `<dialog>`'s ref: open as a modal while mounted, focus on its `[data-autofocus]`. */
export function useModal() {
  const ref = useRef<HTMLDialogElement>(null);
  // A layout effect, so the dialog also closes (and gives focus back) before it is removed.
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    // A frame later: StrictMode closes and reopens on mount, and a field focused before that
    // close is blurred by it, which marks it touched and shows "Required." on an empty form.
    const frame = requestAnimationFrame(() =>
      dialog.querySelector<HTMLElement>("[data-autofocus]")?.focus(),
    );
    return () => {
      cancelAnimationFrame(frame);
      dialog.close();
    };
  }, []);
  return ref;
}

/**
 * A native `<dialog>`'s close and scrim handlers: `onClose` once a close sticks, `onScrim` for a
 * press and a release both on the scrim around its content.
 */
export function useDialogEvents(onClose: () => void, onScrim: () => void) {
  const pressedScrim = useRef(false);
  // The dialog element itself is only reached around its content, its content filling its box.
  const onScrimItself = (event: SyntheticEvent<HTMLDialogElement>) =>
    event.target === event.currentTarget;
  return {
    onClose: (event: SyntheticEvent<HTMLDialogElement>) => {
      // StrictMode and Fast Refresh close and reopen on mount; that stale `close` arrives once
      // the dialog is open again and must not close it for good.
      if (!event.currentTarget.open) onClose();
    },
    onPointerDown: (event: PointerEvent<HTMLDialogElement>) => {
      pressedScrim.current = onScrimItself(event);
    },
    onClick: (event: MouseEvent<HTMLDialogElement>) => {
      // A drag from inside (selecting the search's text) also ends here, as a click on the
      // dialog: only a press on the scrim too closes it.
      if (pressedScrim.current && onScrimItself(event)) onScrim();
      pressedScrim.current = false;
    },
  };
}
