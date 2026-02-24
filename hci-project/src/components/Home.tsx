import type { ViewId } from "./KioskLayout";
import { type Lang, translations } from "../translations";
import Button from "./Button";

interface HomeProps {
  t: (typeof translations)[Lang];
  onNavigate: (page: ViewId) => void;
}

export function Home({ t, onNavigate }: HomeProps) {
  const h = t.home;
  return (
    <div className="container mt-3 home-page">
      <div className="buttons-grid d-flex align-items-stretch gap-4">
        <div className="d-flex flex-column gap-3 flex-fill">
          <Button size="w-100 h-100" onClick={() => onNavigate("labs")}>
            {h.labs}
          </Button>
          <Button size="w-100 h-100" onClick={() => onNavigate("professors")}>
            {h.professors}
          </Button>
        </div>
        <div className="d-flex flex-column gap-3 flex-fill" style={{ flex: 20 }}>
          <Button
            size="w-100 h-100 flex-grow-1"
            onClick={() => onNavigate("wayfinding")}
          >
            {h.map}
          </Button>
          <Button size="w-100 btn-sm-grid" onClick={() => onNavigate("feedback")}>
            {h.feedback}
          </Button>
        </div>
        <div className="d-flex flex-column gap-3 flex-fill">
          <Button size="w-100 h-100" onClick={() => onNavigate("coop")}>
            {h.coop}
          </Button>
          <Button
            size="w-100 h-100"
            onClick={() => onNavigate("events")}
          >
            {h.events}
          </Button>
        </div>
      </div>
    </div>
  );
}
