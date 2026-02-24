import type { ViewId } from "./KioskLayout";
import type { translations } from "../translations";
import type { Lang } from "../translations";

interface PeopleProps {
  t: (typeof translations)[Lang];
  onNavigate: (page: ViewId) => void;
}

export function People({ t, onNavigate }: PeopleProps) {
  const { title, hint, items } = t.professors;
  return (
    <div className="screen">
      <button type="button" className="back-to-home" onClick={() => onNavigate("home")}>
        {t.backToHome}
      </button>
      <h2 className="screen-title">{title}</h2>
      <p className="screen-hint">{hint}</p>
      <ul className="notices-list">
        {items.map((p) => (
          <li key={p.id} className="notice-item">
            <h3 className="notice-title">{p.name}</h3>
            <p className="notice-body">
              {p.role} — {p.office}
            </p>
            <p className="notice-date" style={{ marginTop: "0.35rem", marginBottom: 0, fontSize: "0.95rem" }}>
              {p.email}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
