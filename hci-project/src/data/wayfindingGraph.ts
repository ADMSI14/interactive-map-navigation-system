// src/data/wayfindingGraph.ts
export interface Node {
  id: string;
  x: number;
  y: number;
  neighbors: string[];
}

/*
// Example nodes based on your floorplan coordinates
export const nodes: Record<string, Node> = {
  kiosk: { id: "kiosk", x: 180, y: 100, neighbors: ["hall-top"] },

  // Top hallway
  "hall-top": { id: "hall-top", x: 320, y: 100, neighbors: ["kiosk", "hall-mid"] },

  // Middle hallway
  "hall-mid": { id: "hall-mid", x: 320, y: 300, neighbors: ["hall-top", "314", "315"] },

  // Room entrances
  "314": { id: "314", x: 320, y: 320, neighbors: ["hall-mid"] },
  "315": { id: "315", x: 400, y: 400, neighbors: ["hall-mid"] },
  "316": { id: "316", x: 480, y: 500, neighbors: ["315"] },
  "317": { id: "317", x: 320, y: 540, neighbors: ["316"] },
  "318": { id: "318", x: 240, y: 280, neighbors: ["hall-mid"] },
  "319": { id: "319", x: 160, y: 520, neighbors: ["318"] },
  "320": { id: "320", x: 160, y: 460, neighbors: ["319"] },
  "321": { id: "321", x: 160, y: 400, neighbors: ["320"] },
  "323": { id: "323", x: 260, y: 280, neighbors: ["318"] },
};
*/

/*
export const nodes = {
  kiosk: { id: "kiosk", x: 290, y: 180, neighbors: ["hall-top"] },
  // kiosk x290 y180

  // Top hallway
  "hall-top": { id: "hall-top", x: 290, y: 210, neighbors: ["kiosk", "hall-mid"] },
  "hall-mid": { id: "hall-mid", x: 290, y: 300, neighbors: ["hall-top", "hall-bottom", "hall-left-top", "n314", "n315"] },
  "hall-bottom": { id: "hall-bottom", x: 320, y: 520, neighbors: ["hall-mid", "n317"] },

  // Right rooms
  "n314": { id: "n314", x: 320, y: 300, neighbors: ["hall-mid"] },
  "n315": { id: "n315", x: 320, y: 480, neighbors: ["hall-left-mid"] },
  "n316": { id: "n316", x: 480, y: 500, neighbors: ["hall-left-mid"] },
  "n317": { id: "n317", x: 320, y: 580, neighbors: ["hall-left-bottom"] },

  // Left hallway
  "hall-left-top": { id: "hall-left-top", x: 290, y: 340, neighbors: ["hall-mid", "hall-left-mid", "n323", "n322"] },
  "hall-left-mid": { id: "hall-left-mid", x: 290, y: 460, neighbors: ["hall-left-top", "hall-left-bottom", "n321", "n320"] },
  "hall-left-bottom": { id: "hall-left-bottom", x: 290, y: 580, neighbors: ["hall-left-mid", "n319", "n318"] },

  // Left rooms
  "n323": { id: "n323", x: 240, y: 330, neighbors: ["hall-left-top"] },
  "n322": { id: "n322", x: 240, y: 350, neighbors: ["hall-left-top"] },
  "n321": { id: "n321", x: 240, y: 450, neighbors: ["hall-left-mid"] },
  "n320": { id: "n320", x: 240, y: 470, neighbors: ["hall-left-mid"] },
  "n319": { id: "n319", x: 240, y: 570, neighbors: ["hall-left-bottom"] },
  "n318": { id: "n318", x: 240, y: 590, neighbors: ["hall-left-bottom"] },

  stairs: { id: "stairs", x: 290, y: 640, neighbors: ["hall-left-bottom"] }
};
*/

// const SCALE_X = 1121 / 600; // replace 600 with your draw.io width
// const SCALE_Y = 721 / 400;  // replace 400 with your draw.io height

