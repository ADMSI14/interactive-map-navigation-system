import { findPath } from "../data/wayfindingGraph";
import React from "react";

interface FloorMapProps {
  destinationRoom?: string | null;
  onClick?: (roomId: string) => void;
}

const FloorMap: React.FC<FloorMapProps> = ({ destinationRoom, onClick }) => {
  // Helper to determine fill color
  const roomFill = (id: string) =>
    destinationRoom === id ? "var(--kiosk-accent)" : "#ffffff";

  // Common stroke for all rooms
  const stroke = "#000000";

  // Calculate navigation path
  const roomToNode: Record<string, string> = {
    "314": "n314",
    "315": "n315",
    "316": "n316",
    "317": "n317",
    "323": "n323",
    "322": "n322",
    "321": "n321",
    "320": "n320",
    "319": "n319",
    "318": "n318",
  };

  const targetNode = destinationRoom ? roomToNode[destinationRoom] : null;

  const pathNodes = targetNode ? findPath("kiosk", targetNode) : [];

  const pathD = pathNodes
    .map((node, i) =>
      i === 0 ? `M ${node.x} ${node.y}` : `L ${node.x} ${node.y}`,
    )
    .join(" ");

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1181"
      height="721"
      viewBox="0 0 1181 721"
    >
      {/* Walls / lines */}
      <path
        d="M 180 180 L 200 180"
        fill="none"
        stroke="#000000"
        strokeWidth={1}
      />
      <path
        d="M 500 180 L 800 180"
        fill="none"
        stroke="#000000"
        strokeWidth={1}
      />

      <g>
        {/* Left column offices (& stairs) */}
        <path
          d="M 260 280 L 260 299.8 L 240 320.2 L 240 340 L 160 340 L 160 280 Z"
          fill={roomFill("323")}
          stroke={stroke}
          onClick={() => onClick?.("323")}
        />
        <path
          d="M 240 340 L 240 359.8 L 260 376 L 260 400 L 160 400 L 160 340 Z"
          fill={roomFill("322")}
          stroke={stroke}
          onClick={() => onClick?.("322")}
        />
        <rect
          x={160}
          y={400}
          width={80}
          height={60}
          fill={roomFill("321")}
          stroke={stroke}
          onClick={() => onClick?.("321")}
        />
        <rect
          x={160}
          y={460}
          width={80}
          height={60}
          fill={roomFill("320")}
          stroke={stroke}
          onClick={() => onClick?.("320")}
        />
        <rect
          x={160}
          y={520}
          width={80}
          height={60}
          fill={roomFill("319")}
          stroke={stroke}
          onClick={() => onClick?.("319")}
        />
        <path
          d="M 240 580 L 240 599.8 L 260 616 L 260 640 L 160 640 L 160 580 Z"
          fill={roomFill("318")}
          stroke={stroke}
          onClick={() => onClick?.("318")}
        />
        <rect
          x={160}
          y={640}
          width={160}
          height={80}
          fill={roomFill("stairs")}
          stroke={stroke}
          onClick={() => onClick?.("stairs")}
        />

        {/* Elevator */}
        <rect
          x={320}
          y={240}
          width={60}
          height={40}
          fill={roomFill("elevator")}
          stroke={stroke}
          onClick={() => onClick?.("elevator")}
        />
        <rect
          x={380}
          y={240}
          width={60}
          height={40}
          fill={roomFill("elevator-beside")}
          stroke={stroke}
          onClick={() => onClick?.("elevator-beside")}
        />

        {/* Washrooms */}
        <path
          d="M 460 180 L 500 180 L 500 280 L 440 280 L 440 200 Z"
          fill={roomFill("mens-wash")}
          stroke={stroke}
          onClick={() => onClick?.("mens-wash")}
        />
        <path
          d="M 200 180 L 200 280 L 260 280 L 260 200 L 240 180 Z"
          fill={roomFill("womens-wash")}
          stroke={stroke}
          onClick={() => onClick?.("womens-wash")}
        />

        {/* Right column rooms */}
        <path
          d="M 320 280 L 520 280 L 520 380 L 360 380 L 360 320 L 320 320 Z"
          fill={roomFill("314")}
          stroke={stroke}
          onClick={() => onClick?.("314")}
        />
        <rect
          x={320}
          y={320}
          width={40}
          height={60}
          fill={roomFill("314-side")}
          stroke={stroke}
          onClick={() => onClick?.("314-side")}
        />
        <rect
          x={320}
          y={380}
          width={200}
          height={120}
          fill={roomFill("315")}
          stroke={stroke}
          onClick={() => onClick?.("315")}
        />
        <rect
          x={320}
          y={500}
          width={160}
          height={40}
          fill={roomFill("316")}
          stroke={stroke}
          onClick={() => onClick?.("316")}
        />
        <rect
          x={480}
          y={500}
          width={40}
          height={40}
          fill={roomFill("316-back")}
          stroke={stroke}
          onClick={() => onClick?.("316-back")}
        />
        <rect
          x={320}
          y={540}
          width={200}
          height={180}
          fill={roomFill("317")}
          stroke={stroke}
          onClick={() => onClick?.("317")}
        />

        {/* Service desk */}
        <rect
          x={220}
          y={0}
          width={100}
          height={80}
          fill={roomFill("top-left")}
          stroke={stroke}
          onClick={() => onClick?.("top-left")}
        />
        <rect
          x={320}
          y={0}
          width={60}
          height={80}
          fill={roomFill("top-middle")}
          stroke={stroke}
          onClick={() => onClick?.("top-middle")}
        />
        <rect
          x={380}
          y={0}
          width={100}
          height={80}
          fill={roomFill("304")}
          stroke={stroke}
          onClick={() => onClick?.("304")}
        />
        <path
          d="M 220 80 L 480 80 L 480 120 L 420.2 120 L 420.2 160 L 381.2 180 L 318.8 180 L 279.8 160 L 279.8 120 L 220 120 Z"
          fill={roomFill("service-desk")}
          stroke={stroke}
          onClick={() => onClick?.("service-desk")}
        />

        {/* Top Hallway */}
        <rect
          x={480}
          y={80}
          width={100}
          height={40}
          fill={roomFill("hallway-left")}
          stroke={stroke}
          onClick={() => onClick?.("hallway-left")}
        />
        <rect
          x={580}
          y={80}
          width={220}
          height={40}
          fill={roomFill("hallway-right")}
          stroke={stroke}
          onClick={() => onClick?.("hallway-right")}
        />

        {/* Top Exit */}
        <rect
          x={160}
          y={80}
          width={60}
          height={40}
          fill={roomFill("top-entrance")}
          stroke={stroke}
          onClick={() => onClick?.("top-entrance")}
        />
        <path
          d="M 160 120 L 180 120 L 180 180 L 0 180 L 0 80 L 160 80 Z"
          fill={roomFill("top-exit")}
          stroke={stroke}
          onClick={() => onClick?.("top-exit")}
        />
      </g>
      <circle cx={180} cy={100} r={8} fill="var(--kiosk-accent)" />
      {/* Navigation Path */}
      {pathNodes.length > 0 && (
        <path
          d={pathD}
          fill="none"
          stroke="var(--kiosk-accent)"
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="8 6"
          className="nav-path"
        />
      )}
      {pathNodes.map((node, i) => (
        <circle
          key={i}
          cx={node.x}
          cy={node.y}
          r={4}
          fill="var(--kiosk-accent)"
        />
      ))}
    </svg>
  );
};

export default FloorMap;
