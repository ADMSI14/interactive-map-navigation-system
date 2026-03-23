import React from "react";
import { findPath, nodes } from "../data/wayfindingGraph";

interface FloorMapProps {
  destinationRoom?: string | null;
  onClick?: (roomId: string) => void;
}

const FloorMap: React.FC<FloorMapProps> = ({ destinationRoom, onClick }) => {
  const stroke = "#000000";

  // Highlight selected room
  const roomFill = (id: string) =>
    destinationRoom === id ? "var(--kiosk-accent)" : "#ffffff";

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

  const OFFSET_X = 185;
  const OFFSET_Y = 80;

  const transformNode = (node: { x: number; y: number }) => ({
    x: node.x + OFFSET_X,
    y: node.y + OFFSET_Y,
  });

  // Safe path calculation
  const pathNodes =
    destinationRoom && nodes[destinationRoom] // && nodes["kiosk"]
      ? findPath("kiosk", destinationRoom)
      : [];

  const pathD = pathNodes
    .map((node, i) => {
      const p = transformNode(node);
      return i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`;
    })
    .join(" ");

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      //width="1181"
      //height="721"
      viewBox="0 0 801 721"
      preserveAspectRatio="xMidYMid meet"
      style={{ width: "90%", height: "90%" }}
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
        />
        <path
          d="M 240 340 L 240 359.8 L 260 376 L 260 400 L 160 400 L 160 340 Z"
          fill={roomFill("322")}
          stroke={stroke}
          style={{ cursor: isNavigable("322") ? "pointer" : "not-allowed" }}
          onClick={() => handleRoomClick("322")}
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
        />
        <path
          d="M 240 580 L 240 599.8 L 260 616 L 260 640 L 160 640 L 160 580 Z"
          fill={roomFill("318")}
          stroke={stroke}
          style={{ cursor: isNavigable("318") ? "pointer" : "not-allowed" }}
          onClick={() => handleRoomClick("318")}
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
        />
      </g>

      {/* Elevator */}
      <rect
        x={320}
        y={240}
        width={60}
        height={40}
        fill={roomFill("elevator")}
        stroke={stroke}
        style={{ cursor: isNavigable("elevator") ? "pointer" : "not-allowed" }}
        onClick={() => handleRoomClick("elevator")}
      />
      <rect
        x={380}
        y={240}
        width={60}
        height={40}
        fill={roomFill("elevator-beside")}
        stroke={stroke}
        style={{
          cursor: isNavigable("elevator-beside") ? "pointer" : "not-allowed",
        }}
        onClick={() => handleRoomClick("elevator-beside")}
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

      {/* Kiosk */}
      <circle cx={290} cy={175} r={8} fill="var(--kiosk-accent)" />

      <g transform="translate(185, 80)">
        {pathNodes.length > 0 && (
          <path
            d={pathNodes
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
          />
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