export const nodes: Record<string, Node> = {
  "2": {
    "id": "2",
    "x": 180,
    "y": 115,
    "neighbors": []
  },

  // Left Hall ----------------------------------------
  "hall-left-a": {
    "id": "hall-left-a",
    "x": 15,
    "y": 70,
    "neighbors": [
      "hall-left-b",
      "exit-lot-b"
    ]
  },
  "hall-left-b": {
    "id": "hall-left-b",
    "x": 65,
    "y": 70,
    "neighbors": [
      "hall-left-c",
      "hall-left-a",
      "hall-mid-a"
    ]
  },
  "hall-left-c": { // NOT USING, JUST DOING DIAGONALS
    "id": "hall-left-c",
    "x": 105,
    "y": 70,
    "neighbors": [
      "hall-left-b",
      "kiosk",
      "hall-mid-a"
    ]
  },
  "exit-lot-a": {
    "id": "exit-lot-a",
    "x": 15,
    "y": 0,
    "neighbors": [
      "exit-lot-b"
    ]
  },
  "exit-lot-b": {
    "id": "exit-lot-b",
    "x": 15,
    "y": 40,
    "neighbors": [
      "hall-left-a",
      "exit-lot-a"
    ]
  },

  // In Front of Kiosk/Elevator ------------------------------
  "hall-mid-a": {
    "id": "hall-mid-a",
    "x": 105,
    "y": 130,
    "neighbors": [
      "hall-main-a",
      "hall-mid-b",
      "womens-wash",
      "kiosk",
      "hall-left-b" // "hall-left-c" (corner node)
    ]
  },
  "hall-mid-b": {
    "id": "hall-mid-b",
    "x": 165,
    "y": 130,
    "neighbors": [
      "hall-mid-a",
      "hall-mid-c",
      "elevator"
    ]
  },
  "hall-mid-c": {
    "id": "hall-mid-c",
    "x": 225,
    "y": 130,
    "neighbors": [
      "hall-mid-b",
      "hall-right-b", // "hall-right-a", (corner node)
      "mens-wash"
    ]
  },
  "elevator": {
    "id": "elevator",
    "x": 165,
    "y": 160,
    "neighbors": [
      "hall-mid-b"
    ]
  },

  // Washrooms -------------------------------------------
  "womens-wash": {
    "id": "womens-wash",
    "x": 75,
    "y": 130,
    "neighbors": [
      "hall-mid-a"
    ]
  },
  "mens-wash": {
    "id": "mens-wash",
    "x": 255,
    "y": 130,
    "neighbors": [
      "hall-mid-c"
    ]
  },

  // Right Hall -------------------------------------------
  "hall-right-a": { // NOT USING, JUST DOING DIAGONALS
    "id": "hall-right-a",
    "x": 225,
    "y": 70,
    "neighbors": [
      "hall-mid-c",
      "hall-right-b"
    ]
  },
  "hall-right-b": {
    "id": "hall-right-b",
    "x": 265,
    "y": 70,
    "neighbors": [
      "hall-mid-c", //"hall-right-a", (corner node)
      "hall-right-c"
    ]
  },
  "hall-right-c": {
    "id": "hall-right-c",
    "x": 345,
    "y": 70,
    "neighbors": [
      "hall-right-d",
      "hall-right-b",
      "306"
    ]
  },
  "hall-right-d": {
    "id": "hall-right-d",
    "x": 425,
    "y": 70,
    "neighbors": [
      "hall-right-e",
      "hall-right-c",
      "304"
    ]
  },
  "hall-right-e": {
    "id": "hall-right-e",
    "x": 505,
    "y": 70,
    "neighbors": [
      "hall-right-d",
      "hall-seats-1f",
      "hall-right-f"
    ]
  },
  "hall-right-f": {
    "id": "hall-right-f",
    "x": 585,
    "y": 70,
    "neighbors": [
      "hall-right-e"
    ]
  },
  "hall-seats-1f": {
    "id": "hall-seats-1f",
    "x": 505,
    "y": 40,
    "neighbors": [
      "hall-right-e"
    ]
  },

  // Main Hall -----------------------------------------------
  "hall-main-a": {
    "id": "hall-main-a",
    "x": 105,
    "y": 220,
    "neighbors": [
      "hall-mid-a",
      "314",
      "hall-main-b"
    ]
  },
  "hall-main-b": {
    "id": "hall-main-b",
    "x": 105,
    "y": 250,
    "neighbors": [
      "hall-main-a",
      "hall-main-c",
      "323"
    ]
  },
  "hall-main-c": {
    "id": "hall-main-c",
    "x": 105,
    "y": 270,
    "neighbors": [
      "hall-main-b",
      "322",
      "hall-main-d"
    ]
  },
  "hall-main-d": {
    "id": "hall-main-d",
    "x": 105,
    "y": 370,
    "neighbors": [
      "hall-main-c",
      "321",
      "hall-main-e"
    ]
  },
  "hall-main-e": {
    "id": "hall-main-e",
    "x": 105,
    "y": 390,
    "neighbors": [
      "320",
      "hall-main-d",
      "315",
      "hall-main-f"
    ]
  },
  "hall-main-f": {
    "id": "hall-main-f",
    "x": 105,
    "y": 490,
    "neighbors": [
      "hall-main-e",
      "317",
      "319",
      "hall-main-g"
    ]
  },
  "hall-main-g": {
    "id": "hall-main-g",
    "x": 105,
    "y": 510,
    "neighbors": [
      "318",
      "hall-main-f",
      "stairs-entry"
    ]
  },

  // Offices (Left) ----------------------------------
  "323": {
    "id": "323",
    "x": 55,
    "y": 250,
    "neighbors": [
      "hall-main-b"
    ]
  },
  "322": {
    "id": "322",
    "x": 55,
    "y": 270,
    "neighbors": [
      "hall-main-c"
    ]
  },
  "321": {
    "id": "321",
    "x": 55,
    "y": 370,
    "neighbors": [
      "hall-main-d"
    ]
  },
  "320": {
    "id": "320",
    "x": 55,
    "y": 390,
    "neighbors": [
      "hall-main-e"
    ]
  },
  "319": {
    "id": "319",
    "x": 55,
    "y": 490,
    "neighbors": [
      "hall-main-f"
    ]
  },
  "318": {
    "id": "318",
    "x": 55,
    "y": 510,
    "neighbors": [
      "hall-main-g"
    ]
  },
  "stairs-entry": {
    "id": "stairs-entry",
    "x": 105,
    "y": 560,
    "neighbors": [
      "hall-main-g",
      "stairs-up-b"
    ]
  },

  // Stairs ----------------------------------------------
  "stairs-up-a": {
    "id": "stairs-up-a",
    "x": 0,
    "y": 620,
    "neighbors": [
      "stairs-up-b"
    ]
  },
  "stairs-up-b": {
    "id": "stairs-up-b",
    "x": 105,
    "y": 620,
    "neighbors": [
      "stairs-entry",
      "exit-path",
      "stairs-up-a"
    ]
  },
  "exit-path": {
    "id": "exit-path",
    "x": 105,
    "y": 640,
    "neighbors": [
      "stairs-up-b"
    ]
  },

  // Classrooms (Right) ----------------------------
  "304": {
    "id": "304",
    "x": 405,
    "y": 40,
    "neighbors": [
      "hall-right-d"
    ]
  },
  "306": {
    "id": "306",
    "x": 345,
    "y": 40,
    "neighbors": [
      "hall-right-c"
    ]
  },
  "314": {
    "id": "314",
    "x": 135,
    "y": 220,
    "neighbors": [
      "hall-main-a"
    ]
  },
  "315": {
    "id": "315",
    "x": 135,
    "y": 390,
    "neighbors": [
      "hall-main-e"
    ]
  },
  "317": {
    "id": "317",
    "x": 135,
    "y": 490,
    "neighbors": [
      "hall-main-f"
    ]
  },

  // Kiosk (last so on top) -------------------------------
  "kiosk": {
    "id": "kiosk",
    "x": 105,
    "y": 95,
    "neighbors": [
      "hall-mid-a",
      "hall-left-b" // "hall-left-c" (corner node)
    ]
  },
}

