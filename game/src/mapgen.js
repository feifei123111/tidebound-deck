// The climb: nine rows of rooms under the dome, then the Astronomer.
// Paths branch and rejoin, so every run asks which risks to walk through.
export const ROOM_ICONS = {
  battle: "⚔️", elite: "💀", rest: "🔥", shop: "🪙", event: "❓", boss: "🔭",
};
export const ROOM_NAMES = {
  battle: "Battle", elite: "Elite", rest: "Rest", shop: "Shop", event: "Mystery", boss: "The Sunken Astronomer",
};

const ROWS = 9;

function roomType(rng, row, col) {
  if (row === 0) return "battle";
  if (row === ROWS - 1) return ["rest", "event", "rest", "shop"][col % 4];
  if (row === 4) return rng.weighted([["shop", 3], ["event", 2], ["battle", 2]]);
  return rng.weighted([
    ["battle", 46], ["event", 18], ["elite", row >= 2 ? 14 : 0],
    ["rest", 10], ["shop", 8],
  ]);
}

export function generateMap(rng) {
  const rows = [];
  for (let r = 0; r < ROWS; r++) {
    const count = r === 0 ? 3 : rng.int(3, 4);
    const row = [];
    for (let i = 0; i < count; i++) {
      row.push({
        id: `r${r}n${i}`, row: r, col: i,
        x: count === 1 ? 0.5 : 0.14 + (0.72 * i) / (count - 1) + rng.int(-3, 3) / 100,
        y: 0.93 - (r / ROWS) * 0.82,
        type: roomType(rng, r, i), next: [], done: false,
      });
    }
    rows.push(row);
  }
  const boss = { id: "boss", row: ROWS, col: 0, x: 0.5, y: 0.045, type: "boss", next: [], done: false };
  for (let r = 0; r < ROWS; r++) {
    const targets = r === ROWS - 1 ? [boss] : rows[r + 1];
    for (const node of rows[r]) {
      const sorted = targets.slice().sort((a, b) =>
        Math.abs(a.x - node.x) - Math.abs(b.x - node.x));
      node.next.push(sorted[0].id);
      if (sorted[1] && rng.chance(0.55)) node.next.push(sorted[1].id);
    }
    // every room above must be reachable from somewhere below
    for (const target of targets) {
      if (!rows[r].some((n) => n.next.includes(target.id))) {
        const nearest = rows[r].slice().sort((a, b) =>
          Math.abs(a.x - target.x) - Math.abs(b.x - target.x))[0];
        nearest.next.push(target.id);
      }
    }
  }
  const nodes = {};
  for (const row of rows) for (const node of row) nodes[node.id] = node;
  nodes[boss.id] = boss;
  return { rows, boss, nodes };
}

export function openNodes(map, currentId) {
  if (!currentId) return map.rows[0].map((n) => n.id);
  const current = map.nodes[currentId];
  return current ? current.next.slice() : [];
}
