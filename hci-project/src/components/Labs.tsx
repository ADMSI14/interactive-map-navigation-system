import type { ViewId } from "./KioskLayout";
import type { translations } from "../translations";
import type { Lang } from "../translations";

interface LabsProps {
  t: (typeof translations)[Lang];
  onNavigate: (page: ViewId) => void;
}

export function Labs({ t, onNavigate }: LabsProps) {
  const { title, hint, items } = t.labs;
  return (
    <div className="screen">
      <button type="button" className="back-to-home" onClick={() => onNavigate("home")}>
        {t.backToHome}
      </button>
      <h2 className="screen-title">{title}</h2>
      <p className="screen-hint">{hint}</p>
      <ul className="notices-list">
        {items.map((lab) => (
          <li key={lab.id} className="notice-item">
            <h3 className="notice-title">{lab.name}</h3>
            <p className="notice-body">{lab.description}</p>
            <p className="notice-date" style={{ marginTop: "0.5rem", marginBottom: 0 }}>
              {lab.hours}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