function distance(a: Node, b: Node) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export function findPath(startId: string, endId: string): Node[] {
  const openSet = new Set([startId]);
  const cameFrom: Record<string, string | null> = {};
  const gScore: Record<string, number> = {};
  const fScore: Record<string, number> = {};

  Object.keys(nodes).forEach((id) => {
    gScore[id] = Infinity;
    fScore[id] = Infinity;
    cameFrom[id] = null;
  });

  gScore[startId] = 0;
  fScore[startId] = distance(nodes[startId], nodes[endId]);

  while (openSet.size > 0) {
    const current = [...openSet].reduce((a, b) =>
      fScore[a] < fScore[b] ? a : b
    );

    if (current === endId) {
      const path: Node[] = [];
      let curr: string | null = current;
      while (curr) {
        path.unshift(nodes[curr]);
        curr = cameFrom[curr];
      }
      return path;
    }

    openSet.delete(current);

    for (const neighborId of nodes[current].neighbors) {
      const tentativeG = gScore[current] + distance(nodes[current], nodes[neighborId]);
      if (tentativeG < gScore[neighborId]) {
        cameFrom[neighborId] = current;
        gScore[neighborId] = tentativeG;
        fScore[neighborId] = tentativeG + distance(nodes[neighborId], nodes[endId]);
        openSet.add(neighborId);
      }
    }
  }

  return [];
}