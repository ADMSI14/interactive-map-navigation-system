import React, { useMemo, useState } from "react";
import type { MapLabelsBundle } from "../i18n/mapLabels";
import { mapLabels as defaultMapLabels } from "../i18n/mapLabels";

type Label = { id: string; text: string; x: number; y: number };

/** Hover: professor / lab name (no ITD prefix here; added in labelTextFor). */
const ROOM_HOVER_LABELS: Record<string, string> = {
  "414": "Lab",
  "415": "Lab",
  "418": "Maclsaac Dawn",
  "419": "Song Wei",
  "420": "Fleming Michael",
  "421": "Paul Cook",
  "422": "Leah Bidlake",
  "423": "Natalie Webber",
};

// This “first floor” map intentionally duplicates the ground floor map layout,
// then changes only the 314–317 region per project requirement.
const ROOM_LABELS_BASE: Label[] = [
  // Left column
  { id: "423", text: "423", x: 210, y: 312 },
  { id: "422", text: "422", x: 210, y: 374 },
  { id: "421", text: "421", x: 210, y: 435 },
  { id: "420", text: "420", x: 210, y: 495 },
  { id: "419", text: "419", x: 210, y: 555 },
  { id: "418", text: "418", x: 210, y: 614 },

  // Merged/split area (314–317)
  { id: "414", text: "414", x: 420, y: 390 },
  { id: "415", text: "415", x: 420, y: 610 },
  { id: "study-space", text: "Study space", x: 350, y: 125 },
];

const AREA_LABEL_COORDS_FF: Array<{
  id: string;
  x: number;
  y: number;
}> = [
  { id: "elevator", x: 380, y: 268 },
  { id: "stairs", x: 240, y: 708 },
  { id: "mens-wash", x: 470, y: 252 },
  { id: "womens-wash", x: 245, y: 252 },
];

/** “You are here” and route start: elevator bank vs stair landing on this floor plan. */
const POV_BY_ORIGIN: Record<
  "elevator" | "stairs",
  { cx: number; cy: number; bubbleTx: number; bubbleTy: number }
> = {
  /* Hallway north of the elevator rect (320–440 × 240–280): centered over the doors. */
  elevator: { cx: 380, cy: 218, bubbleTx: 328, bubbleTy: 175 },
  stairs: { cx: 240, cy: 680, bubbleTx: 188, bubbleTy: 637 },
};

/** North–south corridor spine between the left room stack (ends ~260) and the elevator/right block (~320+). */
const SPINE_X = 290;
/** Hallway threshold at the east side of the left room column (doors face the spine). */
const DOOR_X_LEFT = 260;
/** Hallway threshold at the west side of labs 414/415 (doors face the spine). */
const DOOR_X_RIGHT = 320;

const LEFT_STACK_ROOM_IDS = new Set([
  "423",
  "422",
  "421",
  "420",
  "419",
  "418",
]);

/**
 * Orthogonal path that stays in shared corridors (spine + north lobby), never through room solids.
 * - Always: POV → spine (same y as POV) → along spine → door line → optional short stub to label on hall side only.
 * - Left stack: end at (DOOR_X_LEFT, destY), not through room interior to the label.
 * - Right labs: end at (DOOR_X_RIGHT, destY); avoids vertical cuts through 414/415 at x=elevator.
 * - Study space: spine north, then east under the north lobby (y below service desk footprint).
 */
