// Run state: the keeper, their deck, relics and the climb so far.
import { makeRng } from "./rng.js";
import { STARTER_DECK, makeCard, rollRewardCards } from "./cards.js";
import { generateMap } from "./mapgen.js";
import { RELICS, POTIONS } from "./relics.js";

export function newRun(seed) {
  const rng = makeRng(seed);
  return {
    seed, rng,
    hp: 72, maxHp: 72, gold: 99,
    deck: STARTER_DECK.map((id) => makeCard(id)),
    relics: [], potions: ["tide_elixir"],
    map: generateMap(rng), currentNodeId: null, floor: 0,
    screen: "title", combat: null, pending: null,
    stats: { kills: 0, cardsPlayed: 0, turns: 0, goldEarned: 0 },
    message: "",
  };
}

export function hasRelic(run, id) { return run.relics.includes(id); }

export function unownedRelics(run) {
  return Object.keys(RELICS).filter((id) => !run.relics.includes(id));
}

export function gainRelic(run, id) {
  if (!id || run.relics.includes(id)) return null;
  run.relics.push(id);
  if (id === "whalebone_amulet") { run.maxHp += 12; heal(run, 12); }
  return RELICS[id];
}

export function gainRandomRelic(run) {
  const pool = unownedRelics(run);
  if (!pool.length) { run.gold += 40; return null; }
  return gainRelic(run, run.rng.pick(pool));
}

export function heal(run, amount) {
  run.hp = Math.min(run.maxHp, run.hp + amount);
}

export function gainPotion(run, id) {
  if (run.potions.length >= 3) return false;
  run.potions.push(id || run.rng.pick(Object.keys(POTIONS)));
  return true;
}

export function upgradeRandomCards(run, count) {
  const candidates = run.deck.filter((c) => !c.upgraded);
  const upgraded = [];
  for (let i = 0; i < count && candidates.length; i++) {
    const card = candidates.splice(run.rng.int(0, candidates.length - 1), 1)[0];
    card.upgraded = true;
    upgraded.push(card);
  }
  return upgraded;
}

export function removeRandomStarter(run) {
  const idxs = run.deck.map((c, i) => i).filter((i) =>
    ["chart_strike", "brace"].includes(run.deck[i].id));
  if (!idxs.length) return null;
  return run.deck.splice(run.rng.pick(idxs), 1)[0];
}

// Apply an event choice's fx bag; returns a human sentence of what happened.
export function applyEventFx(run, fx) {
  const notes = [];
  if (fx.gold) {
    run.gold = Math.max(0, run.gold + fx.gold);
    notes.push(fx.gold > 0 ? `Gained ${fx.gold} gold.` : `Paid ${-fx.gold} gold.`);
  }
  if (fx.maxHp) { run.maxHp += fx.maxHp; notes.push(`Max HP +${fx.maxHp}.`); }
  if (fx.hp) {
    if (fx.hp > 0) { heal(run, fx.hp); notes.push(`Healed ${fx.hp} HP.`); }
    else { run.hp = Math.max(1, run.hp + fx.hp); notes.push(`Lost ${-fx.hp} HP.`); }
  }
  if (fx.relic) {
    const relic = gainRandomRelic(run);
    notes.push(relic ? `Gained relic: ${relic.name}.` : "Gained 40 gold instead.");
  }
  if (fx.rareCard || fx.uncommonCard) {
    const pool = fx.rareCard
      ? ["maelstrom", "starfall_harpoon", "eclipse_blade", "full_moon_tide",
         "aegis_of_pearls", "captains_order", "crown_of_coral", "the_long_dark"]
      : ["undertow", "reef_rend", "storm_lash", "keelbreaker",
         "flurry_of_gulls", "barnacle_wall", "iron_tide", "full_sail_ballast"];
    run.deck.push(makeCard(run.rng.pick(pool)));
    notes.push("A new card joins your deck.");
  }
  if (fx.card) { run.deck.push(makeCard(fx.card)); notes.push("A card joins your deck."); }
  if (fx.upgradeRandom) {
    const up = upgradeRandomCards(run, fx.upgradeRandom);
    notes.push(up.length ? `Upgraded ${up.length} card${up.length > 1 ? "s" : ""}.` : "Nothing left to upgrade.");
  }
  if (fx.removeStarter) {
    const gone = removeRandomStarter(run);
    notes.push(gone ? "A starter card is gone for good." : "Nothing to remove.");
  }
  return notes.join(" ") || "The tide moves on.";
}

export function fightRewards(run, kind) {
  const rng = run.rng;
  let gold = kind === "boss" ? 120 : kind === "elite" ? rng.int(38, 52) : rng.int(14, 24);
  if (hasRelic(run, "tide_ledger")) gold = Math.round(gold * 1.25);
  run.gold += gold;
  run.stats.goldEarned += gold;
  const choices = hasRelic(run, "cartographer_pen") ? 4 : 3;
  return {
    gold,
    cards: rollRewardCards(rng, choices, kind === "elite" ? 14 : kind === "boss" ? 30 : 0),
    relic: kind === "elite" || kind === "boss" ? gainRandomRelic(run) : null,
    potion: rng.chance(0.4) && run.potions.length < 3
      ? (gainPotion(run), run.potions[run.potions.length - 1]) : null,
  };
}
