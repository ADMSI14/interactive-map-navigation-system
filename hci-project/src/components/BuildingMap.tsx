import { getMapData } from "../data/mockData";
import floorplan from "../assets/ITC_Floor0.svg"; // import as file

const VIEWBOX = "0 0 400 280";

function getPathPoints(
  from: { x: number; y: number },
  to: { x: number; y: number },
) {
  const midY = (from.y + to.y) / 2;
  return `M ${from.x} ${from.y} L ${from.x} ${midY} L ${to.x} ${midY} L ${to.x} ${to.y}`;
}

interface BuildingMapProps {
  destinationRoom: string | null;
}

export function BuildingMap({ destinationRoom }: BuildingMapProps) {
  const { kiosk, rooms } = getMapData();
  const dest = destinationRoom
    ? rooms[destinationRoom as keyof typeof rooms]
    : null;

  return (
    <div className="building-map-wrap">
      <div
        className={`building-map-zoom ${
          destinationRoom ? "zoomed-in" : "zoomed-out"
        }`}
      >
        <svg
          className="building-map"
          viewBox={VIEWBOX}
          preserveAspectRatio="xMidYMid meet"
          aria-label="ITC building map"
        >
          <defs>
            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow
                dx="0"
                dy="2"
                stdDeviation="2"
                floodOpacity="0.15"
              />
            </filter>
          </defs>

          {/* Floorplan image */}
          <image href={floorplan} x="0" y="0" width="400" height="280" />

          {/* Rooms overlay */}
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
                <text
                  x={pos.x}
                  y={pos.y + 22}
                  textAnchor="middle"
                  className="map-room-label"
                  fontSize="9"
                >
                  {name}
                </text>
              </g>
            );
          })}

          {/* Path overlay */}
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

          {/* Kiosk marker */}
          <g className="you-are-here">
            <circle
              cx={kiosk.x}
              cy={kiosk.y}
              r="12"
              fill="var(--kiosk-accent)"
              stroke="#fff"
              strokeWidth="3"
            />
            <text
              x={kiosk.x}
              y={kiosk.y + 28}
              textAnchor="middle"
              className="map-room-label"
              fontSize="9"
              fontWeight="bold"
            >
              You are here
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
