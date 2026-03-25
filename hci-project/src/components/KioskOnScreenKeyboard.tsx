import { useEffect, useMemo, useRef, useState } from "react";
import type { Lang } from "../translations";

type KeyboardKey =
  | { kind: "char"; value: string }
  | { kind: "space" }
  | { kind: "backspace" }
  | { kind: "enter" };

type VariantPopupState = {
  open: boolean;
  options: string[];
  left: number;
  top: number;
};

/** Keeps focus on the search field when tapping keys (avoids blur closing the keyboard). */
function preventFocusSteal(e: React.PointerEvent) {
  e.preventDefault();
}

const FR_VARIANTS: Record<string, string[]> = {
  a: ["à", "â", "ä"],
  c: ["ç", "Ç"],
  e: ["é", "è", "ê"],
  i: ["î", "ï"],
  o: ["ô", "œ"],
  u: ["ù", "û", "ü"],
  y: ["ÿ"],
};

function makeCharKey(ch: string): KeyboardKey {
  return { kind: "char", value: ch };
}

function LetterKey({
  lang,
  base,
  keyboardRef,
  popupOpen,
  setPopup,
  onKey,
}: {
  lang: Lang;
  base: string;
  keyboardRef: React.RefObject<HTMLDivElement | null>;
  popupOpen: boolean;
  setPopup: React.Dispatch<React.SetStateAction<VariantPopupState>>;
  onKey: (key: KeyboardKey) => void;
}) {
  const variants = useMemo(() => {
    if (lang !== "fr") return [];
    return FR_VARIANTS[base] ?? [];
  }, [lang, base]);

  const longPressFiredRef = useRef(false);
  const pointerDownRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  // If popup closes while the same component remains mounted, reset suppression.
  useEffect(() => {
    if (!popupOpen) longPressFiredRef.current = false;
  }, [popupOpen]);

  const label = base === "'" ? "’" : base.toUpperCase();

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const openPopupForButton = (button: HTMLButtonElement) => {
    const keyboardEl = keyboardRef.current;
    if (!keyboardEl) return;
    const keyboardRect = keyboardEl.getBoundingClientRect();
    const rect = button.getBoundingClientRect();

    const popupHeight = 50;
    const left = rect.left - keyboardRect.left;
    let top = rect.top - keyboardRect.top - popupHeight;
    if (top < 6) top = 6;

    setPopup({ open: true, options: variants, left, top });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    preventFocusSteal(e);
    if (variants.length === 0) return;
    const button = e.currentTarget;
    pointerDownRef.current = true;
    longPressFiredRef.current = false;
    clearTimer();
    timerRef.current = window.setTimeout(() => {
      if (!pointerDownRef.current) return;
      longPressFiredRef.current = true;
      openPopupForButton(button);
    }, 380);
  };

  const endPointer = () => {
    if (variants.length === 0) return;
    pointerDownRef.current = false;
    clearTimer();
  };

  return (
    <button
      type="button"
      className="kiosk-keyboard-key"
      onClick={() => {
        if (variants.length > 0 && longPressFiredRef.current) return;
        onKey(makeCharKey(base));
      }}
      onPointerDown={onPointerDown}
      onPointerUp={endPointer}
      onPointerCancel={endPointer}
    >
      {label}
    </button>
  );
}

