import { X } from "@phosphor-icons/react";
import type { ReactNode, Ref } from "react";
import { useTranslation } from "react-i18next";

/** `plain`: a picker's value (§4.20) · `chosen`: a filter's choice, 44px, in primary. */
const LOOKS = {
  plain: {
    chip: "h-8 gap-1.5 border border-border bg-surface-raised pl-3 text-body-sm",
    button: "size-7 hover:bg-surface",
    x: 14,
  },
  chosen: {
    chip: "h-11 gap-2 border-[1.5px] border-primary bg-primary/10 pl-3.5 text-[15px]",
    button: "size-9 text-primary-text hover:bg-primary/10",
    x: 16,
  },
};

/** A chosen value in a picker, with the ✕ that removes it (DESIGN.md §4.20). */
export function RemovableChip({
  name,
  onRemove,
  look = "plain",
  buttonRef,
  className = "",
  children,
}: {
  /** What the ✕ is named after; the chip's text unless `children` says more. */
  name: string;
  onRemove: () => void;
  look?: keyof typeof LOOKS;
  /** The ✕, for whoever moves the focus once it is gone. */
  buttonRef?: Ref<HTMLButtonElement>;
  className?: string;
  children?: ReactNode;
}) {
  const { t } = useTranslation();
  const { chip, button, x } = LOOKS[look];
  return (
    <span
      className={`inline-flex max-w-full items-center rounded-full pr-1 font-bold ${chip} ${className}`}
    >
      {children ?? <span className="truncate">{name}</span>}
      <button
        ref={buttonRef}
        type="button"
        aria-label={t("picker.remove", { name })}
        onClick={onRemove}
        className={`grid shrink-0 cursor-pointer place-items-center rounded-full ${button}`}
      >
        <X size={x} weight="bold" aria-hidden />
      </button>
    </span>
  );
}
