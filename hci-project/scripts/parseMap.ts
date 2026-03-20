import fs from "fs";
import { parseStringPromise } from "xml2js";

const xml = fs.readFileSync("src/assets/ITC_Floor0_pathfinding.drawio.xml", "utf-8");

async function run() {
  const data = await parseStringPromise(xml);

  const cells = data.mxfile.diagram[0].mxGraphModel[0].root[0].mxCell;

  const nodes: any = {};
  const edges: any[] = [];

  for (const cell of cells) {
    const attrs = cell.$;

    // Node (vertex)
    if (attrs.vertex === "1") {
      const id = attrs.id;
      const label = attrs.value || id;

      const geo = cell.mxGeometry?.[0]?.$;

      nodes[id] = {
        id: label,
        x: parseFloat(geo?.x || 0),
        y: parseFloat(geo?.y || 0),
        neighbors: [],
      };
    }

    // Edge (connection)
    if (attrs.edge === "1") {
      edges.push({
        source: attrs.source,
        target: attrs.target,
      });
    }
  }

  // Build neighbors
  for (const edge of edges) {
    if (nodes[edge.source] && nodes[edge.target]) {
      nodes[edge.source].neighbors.push(nodes[edge.target].id);
      nodes[edge.target].neighbors.push(nodes[edge.source].id);
    }
  }

  console.log("export const nodes =", JSON.stringify(nodes, null, 2));
}

run();