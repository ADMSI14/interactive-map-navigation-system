import { useState } from "react";
import { AccessIcon } from "./AccessIcon";
import type { translations } from "../translations";
import type { Lang } from "../translations";

interface EventsProps {
  t: (typeof translations)[Lang];
}

export function Events({ t }: EventsProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { title, speaker, location, time, accessRequired, items } = t.events;

  return (
    <div className="screen events-screen">
      <h2 className="screen-title">{title}</h2>
      <ul className="events-list">
        {items.map((e) => (
          <li key={e.id} className="event-item">
            <button
              type="button"
              className="event-item-header"
              onClick={() => setExpandedId(expandedId === e.id ? null : e.id)}
            >
              <h3 className="event-title">{e.title}</h3>
              <p className="event-meta">
                {e.date} · {e.location}
              </p>
              <span className="event-toggle">{expandedId === e.id ? "−" : "+"}</span>
            </button>
            {expandedId === e.id && (
              <div className="event-details">
                <p>
                  <strong>{speaker}</strong> {e.speaker}
                </p>
                <p>
                  <strong>{location}</strong> {e.location}
                </p>
                <p>
                  <strong>{time}</strong> {e.time}
                </p>
                {e.accessCardRequired && (
                  <p className="event-access">
                    <AccessIcon /> <strong>{accessRequired}</strong>
                  </p>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
