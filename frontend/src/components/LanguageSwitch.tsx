import { CaretDown, Check, Globe } from "@phosphor-icons/react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { api } from "../api/client";
import { useMe } from "../features/auth/useMe";
import { LANGUAGES, setLanguage } from "../i18n";
import { buttonClasses } from "./buttonClasses";
import { useMenu } from "./useMenu";

// Below 360px the code alone, so the header's menu button still fits.
const BAR_BUTTON = `${buttonClasses("ghost", "sm")} max-[359px]:min-w-11 max-[359px]:px-2`;
const SHEET_ROW =
  "flex h-14 w-full cursor-pointer items-center gap-3 rounded-md px-3 text-title transition-colors duration-fast hover:bg-surface-raised";

/**
 * Globe + code button opening a listbox of languages, each named in its own language
 * (DESIGN.md §4.6); in the menu sheet, a full row with the language's name. Arrows move, Enter
 * or Space picks, Esc closes.
 */
export function LanguageSwitch({
  layout = "bar",
}: {
  layout?: "bar" | "sheet";
}) {
  const { t, i18n } = useTranslation();
  const sheet = layout === "sheet";
  const current =
    LANGUAGES.find((l) => l.code === i18n.resolvedLanguage) ?? LANGUAGES[0];
  const me = useMe().data;
  // An account that never said (a Google sign-in, a session older than M32) takes the site's
  // language once, so the emails others' actions send it can be read.
  const unknown = me != null && me.language == null;
  useEffect(() => {
    if (unknown)
      void api.PUT("/api/auth/language", { body: { language: current.code } });
  }, [unknown, current.code]);
  const menu = useMenu(LANGUAGES.length, (index) => {
    const language = LANGUAGES[index]?.code ?? current.code;
    setLanguage(language);
    // The account keeps it for the emails others' actions send it (M32); if this fails, the
    // next login says it again.
    if (me) void api.PUT("/api/auth/language", { body: { language } });
  });

  return (
    <div ref={menu.rootRef} className="relative">
      <button
        ref={menu.buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={menu.open}
        aria-controls={menu.open ? menu.id : undefined}
        aria-label={t("nav.language", { name: current.name })}
        onClick={() =>
          menu.toggle(LANGUAGES.findIndex((l) => l.code === current.code))
        }
        className={sheet ? SHEET_ROW : BAR_BUTTON}
      >
        <Globe
          size={sheet ? 20 : 16}
          weight="bold"
          className={sheet ? "" : "max-[359px]:hidden"}
          aria-hidden
        />
        <span>{sheet ? current.name : current.code.toUpperCase()}</span>
        <CaretDown
          size={16}
          weight="bold"
          className={sheet ? "" : "hidden lg:block"}
          aria-hidden
        />
      </button>
      {menu.open && (
        <ul
          id={menu.id}
          role="listbox"
          aria-label={t("nav.language", { name: current.name })}
          onKeyDown={menu.onKeyDown}
          onKeyUp={menu.onKeyUp}
          className={`absolute top-full z-50 mt-2 w-[200px] rounded-lg border border-border-strong bg-surface-raised p-1 shadow-lg ${sheet ? "left-0" : "right-0"}`}
        >
          {LANGUAGES.map((language, index) => {
            const selected = language.code === current.code;
            return (
              <li
                key={language.code}
                ref={(element) => {
                  menu.itemRefs.current[index] = element;
                }}
                role="option"
                lang={language.code}
                aria-selected={selected}
                tabIndex={index === menu.active ? 0 : -1}
                onClick={() => menu.pick(index)}
                className={`flex h-11 cursor-pointer items-center justify-between rounded-md px-3 text-body transition-colors duration-fast ${
                  selected ? "bg-surface font-bold" : "hover:bg-surface"
                }`}
              >
                {language.name}
                {selected && (
                  <Check
                    size={20}
                    weight="bold"
                    className="text-primary-text"
                    aria-hidden
                  />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
