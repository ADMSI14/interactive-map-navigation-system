import type { ReactNode } from "react";
import { type Lang, translations } from "../translations";

const PAGES = [
  { id: "wayfinding", icon: "𖤣" }, // "📍" },
  { id: "faq", icon: "?" },
  { id: "home", icon: "🏠︎" }, //"⌂" }, // swapped home to middle, suggested in demo
  { id: "notices", icon: "!" }, //"📋" },
  { id: "events", icon: "🗓" }, // "📅" }, // 🗓 converts to 📅, need another to keep uniform
] as const;

export type PageId = (typeof PAGES)[number]["id"];
export type ViewId = PageId | "labs" | "professors" | "coop" | "feedback";

const NAV_KEYS: Record<PageId, "home" | "find" | "faq" | "notices" | "events"> =
  {
    home: "home",
    wayfinding: "find",
    faq: "faq",
    notices: "notices",
    events: "events",
  };

interface KioskLayoutProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  t: (typeof translations)[Lang];
  children: ReactNode;
}

export function KioskLayout({
  currentPage,
  onNavigate,
  lang,
  onLangChange,
  t,
  children,
}: KioskLayoutProps) {
  return (
    <div className="kiosk">
      <header className="kiosk-header kiosk-header-unb">
        <div className="kiosk-header-spacer" />
        <img src="/logo.png" alt="UNB" className="kiosk-logo" />
        <div className="kiosk-header-actions">
          <button
            type="button"
            className={`lang-btn ${lang === "en" ? "active" : ""}`}
            onClick={() => onLangChange("en")}
          >
            EN
          </button>
          <button
            type="button"
            className={`lang-btn ${lang === "fr" ? "active" : ""}`}
            onClick={() => onLangChange("fr")}
          >
            FR
          </button>
        </div>
      </header>
      <main className="kiosk-main">{children}</main>
      <nav className="kiosk-nav">
        {PAGES.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`nav-btn ${currentPage === p.id ? "active" : ""}`}
            onClick={() => onNavigate(p.id)}
          >
            <span className="nav-icon">{p.icon}</span>
            <span className="nav-label">{t.nav[NAV_KEYS[p.id]]}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
