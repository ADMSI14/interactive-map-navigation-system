import { useState } from "react";
import type { ViewId } from "./KioskLayout";
import type { translations } from "../translations";
import type { Lang } from "../translations";

interface FeedbackProps {
  t: (typeof translations)[Lang];
  onNavigate: (page: ViewId) => void;
}

export function Feedback({ t, onNavigate }: FeedbackProps) {
  const [showThankYou, setShowThankYou] = useState(false);
  const { title, hint, submitLabel, placeholder, thankYouTitle, thankYouMessage, close } = t.feedback;

  const handleSubmit = () => {
    setShowThankYou(true);
  };

  return (
    <div className="screen">
      <button type="button" className="back-to-home" onClick={() => onNavigate("home")}>
        {t.backToHome}
      </button>
      <h2 className="screen-title">{title}</h2>
      <p className="screen-hint">{hint}</p>
      <div className="notice-item" style={{ padding: "1.25rem" }}>
        <textarea
          className="kiosk-input"
          rows={4}
          placeholder={placeholder}
          aria-label="Feedback"
          style={{ resize: "vertical", minHeight: "100px" }}
        />
        <button type="button" className="btn btn-primary mt-3" onClick={handleSubmit}>
          {submitLabel}
        </button>
      </div>
      {showThankYou && (
        <div className="kiosk-modal-overlay" onClick={() => setShowThankYou(false)} aria-hidden>
          <div className="kiosk-modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="kiosk-modal-title">{thankYouTitle}</h3>
            <p className="kiosk-modal-body">{thankYouMessage}</p>
            <button type="button" className="btn btn-primary" onClick={() => setShowThankYou(false)}>
              {close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