function buildHallwayRouteD(
  origin: "elevator" | "stairs",
  destX: number,
  destY: number,
  destId: string,
): string {
  const start =
    origin === "elevator" ? POV_BY_ORIGIN.elevator : POV_BY_ORIGIN.stairs;
  const { cx: sx, cy: sy } = start;

  // 1) Join the main spine at the same latitude as the POV (hall east–west run).
  let d = `M ${sx} ${sy} L ${SPINE_X} ${sy}`;

  if (destId === "study-space") {
    // North lobby: spine up, then east along y=135 (above desk lower edge ~160), then to label.
    const yNorthHall = 135;
    return `${d} L ${SPINE_X} ${yNorthHall} L ${destX} ${yNorthHall} L ${destX} ${destY}`;
  }

  // Level-D washrooms: hall between male/female toilet labels (corridor y≈252), not through rooms
  if (destId === "washroom-d") {
    const midX = 358;
    const midY = 252;
    return `${d} L ${SPINE_X} ${midY} L ${midX} ${midY}`;
  }

  // Level-D washrooms (when we draw routes to each toilet separately):
  // end at the corridor edges, not on the elevator boundary.
  if (destId === "womens-wash") {
    // Female toilet polygon spans x=200..260; corridor edge is x=260.
    return `${d} L ${SPINE_X} ${destY} L 260 ${destY}`;
  }
  if (destId === "mens-wash") {
    // Avoid crossing the elevator rectangle band (y≈240..280, x=320..440).
    // Go north to the hallway (y aligned with the elevator POV), move east, then come south.
    const yNorthHall = POV_BY_ORIGIN.elevator.cy;
    return `${d} L ${SPINE_X} ${yNorthHall} L 440 ${yNorthHall} L 440 ${destY}`;
  }

  if (LEFT_STACK_ROOM_IDS.has(destId)) {
    return `${d} L ${SPINE_X} ${destY} L ${DOOR_X_LEFT} ${destY}`;
  }

  if (destId === "414" || destId === "415") {
    return `${d} L ${SPINE_X} ${destY} L ${DOOR_X_RIGHT} ${destY}`;
  }

  // Fallback: spine + nearest door line by side
  const useRightDoor = destX >= SPINE_X;
  const doorX = useRightDoor ? DOOR_X_RIGHT : DOOR_X_LEFT;
  return `${d} L ${SPINE_X} ${destY} L ${doorX} ${destY}`;
}

interface FirstFloorMapProps {
  povOrigin: "elevator" | "stairs";
  destinationRooms?: string[] | null;
  onClick?: (roomId: string) => void;
  mapLabels?: MapLabelsBundle;
}

function FeatureIconWrap({
  x,
  y,
  size,
  children,
}: {
  x: number;
  y: number;
  size: number;
  children: React.ReactNode;
}) {
  return (
    <g
      transform={`translate(${x - size / 2}, ${y - size / 2})`}
      style={{ pointerEvents: "none" }}
      aria-hidden
    >
      <rect
        x={0}
        y={0}
        width={size}
        height={size}
        rx={size * 0.22}
        fill="#ffffff"
        opacity={0.95}
        stroke="#1f1f1f"
        strokeOpacity={0.25}
        strokeWidth={1}
      />
      <g transform={`translate(${size * 0.18}, ${size * 0.18})`}>
        {children}
      </g>
    </g>
  );
}

function ElevatorIcon({ size }: { size: number }) {
  const s = size;
  const w = s * 0.64;
  const h = s * 0.64;
  const cx = w / 2;
  return (
    <g
      stroke="#1f1f1f"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      opacity={0.9}
    >
      <rect x={0} y={0} width={w} height={h} rx={4} />
      <path d={`M ${cx} ${h * 0.18} L ${cx} ${h * 0.42}`} />
      <path
        d={`M ${cx} ${h * 0.18} L ${cx - w * 0.12} ${h * 0.3}`}
      />
      <path
        d={`M ${cx} ${h * 0.18} L ${cx + w * 0.12} ${h * 0.3}`}
      />
      <path d={`M ${cx} ${h * 0.82} L ${cx} ${h * 0.58}`} />
      <path
        d={`M ${cx} ${h * 0.82} L ${cx - w * 0.12} ${h * 0.7}`}
      />
      <path
        d={`M ${cx} ${h * 0.82} L ${cx + w * 0.12} ${h * 0.7}`}
      />
    </g>
  );
}

function WashroomIcon({ size }: { size: number }) {
  const s = size;
  const w = s * 0.64;
  const h = s * 0.64;
  const headR = w * 0.12;
  return (
    <g fill="#1f1f1f" opacity={0.85}>
      <circle cx={w * 0.28} cy={h * 0.2} r={headR} />
      <rect
        x={w * 0.22}
        y={h * 0.32}
        width={w * 0.12}
        height={h * 0.32}
        rx={2}
      />
      <circle cx={w * 0.72} cy={h * 0.2} r={headR} />
      <path
        d={[
          `M ${w * 0.66} ${h * 0.32}`,
          `L ${w * 0.78} ${h * 0.32}`,
          `L ${w * 0.84} ${h * 0.64}`,
          `L ${w * 0.6} ${h * 0.64}`,
          "Z",
        ].join(" ")}
      />
      <rect
        x={w * 0.49}
        y={h * 0.16}
        width={w * 0.02}
        height={h * 0.52}
        opacity={0.35}
      />
    </g>
  );
}