export default function KioskOnScreenKeyboard({
  lang,
  open,
  closeLabel,
  onClose,
  onKey,
  layout = "overlay",
}: {
  lang: Lang;
  open: boolean;
  closeLabel: string;
  onClose: () => void;
  onKey: (key: KeyboardKey) => void;
  /** `overlay`: fixed strip above nav (Wayfinding). `inline`: flows below content (Feedback). */
  layout?: "overlay" | "inline";
}) {
  const keyboardRef = useRef<HTMLDivElement | null>(null);
  const [popup, setPopup] = useState<VariantPopupState>({
    open: false,
    options: [],
    left: 0,
    top: 0,
  });

  useEffect(() => {
    if (!open) setPopup((p) => ({ ...p, open: false }));
  }, [open]);

  useEffect(() => {
    if (!popup.open) return;
    const onDocPointerDown = (e: PointerEvent) => {
      const el = e.target;
      if (!(el instanceof Element)) return;
      if (el.closest(".kiosk-keyboard-variant-popup")) return;
      setPopup((p) => (p.open ? { ...p, open: false } : p));
    };
    document.addEventListener("pointerdown", onDocPointerDown, true);
    return () => document.removeEventListener("pointerdown", onDocPointerDown, true);
  }, [popup.open]);

  if (!open) return null;

  return (
    <div
      className={
        "kiosk-keyboard-overlay" +
        (layout === "inline" ? " kiosk-keyboard-overlay--inline" : "")
      }
      role="dialog"
      aria-label="On screen keyboard"
    >
      <div className="kiosk-keyboard-panel">
        <div className="kiosk-keyboard-toolbar">
          <button
            type="button"
            className="kiosk-keyboard-close"
            onPointerDown={preventFocusSteal}
            onClick={onClose}
            aria-label={closeLabel}
          >
            {closeLabel}
          </button>
        </div>
        <div ref={keyboardRef} className="kiosk-keyboard">
        {/* Row 1: 1 2 3 4 5 6 7 8 9 0 */}
        {["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].map((ch) => (
          <button
            key={ch}
            type="button"
            className="kiosk-keyboard-key"
            onPointerDown={preventFocusSteal}
            onClick={() => onKey(makeCharKey(ch))}
          >
            {ch}
          </button>
        ))}

        {/* Row 2: Q W E R T Y U I O P */}
        {["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"].map((base) => (
          <LetterKey
            key={base}
            lang={lang}
            base={base}
            keyboardRef={keyboardRef}
            popupOpen={popup.open}
            setPopup={setPopup}
            onKey={onKey}
          />
        ))}

        {/* Row 3: A S D F G H J K L ' */}
        {["a", "s", "d", "f", "g", "h", "j", "k", "l", "'"].map((base) => (
          <LetterKey
            key={base}
            lang={lang}
            base={base}
            keyboardRef={keyboardRef}
            popupOpen={popup.open}
            setPopup={setPopup}
            onKey={onKey}
          />
        ))}

        {/* Row 4: Z X C V B N M - / . (C uses LetterKey in FR for long-press ç) */}
        {["z", "x", "c", "v", "b", "n", "m", "-", "/", "."].map((ch) =>
          ch === "c" ? (
            <LetterKey
              key="c"
              lang={lang}
              base="c"
              keyboardRef={keyboardRef}
              popupOpen={popup.open}
              setPopup={setPopup}
              onKey={onKey}
            />
          ) : (
            <button
              key={ch}
              type="button"
              className="kiosk-keyboard-key"
              onPointerDown={preventFocusSteal}
              onClick={() => onKey(makeCharKey(ch))}
            >
              {ch === "." || ch === "-" || ch === "/" ? ch : ch.toUpperCase()}
            </button>
          ),
        )}

        {/* Row 5: Delete + Space + Enter */}
        <button
          type="button"
          className="kiosk-keyboard-key kiosk-keyboard-key--backspace"
          onPointerDown={preventFocusSteal}
          onClick={() => onKey({ kind: "backspace" })}
        >
          Del
        </button>
        <button
          type="button"
          className="kiosk-keyboard-key kiosk-keyboard-key--space"
          onPointerDown={preventFocusSteal}
          onClick={() => onKey({ kind: "space" })}
        >
          Space
        </button>
        <button
          type="button"
          className="kiosk-keyboard-key kiosk-keyboard-key--enter"
          onPointerDown={preventFocusSteal}
          onClick={() => onKey({ kind: "enter" })}
        >
          Enter
        </button>

        {popup.open ? (
          <div
            className="kiosk-keyboard-variant-popup"
            style={{ left: popup.left, top: popup.top }}
          >
            {popup.options.map((opt) => (
              <button
                key={opt}
                type="button"
                className="kiosk-keyboard-key kiosk-keyboard-key--variant"
                onPointerDown={preventFocusSteal}
                onClick={() => {
                  setPopup((p) => ({ ...p, open: false }));
                  onKey(makeCharKey(opt));
                }}
              >
                {opt}
              </button>
            ))}
          </div>
        ) : null}
        </div>
      </div>
    </div>
  );
}

