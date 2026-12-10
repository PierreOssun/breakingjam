import { X } from "@phosphor-icons/react";
import { type ReactNode, useId } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "./Button";
import { IconButton } from "./IconButton";
import { useDialogEvents, useModal } from "./useModal";

const FOOTER =
  "flex gap-3 border-t border-border px-4 pt-3 pb-[max(16px,env(safe-area-inset-bottom))] lg:justify-end lg:px-6 lg:pb-6";

/** The footer's primary button: what it says and what it does; Cancel beside it closes. */
type DialogAction = {
  label: string;
  /** The Cancel button's text when not "Cancel". */
  cancel?: string;
  loading?: boolean;
  disabled?: boolean;
} & ({ form: string } | { onClick: () => void });

type DialogProps = {
  onClose: () => void;
  title: string;
  /** Beside the title, before the close button: a counter. */
  aside?: ReactNode;
  /**
   * `short`: auto height, 480px wide from lg · `form`: tall sheet, 560px wide from lg ·
   * `list`: 85% of the screen below lg, the list scrolling inside.
   */
  size?: "short" | "form" | "list";
  /** Asked before closing with unsaved edits (§4.9); the dialog stays open when declined. */
  confirmClose?: string;
  /** Sticks to the bottom, under a border. */
  action?: DialogAction;
  /** In place of `action`: the footer's own buttons, which close it themselves. */
  footer?: ReactNode;
  children: ReactNode;
};

/**
 * One component that changes shape by viewport (DESIGN.md §4.9): a bottom sheet below lg,
 * a centred dialog from lg. Open while mounted; the native `<dialog>` traps focus and
 * restores it on close. Focus starts on `[data-autofocus]` when a child has it.
 */
export function Dialog({
  onClose,
  title,
  aside,
  size = "short",
  confirmClose,
  action,
  footer,
  children,
}: DialogProps) {
  const { t } = useTranslation();
  const ref = useModal();
  const titleId = useId();

  const requestClose = () => {
    if (confirmClose && !window.confirm(confirmClose)) return;
    ref.current?.close();
  };
  const events = useDialogEvents(onClose, requestClose);

  const shape = {
    short: "max-h-[calc(100dvh-40px)] lg:w-[480px]",
    form: "h-[calc(100dvh-40px)] max-h-[calc(100dvh-40px)] lg:h-auto lg:w-[560px]",
    // A fixed height: a search narrowing the list must not drop the field under the keyboard.
    list: "h-[85dvh] lg:h-auto lg:w-[480px]",
  }[size];
  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      {...events}
      onCancel={(e) => {
        // Esc: same question as the close button.
        e.preventDefault();
        requestClose();
      }}
      className={`mx-0 mt-auto mb-0 w-full max-w-none flex-col rounded-t-xl border-t border-border-strong bg-surface-raised p-0 text-text shadow-lg backdrop:bg-scrim open:flex lg:m-auto lg:mt-[12vh] lg:max-h-[80vh] lg:rounded-lg lg:border ${shape}`}
    >
      {/* Full width, so a tap beside the handle lands in the sheet, not on the scrim. */}
      <div aria-hidden className="flex shrink-0 justify-center pt-2 lg:hidden">
        <span className="h-1 w-9 rounded-full bg-border-strong" />
      </div>
      <div className="flex items-center justify-between gap-3 px-4 pt-1 pb-2 lg:px-6 lg:pt-6">
        {/* A title may hold an email or a long name with no space to wrap at: it breaks
            anywhere rather than widening the dialog. */}
        <h2
          id={titleId}
          className="min-w-0 font-display text-display-md wrap-anywhere"
        >
          {title}
        </h2>
        {aside && <span className="ml-auto shrink-0">{aside}</span>}
        <IconButton label={t("dialog.close")} onClick={requestClose}>
          <X size={20} weight="bold" aria-hidden />
        </IconButton>
      </div>
      <div className="flex flex-1 flex-col gap-6 overflow-y-auto px-4 pt-2 pb-6 lg:px-6">
        {children}
      </div>
      {footer && <div className={FOOTER}>{footer}</div>}
      {action && (
        <div className={FOOTER}>
          <Button
            variant="ghost"
            className="flex-1 lg:flex-none"
            onClick={requestClose}
          >
            {action.cancel ?? t("form.cancel")}
          </Button>
          <Button
            {...("form" in action
              ? { type: "submit", form: action.form }
              : { onClick: action.onClick, "data-autofocus": true })}
            className="flex-[2] lg:flex-none"
            loading={action.loading}
            disabled={action.disabled}
          >
            {action.label}
          </Button>
        </div>
      )}
    </dialog>
  );
}
