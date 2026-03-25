import React, { useMemo, useState } from "react";
import { findPath, nodes } from "../data/wayfindingGraph";
import type { MapLabelsBundle } from "../i18n/mapLabels";
import { mapLabels as defaultMapLabels } from "../i18n/mapLabels";

interface FloorMapProps {
  destinationRoom?: string | null;
  destinationRooms?: string[] | null;
  onClick?: (roomId: string) => void;
  /** Feature labels (elevator, stairs, toilets); defaults to English. */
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
      {/* up arrow */}
      <path d={`M ${cx} ${h * 0.18} L ${cx} ${h * 0.42}`} />
      <path
        d={`M ${cx} ${h * 0.18} L ${cx - w * 0.12} ${h * 0.3}`}
      />
      <path
        d={`M ${cx} ${h * 0.18} L ${cx + w * 0.12} ${h * 0.3}`}
      />
      {/* down arrow */}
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
      {/* left person */}
      <circle cx={w * 0.28} cy={h * 0.2} r={headR} />
      <rect
        x={w * 0.22}
        y={h * 0.32}
        width={w * 0.12}
        height={h * 0.32}
        rx={2}
      />
      {/* right person */}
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
      {/* divider */}
      <rect x={w * 0.49} y={h * 0.16} width={w * 0.02} height={h * 0.52} opacity={0.35} />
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
      {/* small up arrow */}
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

const ROOM_NUMBER_LABELS: Array<{
  id: string;
  text: string;
  x: number;
  y: number;
}> = [
  // Top row
  { id: "304", text: "304", x: 430, y: 45 },
  { id: "306", text: "306", x: 350, y: 45 },

  // Left column
  { id: "323", text: "323", x: 200, y: 312 },
  { id: "322", text: "322", x: 200, y: 374 },
  { id: "321", text: "321", x: 200, y: 435 },
  { id: "320", text: "320", x: 200, y: 495 },
  { id: "319", text: "319", x: 200, y: 555 },
  { id: "318", text: "318", x: 200, y: 614 },

  // Right column
  { id: "314", text: "314", x: 430, y: 335 },
  { id: "315", text: "315", x: 420, y: 445 },
  { id: "316", text: "316", x: 400, y: 525 },
  { id: "317", text: "317", x: 420, y: 635 },
];

const ROOM_HOVER_LABELS: Record<string, string> = {
  "314": "ITC 314 — Co-op Office",
  "315": "ITC 315 — Currie Candace",
  "316": "ITC 316 — Facey Bryan",
  "317": "ITC 317 — Classroom",
  "318": "ITC 318 — Kent Kenneth",
  "319": "ITC 319 — Hull, Sonya",
  "320": "ITC 320 — McAllister Andrew",
  "321": "ITC 321 — Bremner David",
  "322": "ITC 322 — Evans Patricia",
  "323": "ITC 323 — Avegay Galinato",
};

const AREA_LABEL_COORDS: Array<{
  id: string;
  x: number;
  y: number;
}> = [
  { id: "elevator", x: 380, y: 260 },
  { id: "stairs-entry", x: 240, y: 708 },
  { id: "mens-wash", x: 470, y: 252 },
  { id: "womens-wash", x: 245, y: 252 },
];

const FloorMap: React.FC<FloorMapProps> = ({
  destinationRoom,
  destinationRooms,
  onClick,
  mapLabels: mapLabelsProp,
}) => {
  const L = mapLabelsProp ?? defaultMapLabels.en;
  const areaLabels = useMemo(
    () =>
      AREA_LABEL_COORDS.map((c) => ({
        ...c,
        text:
          c.id === "elevator"
            ? L.elevator
            : c.id === "stairs-entry"
              ? L.stairs
              : c.id === "mens-wash"
                ? L.maleToilet
                : L.femaleToilet,
      })),
    [L],
  );

  const stroke = "#000000";
  const [hoveredRoomId, setHoveredRoomId] = useState<string | null>(null);

  const hoverTextForRoom = (id: string) =>
    L.floorMapHover[id] ?? ROOM_HOVER_LABELS[id];

  const activeDestinations = (
    destinationRooms && destinationRooms.length > 0
      ? destinationRooms
      : destinationRoom
        ? [destinationRoom]
        : []
  ).filter(Boolean);

  // Highlight selected room
  const roomFill = (id: string) =>
    activeDestinations.includes(id) ? "var(--kiosk-accent)" : "#ffffff";

  // Check if room has a valid path node
  const isNavigable = (id: string) => !!nodes[id];

  // Handle click with UX feedback
  const handleRoomClick = (id: string) => {
    console.log("Clicked:", id);
    console.log("Node exists:", !!nodes[id]);
    console.log("Neighbors:", nodes[id]?.neighbors);

    if (isNavigable(id)) {
      onClick?.(id);
    } else {
      console.warn(`No route available for ${id}`);
    }
  };

  const handleRoomHover = (id: string | null) => {
    setHoveredRoomId(id);
  };

  // Safe path calculation
  const paths = activeDestinations
    .filter((id) => Boolean(id && nodes[id]))
    .map((id) => ({
      id,
      nodes: findPath("kiosk", id),
    }));

  return (
    <svg
      className="wayfinding-floor-svg"
      xmlns="http://www.w3.org/2000/svg"
      //width="1181"
      //height="721"
      viewBox="0 0 801 721"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Walls */}
      <path d="M 180 180 L 200 180" fill="none" stroke={stroke} />
      <path d="M 500 180 L 800 180" fill="none" stroke={stroke} />

      <g>
        {/* Helper for cursor */}
        {/*
          pointer = clickable
          not-allowed = no path
        */}

        {/* TEMPORY BOX FOR TESTING */}
        {/* <rect x={0} y={0} width={801} height={721} stroke={stroke}/> */}

        {/* Left column + stairs */}
        <path
          d="M 260 280 L 260 299.8 L 240 320.2 L 240 340 L 160 340 L 160 280 Z"
          fill={roomFill("323")}
          stroke={stroke}
          style={{ cursor: isNavigable("323") ? "pointer" : "not-allowed" }}
          onClick={() => handleRoomClick("323")}
          onMouseEnter={() => handleRoomHover("323")}
          onMouseLeave={() => handleRoomHover(null)}
        />
        <path
          d="M 240 340 L 240 359.8 L 260 376 L 260 400 L 160 400 L 160 340 Z"
          fill={roomFill("322")}
          stroke={stroke}
          style={{ cursor: isNavigable("322") ? "pointer" : "not-allowed" }}
          onClick={() => handleRoomClick("322")}
          onMouseEnter={() => handleRoomHover("322")}
          onMouseLeave={() => handleRoomHover(null)}
        />
        <rect
          x={160}
          y={400}
          width={80}
          height={60}
          fill={roomFill("321")}
          stroke={stroke}
          style={{ cursor: isNavigable("321") ? "pointer" : "not-allowed" }}
          onClick={() => handleRoomClick("321")}
          onMouseEnter={() => handleRoomHover("321")}
          onMouseLeave={() => handleRoomHover(null)}
        />
        <rect
          x={160}
          y={460}
          width={80}
          height={60}
          fill={roomFill("320")}
          stroke={stroke}
          style={{ cursor: isNavigable("320") ? "pointer" : "not-allowed" }}
          onClick={() => handleRoomClick("320")}
          onMouseEnter={() => handleRoomHover("320")}
          onMouseLeave={() => handleRoomHover(null)}
        />
        <rect
          x={160}
          y={520}
          width={80}
          height={60}
          fill={roomFill("319")}
          stroke={stroke}
          style={{ cursor: isNavigable("319") ? "pointer" : "not-allowed" }}
          onClick={() => handleRoomClick("319")}
          onMouseEnter={() => handleRoomHover("319")}
          onMouseLeave={() => handleRoomHover(null)}
        />
        <path
          d="M 240 580 L 240 599.8 L 260 616 L 260 640 L 160 640 L 160 580 Z"
          fill={roomFill("318")}
          stroke={stroke}
          style={{ cursor: isNavigable("318") ? "pointer" : "not-allowed" }}
          onClick={() => handleRoomClick("318")}
          onMouseEnter={() => handleRoomHover("318")}
          onMouseLeave={() => handleRoomHover(null)}
        />
        <rect
          x={160}
          y={640}
          width={160}
          height={80}
          fill={roomFill("stairs-entry")}
          stroke={stroke}
          style={{
            cursor: isNavigable("stairs-entry") ? "pointer" : "not-allowed",
          }}
          onClick={() => handleRoomClick("stairs-entry")}
        />

        {/* Right column */}
        <path
          d="M 320 280 L 520 280 L 520 380 L 360 380 L 360 320 L 320 320 Z"
          fill={roomFill("314")}
          stroke={stroke}
          style={{ cursor: isNavigable("314") ? "pointer" : "not-allowed" }}
          onClick={() => handleRoomClick("314")}
          onMouseEnter={() => handleRoomHover("314")}
          onMouseLeave={() => handleRoomHover(null)}
        />
        <rect
          x={320}
          y={320}
          width={40}
          height={60}
          fill={roomFill("314-side")}
          stroke={stroke}
          style={{
            cursor: isNavigable("314-side") ? "pointer" : "not-allowed",
          }}
          onClick={() => handleRoomClick("314-side")}
        />
        <rect
          x={320}
          y={380}
          width={200}
          height={120}
          fill={roomFill("315")}
          stroke={stroke}
          style={{ cursor: isNavigable("315") ? "pointer" : "not-allowed" }}
          onClick={() => handleRoomClick("315")}
          onMouseEnter={() => handleRoomHover("315")}
          onMouseLeave={() => handleRoomHover(null)}
        />
        <rect
          x={320}
          y={500}
          width={160}
          height={40}
          fill={roomFill("316")}
          stroke={stroke}
          style={{ cursor: isNavigable("316") ? "pointer" : "not-allowed" }}
          onClick={() => handleRoomClick("316")}
          onMouseEnter={() => handleRoomHover("316")}
          onMouseLeave={() => handleRoomHover(null)}
        />
        <rect
          x={480}
          y={500}
          width={40}
          height={40}
          fill={roomFill("316-back")}
          stroke={stroke}
          style={{
            cursor: isNavigable("316-back") ? "pointer" : "not-allowed",
          }}
          onClick={() => handleRoomClick("316-back")}
        />
        <rect
          x={320}
          y={540}
          width={200}
          height={180}
          fill={roomFill("317")}
          stroke={stroke}
          style={{ cursor: isNavigable("317") ? "pointer" : "not-allowed" }}
          onClick={() => handleRoomClick("317")}
          onMouseEnter={() => handleRoomHover("317")}
          onMouseLeave={() => handleRoomHover(null)}
        />
      </g>

      {/* Elevator */}
      <rect
        x={320}
        y={240}
        width={120}
        height={40}
        fill={roomFill("elevator")}
        stroke={stroke}
        style={{ cursor: isNavigable("elevator") ? "pointer" : "not-allowed" }}
        onClick={() => handleRoomClick("elevator")}
      />

      {/* Washrooms */}
      <path
        d="M 460 180 L 500 180 L 500 280 L 440 280 L 440 200 Z"
        fill={roomFill("mens-wash")}
        stroke={stroke}
        style={{ cursor: isNavigable("mens-wash") ? "pointer" : "not-allowed" }}
        onClick={() => handleRoomClick("mens-wash")}
      />
      <path
        d="M 200 180 L 200 280 L 260 280 L 260 200 L 240 180 Z"
        fill={roomFill("womens-wash")}
        stroke={stroke}
        style={{
          cursor: isNavigable("womens-wash") ? "pointer" : "not-allowed",
        }}
        onClick={() => handleRoomClick("womens-wash")}
      />

      {/* Service desk */}
      <rect
        x={220}
        y={0}
        width={100}
        height={80}
        fill={roomFill("top-left")}
        stroke={stroke}
        style={{
          cursor: isNavigable("top-left") ? "pointer" : "not-allowed",
        }}
        onClick={() => handleRoomClick("top-left")}
      />
      <rect
        x={320}
        y={0}
        width={60}
        height={80}
        fill={roomFill("top-middle")}
        stroke={stroke}
        style={{
          cursor: isNavigable("top-middle") ? "pointer" : "not-allowed",
        }}
        onClick={() => handleRoomClick("top-middle")}
        onMouseEnter={() => handleRoomHover("306")}
        onMouseLeave={() => handleRoomHover(null)}
      />
      <rect
        x={380}
        y={0}
        width={100}
        height={80}
        fill={roomFill("304")}
        stroke={stroke}
        style={{
          cursor: isNavigable("304") ? "pointer" : "not-allowed",
        }}
        onClick={() => handleRoomClick("304")}
        onMouseEnter={() => handleRoomHover("304")}
        onMouseLeave={() => handleRoomHover(null)}
      />
      <path
        d="M 220 80 L 480 80 L 480 120 L 420.2 120 L 420.2 160 L 381.2 180 L 318.8 180 L 279.8 160 L 279.8 120 L 220 120 Z"
        fill={roomFill("service-desk")}
        stroke={stroke}
        style={{
          cursor: isNavigable("service-desk") ? "pointer" : "not-allowed",
        }}
        onClick={() => handleRoomClick("service-desk")}
      />

      {/* Top Hallway Right */}
      <rect
        x={480}
        y={80}
        width={100}
        height={40}
        fill={roomFill("hallway-left")}
        stroke={stroke}
        style={{
          cursor: isNavigable("hallway-left") ? "pointer" : "not-allowed",
        }}
        onClick={() => handleRoomClick("hallway-left")}
      />
      <rect
        x={580}
        y={80}
        width={220}
        height={40}
        fill={roomFill("hall-seats-1f")}
        stroke={stroke}
        style={{
          cursor: isNavigable("hall-seats-1f") ? "pointer" : "not-allowed",
        }}
        onClick={() => handleRoomClick("hall-seats-1f")}
      />

      {/* Top Exit */}
      <rect
        x={160}
        y={80}
        width={60}
        height={40}
        fill={roomFill("exit-lot-b")}
        stroke={stroke}
        style={{
          cursor: isNavigable("exit-lot-b") ? "pointer" : "not-allowed",
        }}
        onClick={() => handleRoomClick("exit-lot-b")}
      />
      <path
        d="M 160 120 L 180 120 L 180 180 L 0 180 L 0 80 L 160 80 Z"
        fill={roomFill("top-exit")}
        stroke={stroke}
        style={{
          cursor: isNavigable("top-exit") ? "pointer" : "not-allowed",
        }}
        onClick={() => handleRoomClick("top-exit")}
      />

      {/* POV marker */}
      <g aria-label={L.youAreHere} style={{ pointerEvents: "none" }}>
        <circle
          cx={290}
          cy={175}
          r={10}
          fill="var(--kiosk-accent)"
          stroke="#ffffff"
          strokeWidth={3}
        />
        <circle cx={290} cy={175} r={18} fill="var(--kiosk-accent)" opacity={0.12} />

        {/* Label bubble */}
        <g transform="translate(238, 132)">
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
          {/* pointer */}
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

      {/* Room number labels (must not block clicks) */}
      <g
        aria-label="Room numbers"
        style={{
          pointerEvents: "none",
          userSelect: "none",
        }}
      >
        {ROOM_NUMBER_LABELS.map((l) => (
          <text
            key={l.id}
            x={l.x}
            y={l.y}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#1f1f1f"
            fontSize={hoveredRoomId === l.id ? 12 : 14}
            fontWeight={700}
            opacity={0.9}
          >
            {hoveredRoomId === l.id && hoverTextForRoom(l.id)
              ? hoverTextForRoom(l.id)
              : l.text}
          </text>
        ))}
      </g>

      {/* Feature labels (must not block clicks) */}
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

      <g transform="translate(185, 80)">
        {paths.map((p, idx) =>
          p.nodes.length > 0 ? (
            <path
              key={p.id}
              d={p.nodes
                .map((node, i) =>
                  i === 0 ? `M ${node.x} ${node.y}` : `L ${node.x} ${node.y}`,
                )
                .join(" ")}
              fill="none"
              stroke="var(--kiosk-accent)"
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="8 6"
              strokeDashoffset={idx * 6}
              opacity={0.9}
            />
          ) : null,
        )}

        {/* FOR DEBUGGING (disable for final) */}
        {/* }
        {pathNodes.map((node, i) => (
          <circle
            key={i}
            cx={node.x}
            cy={node.y}
            r={4}
            fill="var(--kiosk-accent)"
          />
        ))}
          */}
      </g>
    </svg>
  );
};

export default FloorMap;
