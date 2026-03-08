// src/data/wayfindingGraph.ts
export interface Node {
  id: string;
  x: number;
  y: number;
  neighbors: string[];
}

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