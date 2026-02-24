import { useState } from "react";
import type { translations } from "../translations";
import type { Lang } from "../translations";

interface FaqProps {
  t: (typeof translations)[Lang];
}

export function Faq({ t }: FaqProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const { title, items } = t.faq;

  return (
    <div className="screen faq-screen">
      <h2 className="screen-title">{title}</h2>
      <ul className="faq-list">
        {items.map((faq) => (
          <li key={faq.id} className="faq-item">
            <button
              type="button"
              className={`faq-question ${openId === faq.id ? "open" : ""}`}
              onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
            >
              {faq.q}
              <span className="faq-toggle">{openId === faq.id ? "−" : "+"}</span>
            </button>
            {openId === faq.id && <p className="faq-answer">{faq.a}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
