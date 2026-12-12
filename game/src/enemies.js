// Creatures of the drowned observatory and how they telegraph their turns.
// A move is one intent: attack (dmg x hits), guard (block), rouse (strength),
// hex (status on the keeper), or mend (heal). Patterns cycle with jitter.
export const ENEMIES = {
  tide_crab: { name: "Tide Crab", sprite: "crab", hp: [24, 30], moves: [
    { kind: "attack", dmg: 7 }, { kind: "guard", block: 8 }, { kind: "attack", dmg: 5, hits: 2 } ] },
  moon_jelly: { name: "Moon Jelly", sprite: "jelly", hp: [20, 26], moves: [
    { kind: "hex", weak: 1 }, { kind: "attack", dmg: 6 }, { kind: "attack", dmg: 9 } ] },
  lantern_eel: { name: "Lantern Eel", sprite: "eel", hp: [26, 32], moves: [
    { kind: "attack", dmg: 4, hits: 2 }, { kind: "attack", dmg: 10 }, { kind: "rouse", strength: 2 } ] },
  drowned_diver: { name: "Drowned Diver", sprite: "diver", hp: [34, 42], moves: [
    { kind: "attack", dmg: 9 }, { kind: "guard", block: 10 }, { kind: "attack", dmg: 12 } ] },
  gloom_angler: { name: "Gloom Angler", sprite: "angler", hp: [38, 46], moves: [
    { kind: "hex", soak: 2 }, { kind: "attack", dmg: 11 }, { kind: "attack", dmg: 6, hits: 2 } ] },
  barnacle_knight: { name: "Barnacle Knight", sprite: "barnacle", hp: [44, 52], moves: [
    { kind: "guard", block: 12 }, { kind: "attack", dmg: 10 }, { kind: "attack", dmg: 14 } ] },
  // ---- elites ----
  mirror_warden: { name: "Mirror Warden", sprite: "warden", hp: [78, 86], elite: true, moves: [
    { kind: "attack", dmg: 12 }, { kind: "hex", weak: 2 }, { kind: "attack", dmg: 7, hits: 2 },
    { kind: "guard", block: 16 }, { kind: "rouse", strength: 2 } ] },
  young_kraken: { name: "Young Kraken", sprite: "kraken", hp: [88, 98], elite: true, moves: [
    { kind: "attack", dmg: 6, hits: 3 }, { kind: "attack", dmg: 16 }, { kind: "mend", heal: 10 },
    { kind: "hex", soak: 2 }, { kind: "attack", dmg: 8, hits: 2 } ] },
  // ---- boss ----
  sunken_astronomer: { name: "The Sunken Astronomer", sprite: "astronomer", hp: [140, 140], boss: true, moves: [
    { kind: "hex", weak: 2 }, { kind: "attack", dmg: 14 }, { kind: "attack", dmg: 8, hits: 2 },
    { kind: "guard", block: 20 }, { kind: "rouse", strength: 2 }, { kind: "attack", dmg: 20 } ] },
};

const EARLY = [["tide_crab"], ["moon_jelly", "moon_jelly"], ["lantern_eel"], ["tide_crab", "moon_jelly"]];
const MID = [["drowned_diver"], ["gloom_angler"], ["tide_crab", "lantern_eel"], ["moon_jelly", "drowned_diver"]];
const LATE = [["barnacle_knight"], ["gloom_angler", "moon_jelly"], ["drowned_diver", "lantern_eel"], ["barnacle_knight", "tide_crab"]];

export function encounterFor(rng, row, kind) {
  if (kind === "boss") return ["sunken_astronomer"];
  if (kind === "elite") return [rng.pick(["mirror_warden", "young_kraken"])];
  const table = row <= 2 ? EARLY : row <= 5 ? MID : LATE;
  return rng.pick(table).slice();
}

export function spawnEnemy(rng, id, row) {
  const def = ENEMIES[id];
  const scale = def.boss ? 0 : Math.max(0, row - 3) * 2;
  const hp = rng.int(def.hp[0], def.hp[1]) + scale;
  return {
    id, name: def.name, sprite: def.sprite, elite: !!def.elite, boss: !!def.boss,
    hp, maxHp: hp, block: 0, strength: 0, soak: 0, weak: 0, brine: 0,
    moves: def.moves, moveIdx: rng.int(0, def.moves.length - 1), intent: null,
  };
}

export function intentLabel(move, strength) {
  if (!move) return "";
  switch (move.kind) {
    case "attack": {
      const per = move.dmg + strength;
      return move.hits > 1 ? `⚔️ ${per}×${move.hits}` : `⚔️ ${per}`;
    }
    case "guard": return `🛡️ ${move.block}`;
    case "rouse": return `⬆️ Strength +${move.strength}`;
    case "mend": return `💚 Heal ${move.heal}`;
    case "hex": return move.weak ? `🌀 Weak ${move.weak}` : `💦 Soak ${move.soak}`;
    default: return "?";
  }
}

export function intentIsAttack(move) { return move && move.kind === "attack"; }
