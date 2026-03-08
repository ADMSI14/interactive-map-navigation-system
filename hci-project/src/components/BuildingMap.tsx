import { getMapData } from "../data/mockData";

const VIEWBOX = "0 0 400 280";

function getPathPoints(
  from: { x: number; y: number },
  to: { x: number; y: number }
) {
  const midY = (from.y + to.y) / 2;
  return `M ${from.x} ${from.y} L ${from.x} ${midY} L ${to.x} ${midY} L ${to.x} ${to.y}`;
}

interface BuildingMapProps {
  destinationRoom: string | null;
}

export function BuildingMap({ destinationRoom }: BuildingMapProps) {
  const { kiosk, rooms } = getMapData();
  const dest = destinationRoom ? rooms[destinationRoom as keyof typeof rooms] : null;
  const isZoomedIn = Boolean(destinationRoom);

  return (
    <div className="building-map-wrap">
      <div
        className={`building-map-zoom ${isZoomedIn ? "zoomed-in" : "zoomed-out"}`}
        aria-hidden
      >
        <svg
          className="building-map"
          viewBox={VIEWBOX}
          preserveAspectRatio="xMidYMid meet"
          aria-label="ITC building map"
        >
          <defs>
            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.15" />
            </filter>
          </defs>
          {/* Floor plan: C level (kiosk here), D and E level areas - light fills to match white theme */}
          <rect x="20" y="30" width="360" height="220" rx="10" fill="#f5f5f5" stroke="#e0e0e0" strokeWidth="2" />
          <rect x="35" y="45" width="160" height="190" rx="6" fill="#fafafa" stroke="#e0e0e0" strokeWidth="1.5" />
          <text x="115" y="65" textAnchor="middle" className="map-label" fontSize="11" fontWeight="bold">
            Level C (You are here)
          </text>
          <rect x="205" y="45" width="85" height="190" rx="6" fill="#f0f0f0" stroke="#e0e0e0" strokeWidth="1.5" />
          <text x="247" y="65" textAnchor="middle" className="map-label" fontSize="10">
            Level D
          </text>
          <rect x="300" y="45" width="75" height="190" rx="6" fill="#f0f0f0" stroke="#e0e0e0" strokeWidth="1.5" />
          <text x="337" y="65" textAnchor="middle" className="map-label" fontSize="10">
            Level E
          </text>
          <rect x="50" y="165" width="130" height="35" rx="4" fill="#eeeeee" stroke="#e0e0e0" strokeWidth="1" />
          <text x="115" y="185" textAnchor="middle" className="map-label" fontSize="9">
            Entrance / Hallway
          </text>
          {Object.entries(rooms).map(([name, pos]) => {
            const isDest = destinationRoom === name;
            return (
              <g key={name}>
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={isDest ? 14 : 10}
                  fill={isDest ? "var(--kiosk-accent)" : "#fff"}
                  stroke={isDest ? "var(--kiosk-accent)" : "#a39e96"}
                  strokeWidth="2"
                  filter="url(#shadow)"
                />
                <text x={pos.x} y={pos.y + 22} textAnchor="middle" className="map-room-label" fontSize="9">
                  {name}
                </text>
              </g>
            );
          })}
          {dest && (
            <path
              d={getPathPoints(kiosk, dest)}
              fill="none"
              stroke="var(--kiosk-accent)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="8 6"
              opacity="0.9"
            />
          )}
          <g className="you-are-here">
            <circle cx={kiosk.x} cy={kiosk.y} r="12" fill="var(--kiosk-accent)" stroke="#fff" strokeWidth="3" />
            <text x={kiosk.x} y={kiosk.y + 28} textAnchor="middle" className="map-room-label" fontSize="9" fontWeight="bold">
              You are here
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