function StairsIcon({ size }: { size: number }) {
  const s = size;
  const w = s * 0.64;
  const h = s * 0.64;
  return (
    <g fill="#1f1f1f" opacity={0.85}>
      <path
        d={[
          `M ${w * 0.1} ${h * 0.8}`,
          `H ${w * 0.45}`,
          `V ${h * 0.6}`,
          `H ${w * 0.6}`,
          `V ${h * 0.4}`,
          `H ${w * 0.75}`,
          `V ${h * 0.2}`,
          `H ${w * 0.9}`,
          `V ${h * 0.9}`,
          `H ${w * 0.1}`,
          "Z",
        ].join(" ")}
      />
      <path
        d={[
          `M ${w * 0.28} ${h * 0.24}`,
          `L ${w * 0.28} ${h * 0.06}`,
          `M ${w * 0.28} ${h * 0.06}`,
          `L ${w * 0.2} ${h * 0.14}`,
          `M ${w * 0.28} ${h * 0.06}`,
          `L ${w * 0.36} ${h * 0.14}`,
        ].join(" ")}
        stroke="#1f1f1f"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity={0.8}
      />
    </g>
  );
}

export default function FirstFloorMap({
  povOrigin,
  destinationRooms = null,
  onClick,
  mapLabels: mapLabelsProp,
}: FirstFloorMapProps) {
  const L = mapLabelsProp ?? defaultMapLabels.en;

  const roomLabels = useMemo(() => {
    return ROOM_LABELS_BASE.map((l) =>
      l.id === "study-space" ? { ...l, text: L.studySpace } : l,
    );
  }, [L]);

  const areaLabels = useMemo(
    () =>
      AREA_LABEL_COORDS_FF.map((c) => ({
        ...c,
        text:
          c.id === "elevator"
            ? L.elevator
            : c.id === "stairs"
              ? L.stairs
              : c.id === "mens-wash"
                ? L.maleToilet
                : L.femaleToilet,
      })),
    [L],
  );

  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const labelById = useMemo(() => {
    const m: Record<string, Label> = {};
    roomLabels.forEach((l) => (m[l.id] = l));
    return m;
  }, [roomLabels]);

  const stroke = "#000000";
  const pov = POV_BY_ORIGIN[povOrigin];

  const activeDestinations = (destinationRooms ?? []).filter(Boolean);
  const isWashroomDPair =
    activeDestinations.includes("mens-wash") &&
    activeDestinations.includes("womens-wash") &&
    activeDestinations.length === 2;
  const routePathsD = useMemo(() => {
    if (!activeDestinations.length) return [];

    // Level-D washrooms: draw 2 routes (to male + female) but keep them corridor-only.
    if (isWashroomDPair) {
      const male = AREA_LABEL_COORDS_FF.find((c) => c.id === "mens-wash");
      const female = AREA_LABEL_COORDS_FF.find((c) => c.id === "womens-wash");
      if (!male || !female) return [];
      return [
        buildHallwayRouteD(povOrigin, male.x, male.y, "mens-wash"),
        buildHallwayRouteD(povOrigin, female.x, female.y, "womens-wash"),
      ];
    }

    const destId = activeDestinations[0];
    if (!destId) return [];

    if (destId === "washroom-d") {
      return [buildHallwayRouteD(povOrigin, 358, 252, "washroom-d")];
    }

    const routeLabel = labelById[destId];
    if (!routeLabel) return [];

    return [
      buildHallwayRouteD(povOrigin, routeLabel.x, routeLabel.y, destId),
    ];
  }, [activeDestinations, isWashroomDPair, povOrigin, labelById]);

  const roomFill = (id: string) =>
    activeDestinations.includes(id) ? "var(--kiosk-accent)" : "#ffffff";

  const labelTextFor = (l: Label) => {
    if (hoveredId !== l.id) return l.text;
    if (l.id === "414" || l.id === "415") {
      return `ITD ${l.text} — ${L.firstFloorHoverLab}`;
    }
    const h = ROOM_HOVER_LABELS[l.id];
    return h ? `ITD ${l.text} — ${h}` : `ITD ${l.text}`;
  };

  const handleRoomClick = (id: string) => {
    onClick?.(id);
  };

  return (
    <svg
      className="wayfinding-floor-svg"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 801 721"
      preserveAspectRatio="xMidYMid meet"
      aria-label={L.firstFloorMapAria}
    >
      {/* Walls */}
      <path d="M 180 180 L 200 180" fill="none" stroke={stroke} />
      <path d="M 500 180 L 800 180" fill="none" stroke={stroke} />

      <g>
        {/* Left column + stairs */}
        <rect
          x={160}
          y={280}
          width={100}
          height={60}
          fill={roomFill("423")}
          stroke={stroke}
          style={{ cursor: onClick ? "pointer" : "default" }}
          onMouseEnter={() => setHoveredId("423")}
          onMouseLeave={() => setHoveredId(null)}
          onClick={() => handleRoomClick("423")}
        />
        <rect
          x={160}
          y={340}
          width={100}
          height={60}
          fill={roomFill("422")}
          stroke={stroke}
          style={{ cursor: onClick ? "pointer" : "default" }}
          onMouseEnter={() => setHoveredId("422")}
          onMouseLeave={() => setHoveredId(null)}
          onClick={() => handleRoomClick("422")}
        />
        <rect
          x={160}
          y={400}
          width={100}
          height={60}
          fill={roomFill("421")}
          stroke={stroke}
          style={{ cursor: onClick ? "pointer" : "default" }}
          onMouseEnter={() => setHoveredId("421")}
          onMouseLeave={() => setHoveredId(null)}
          onClick={() => handleRoomClick("421")}
        />
        <rect
          x={160}
          y={460}
          width={100}
          height={60}
          fill={roomFill("420")}
          stroke={stroke}
          style={{ cursor: onClick ? "pointer" : "default" }}
          onMouseEnter={() => setHoveredId("420")}
          onMouseLeave={() => setHoveredId(null)}
          onClick={() => handleRoomClick("420")}
        />
        <rect
          x={160}
          y={520}
          width={100}
          height={60}
          fill={roomFill("419")}
          stroke={stroke}
          style={{ cursor: onClick ? "pointer" : "default" }}
          onMouseEnter={() => setHoveredId("419")}
          onMouseLeave={() => setHoveredId(null)}
          onClick={() => handleRoomClick("419")}
        />
        <rect
          x={160}
          y={580}
          width={100}
          height={60}
          fill={roomFill("418")}
          stroke={stroke}
          style={{ cursor: onClick ? "pointer" : "default" }}
          onMouseEnter={() => setHoveredId("418")}
          onMouseLeave={() => setHoveredId(null)}
          onClick={() => handleRoomClick("418")}
        />
        <rect x={160} y={640} width={160} height={80} fill="#ffffff" stroke={stroke} />

        {/* Right column — merged 314–317 into two equal rooms */}
        <rect
          x={320}
          y={280}
          width={200}
          height={220}
          fill={roomFill("414")}
          stroke={stroke}
          style={{ cursor: onClick ? "pointer" : "default" }}
          onMouseEnter={() => setHoveredId("414")}
          onMouseLeave={() => setHoveredId(null)}
          onClick={() => handleRoomClick("414")}
        />
        <rect
          x={320}
          y={500}
          width={200}
          height={220}
          fill={roomFill("415")}
          stroke={stroke}
          style={{ cursor: onClick ? "pointer" : "default" }}
          onMouseEnter={() => setHoveredId("415")}
          onMouseLeave={() => setHoveredId(null)}
          onClick={() => handleRoomClick("415")}
        />
      </g>

      {/* Elevator (same position as ground floor) */}
      <rect x={320} y={240} width={120} height={40} fill="#ffffff" stroke={stroke} />

      {/* Washrooms */}
      <path
        d="M 460 180 L 500 180 L 500 280 L 440 280 L 440 200 Z"
        fill="#ffffff"
        stroke={stroke}
      />
      <path
        d="M 200 180 L 200 280 L 260 280 L 260 200 L 240 180 Z"
        fill="#ffffff"
        stroke={stroke}
      />

      {/* Service desk */}
      <path
        d="M 220 80 L 480 80 L 480 120 L 420.2 120 L 420.2 160 L 381.2 180 L 318.8 180 L 279.8 160 L 279.8 120 L 220 120 Z"
        fill="#ffffff"
        stroke={stroke}
      />

      {/* Top Hallway Right */}
      <rect x={480} y={80} width={100} height={40} fill="#ffffff" stroke={stroke} />
      <rect x={580} y={80} width={220} height={40} fill="#ffffff" stroke={stroke} />

      {/* Top Exit */}
      <rect x={160} y={80} width={60} height={40} fill="#ffffff" stroke={stroke} />
      <path
        d="M 160 120 L 180 120 L 180 180 L 0 180 L 0 80 L 160 80 Z"
        fill="#ffffff"
        stroke={stroke}
      />

      {/* Route from entry (elevator or stairs) to destination — follows corridors */}
      {routePathsD.length > 0
        ? routePathsD.map((d, idx) => (
            <path
              key={idx}
              d={d}
              fill="none"
              stroke="var(--kiosk-accent)"
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="8 6"
              strokeDashoffset={idx * 6}
              opacity={0.9}
              style={{ pointerEvents: "none" }}
            />
          ))
        : null}

      {/* Feature icons */}
      <FeatureIconWrap x={380} y={238} size={28}>
        <ElevatorIcon size={28} />
      </FeatureIconWrap>
      <FeatureIconWrap x={240} y={662} size={28}>
        <StairsIcon size={28} />
      </FeatureIconWrap>
      <FeatureIconWrap x={470} y={214} size={28}>
        <WashroomIcon size={28} />
      </FeatureIconWrap>
      <FeatureIconWrap x={235} y={214} size={28}>
        <WashroomIcon size={28} />
      </FeatureIconWrap>

      {/* Feature labels (must not block hover/click) */}
      <g
        aria-label="Map features"
        style={{
          pointerEvents: "none",
          userSelect: "none",
        }}
      >
        {areaLabels.map((l) => (
          <text
            key={l.id}
            x={l.x}
            y={l.y}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#2b2b2b"
            fontSize={12}
            fontWeight={700}
            opacity={0.9}
          >
            {l.text}
          </text>
        ))}
      </g>

      {/* POV marker — drawn after feature labels so the red dot appears on top of “Elevator” / “Stairs” */}
      <g aria-label={L.youAreHere} style={{ pointerEvents: "none" }}>
        <circle
          cx={pov.cx}
          cy={pov.cy}
          r={10}
          fill="var(--kiosk-accent)"
          stroke="#ffffff"
          strokeWidth={3}
        />
        <circle
          cx={pov.cx}
          cy={pov.cy}
          r={18}
          fill="var(--kiosk-accent)"
          opacity={0.12}
        />
        <g transform={`translate(${pov.bubbleTx}, ${pov.bubbleTy})`}>
          <rect
            x={0}
            y={0}
            width={104}
            height={26}
            rx={13}
            fill="#ffffff"
            opacity={0.96}
            stroke="#1f1f1f"
            strokeOpacity={0.2}
            strokeWidth={1}
          />
          <path
            d="M 52 26 L 58 26 L 55 36 Z"
            fill="#ffffff"
            opacity={0.96}
            stroke="#1f1f1f"
            strokeOpacity={0.2}
            strokeWidth={1}
          />
          <text
            x={52}
            y={13}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#1f1f1f"
            fontSize={12}
            fontWeight={700}
          >
            {L.youAreHere}
          </text>
        </g>
      </g>

      {/* Labels */}
      <g style={{ pointerEvents: "none", userSelect: "none" }}>
        {roomLabels.map((l) => (
          <text
            key={l.id}
            x={l.x}
            y={l.y}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#1f1f1f"
            fontSize={
              hoveredId === l.id
                ? l.id === "422"
                  ? 9
                  : 12
                : 14
            }
            fontWeight={700}
            opacity={0.92}
          >
            {labelTextFor(l)}
          </text>
        ))}
      </g>

      {/* Hover ring */}
      {hoveredId && labelById[hoveredId] ? (
        <circle
          cx={labelById[hoveredId].x}
          cy={labelById[hoveredId].y}
          r={22}
          fill="none"
          stroke="var(--kiosk-accent)"
          strokeWidth={3}
          opacity={0.35}
          style={{ pointerEvents: "none" }}
        />
      ) : null}
    </svg>
  );
}

