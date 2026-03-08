import type { ViewId } from "./KioskLayout";
import type { translations } from "../translations";
import type { Lang } from "../translations";

interface CoopProps {
  t: (typeof translations)[Lang];
  onNavigate: (page: ViewId) => void;
}

export function Coop({ t, onNavigate }: CoopProps) {
  const { title, hint, items } = t.coop;
  return (
    <div className="screen">
      <button type="button" className="back-to-home" onClick={() => onNavigate("home")}>
        {t.backToHome}
      </button>
      <h2 className="screen-title">{title}</h2>
      <p className="screen-hint">{hint}</p>
      <ul className="notices-list">
        {items.map((item) => (
          <li key={item.id} className="notice-item">
            <h3 className="notice-title">{item.title}</h3>
            <p className="notice-body">{item.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
