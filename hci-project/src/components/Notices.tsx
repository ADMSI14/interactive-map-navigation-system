import type { translations } from "../translations";
import type { Lang } from "../translations";

interface NoticesProps {
  t: (typeof translations)[Lang];
}

export function Notices({ t }: NoticesProps) {
  const { title, items } = t.notices;
  return (
    <div className="screen notices-screen">
      <h2 className="screen-title">{title}</h2>
      <ul className="notices-list">
        {items.map((n) => (
          <li key={n.id} className="notice-item">
            <span className="notice-date">{n.date}</span>
            <h3 className="notice-title">{n.title}</h3>
            <p className="notice-body">{n.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
