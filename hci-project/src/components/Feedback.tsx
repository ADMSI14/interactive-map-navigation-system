import { useRef, useState } from "react";
import type { ViewId } from "./KioskLayout";
import type { translations } from "../translations";
import type { Lang } from "../translations";
import KioskOnScreenKeyboard from "./KioskOnScreenKeyboard";

interface FeedbackProps {
  t: (typeof translations)[Lang];
  onNavigate: (page: ViewId) => void;
  lang: Lang;
}

export function Feedback({ t, onNavigate, lang }: FeedbackProps) {
  const [showThankYou, setShowThankYou] = useState(false);
  const [text, setText] = useState("");
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const {
    title,
    hint,
    submitLabel,
    placeholder,
    thankYouTitle,
    thankYouMessage,
    close,
  } = t.feedback;
  const w = t.wayfinding;

  const applyEditWithCursor = (nextValue: string, nextCursor: number) => {
    setText(nextValue);
    window.requestAnimationFrame(() => {
      const el = textareaRef.current;
      if (!el) return;
      el.focus();
      try {
        el.setSelectionRange(nextCursor, nextCursor);
      } catch {
        // ignore
      }
    });
  };

  const insertTextAtCursor = (insert: string) => {
    const el = textareaRef.current;
    const start = el?.selectionStart ?? text.length;
    const end = el?.selectionEnd ?? start;
    const next = text.slice(0, start) + insert + text.slice(end);
    const nextCursor = start + insert.length;
    applyEditWithCursor(next, nextCursor);
  };

  const backspaceAtCursor = () => {
    const el = textareaRef.current;
    const start = el?.selectionStart ?? text.length;
    const end = el?.selectionEnd ?? start;

    if (start !== end) {
      const next = text.slice(0, start) + text.slice(end);
      applyEditWithCursor(next, start);
      return;
    }
    if (start <= 0) return;
    const next = text.slice(0, start - 1) + text.slice(end);
    applyEditWithCursor(next, start - 1);
  };

  const handleSubmit = () => {
    setKeyboardOpen(false);
    setShowThankYou(true);
  };

  const dismissThankYouAndGoHome = () => {
    setShowThankYou(false);
    setText("");
    setKeyboardOpen(false);
    onNavigate("home");
  };

  return (
    <div
      className={`screen feedback-screen${keyboardOpen ? " feedback-screen--keyboard-open" : ""}`}
    >
      <div className="feedback-body">
        <button type="button" className="back-to-home" onClick={() => onNavigate("home")}>
          {t.backToHome}
        </button>
        <h2 className="screen-title">{title}</h2>
        <p className="screen-hint">{hint}</p>
        <div className="notice-item feedback-form-card">
          <div
            className="feedback-textarea-wrap"
            onPointerDown={() => setKeyboardOpen(true)}
          >
            <textarea
              ref={textareaRef}
              className="kiosk-input feedback-textarea"
              placeholder={placeholder}
              aria-label="Feedback"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onFocus={() => setKeyboardOpen(true)}
            />
          </div>
          <button type="button" className="btn btn-primary feedback-submit-btn" onClick={handleSubmit}>
            {submitLabel}
          </button>
        </div>
      </div>
      {showThankYou && (
        <div className="kiosk-modal-overlay" onClick={dismissThankYouAndGoHome} aria-hidden>
          <div className="kiosk-modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="kiosk-modal-title">{thankYouTitle}</h3>
            <p className="kiosk-modal-body">{thankYouMessage}</p>
            <button type="button" className="btn btn-primary" onClick={dismissThankYouAndGoHome}>
              {close}
            </button>
          </div>
        </div>
      )}

      <div className="feedback-keyboard-slot" aria-hidden={!keyboardOpen}>
        <KioskOnScreenKeyboard
          lang={lang}
          open={keyboardOpen}
          layout="inline"
          closeLabel={w.keyboardClose}
          onClose={() => setKeyboardOpen(false)}
          onKey={(k) => {
            if (k.kind === "enter") {
              insertTextAtCursor("\n");
              return;
            }
            if (k.kind === "backspace") {
              backspaceAtCursor();
              return;
            }
            if (k.kind === "space") {
              insertTextAtCursor(" ");
              return;
            }
            if (k.kind === "char") {
              insertTextAtCursor(k.value);
            }
          }}
        />
      </div>
    </div>
  );
}
