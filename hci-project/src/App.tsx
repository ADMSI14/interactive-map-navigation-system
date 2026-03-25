import { useState, useRef, useEffect } from "react";
import "./App.css";
import { translations, type Lang } from "./translations";
import {
  KIOSK_INACTIVITY_SECONDS,
  KIOSK_TIMEOUT_COUNTDOWN_SECONDS,
} from "./config";
import {
  KioskLayout,
  type PageId,
  type ViewId,
} from "./components/KioskLayout";
import { Home } from "./components/Home";
import { Wayfinding } from "./components/Wayfinding";
import { Faq } from "./components/Faq";
import { Notices } from "./components/Notices";
import { Events } from "./components/Events";
import { Labs } from "./components/Labs";
import { People } from "./components/People";
import { Coop } from "./components/Coop";
import { Feedback } from "./components/Feedback";
function tabForView(view: ViewId): PageId {
  if (
    view === "labs" ||
    view === "professors" ||
    view === "coop" ||
    view === "feedback"
  )
    return "home";
  return view;
}
function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [page, setPage] = useState<ViewId>("home");
  const [showTimeoutModal, setShowTimeoutModal] = useState(false);
  const [countdown, setCountdown] = useState(KIOSK_TIMEOUT_COUNTDOWN_SECONDS);
  const lastActivityRef = useRef(Date.now());
  const [tick, setTick] = useState(0);
  const t = translations[lang];
  useEffect(() => {
    const updateActivity = () => {
      lastActivityRef.current = Date.now();
    };
    window.addEventListener("mousedown", updateActivity);
    window.addEventListener("keydown", updateActivity);
    window.addEventListener("touchstart", updateActivity);
    return () => {
      window.removeEventListener("mousedown", updateActivity);
      window.removeEventListener("keydown", updateActivity);
      window.removeEventListener("touchstart", updateActivity);
    };
  }, []);
  useEffect(() => {
    const id = setInterval(() => setTick((n) => n + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const resetToHome = () => {
    setShowTimeoutModal(false);
    setPage("home");
    lastActivityRef.current = Date.now();
    setCountdown(KIOSK_TIMEOUT_COUNTDOWN_SECONDS);
  };
  useEffect(() => {
    if (page === "home") {
      setShowTimeoutModal(false);
      return;
    }
    const elapsed = (Date.now() - lastActivityRef.current) / 1000;
    if (showTimeoutModal) {
      setCountdown((c) => (c <= 0 ? 0 : c - 1));
    } else if (elapsed >= KIOSK_INACTIVITY_SECONDS) {
      setShowTimeoutModal(true);
      setCountdown(KIOSK_TIMEOUT_COUNTDOWN_SECONDS);
    }
  }, [tick, page, showTimeoutModal]);
  useEffect(() => {
    if (showTimeoutModal && countdown === 0) {
      resetToHome();
    }
  }, [showTimeoutModal, countdown]);
  const handleNeedMoreTime = () => {
    lastActivityRef.current = Date.now();
    setShowTimeoutModal(false);
    setCountdown(KIOSK_TIMEOUT_COUNTDOWN_SECONDS);
  };
  return (
    <>
      {" "}
      <KioskLayout
        currentPage={tabForView(page)}
        onNavigate={(p: PageId) => setPage(p)}
        lang={lang}
        onLangChange={setLang}
        t={t}
      >
        {" "}
        {page === "home" && <Home t={t} onNavigate={setPage} />}{" "}
        {page === "wayfinding" && <Wayfinding t={t} lang={lang} />}{" "}
        {page === "faq" && <Faq t={t} />}{" "}
        {page === "notices" && <Notices t={t} />}{" "}
        {page === "events" && <Events t={t} />}{" "}
        {page === "labs" && <Labs t={t} onNavigate={setPage} />}{" "}
        {page === "professors" && <People t={t} onNavigate={setPage} />}{" "}
        {page === "coop" && <Coop t={t} onNavigate={setPage} />}{" "}
        {page === "feedback" && (
          <Feedback t={t} onNavigate={setPage} lang={lang} />
        )}{" "}
      </KioskLayout>{" "}
      {showTimeoutModal && (
        <div className="kiosk-modal-overlay">
          {" "}
          <div className="kiosk-modal">
            {" "}
            <h3 className="kiosk-modal-title">{t.timeout.title}</h3>{" "}
            <p className="kiosk-modal-body">
              {" "}
              {t.timeout.message.replace("{seconds}", String(countdown))}{" "}
            </p>{" "}
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleNeedMoreTime}
            >
              {" "}
              {t.timeout.needMoreTime}{" "}
            </button>{" "}
          </div>{" "}
        </div>
      )}{" "}
    </>
  );
}
export default App;
