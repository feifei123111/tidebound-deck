// The card library. fx numbers are the single source of truth: card text is
// templated from them, so an upgrade can never disagree with its own rules.
// Keywords: Soak = takes 50% more attack damage. Brine = poison that ticks
// down. Weak = deals 25% less. Exhaust = gone for the fight. Retain = kept.
export const CARDS = {
  // ---- starter ----
  chart_strike: { name: "Chart Strike", kind: "attack", rarity: "starter", cost: 1, art: "🗡️", target: "enemy",
    fx: { dmg: 6 }, up: { dmg: 9 }, text: "Deal {dmg} damage." },
  brace: { name: "Brace the Mast", kind: "skill", rarity: "starter", cost: 1, art: "🛡️", target: "self",
    fx: { block: 5 }, up: { block: 8 }, text: "Gain {block} Block." },
  tide_surge: { name: "Tide Surge", kind: "attack", rarity: "starter", cost: 2, art: "🌊", target: "enemy",
    fx: { dmg: 9, soak: 1 }, up: { dmg: 12, soak: 2 }, text: "Deal {dmg} damage. Apply {soak} Soak." },
  // ---- common attacks ----
  gaff_hook: { name: "Gaff Hook", kind: "attack", rarity: "common", cost: 1, art: "🪝", target: "enemy",
    fx: { dmg: 7, weak: 1 }, up: { dmg: 10, weak: 2 }, text: "Deal {dmg} damage. Apply {weak} Weak." },
  twin_squall: { name: "Twin Squall", kind: "attack", rarity: "common", cost: 1, art: "🌪️", target: "enemy",
    fx: { dmg: 4, hits: 2 }, up: { dmg: 5 }, text: "Deal {dmg} damage twice." },
  harpoon: { name: "Harpoon Line", kind: "attack", rarity: "common", cost: 1, art: "🎯", target: "enemy",
    fx: { dmg: 8 }, up: { dmg: 11 }, text: "Deal {dmg} damage." },
  brine_dart: { name: "Brine Dart", kind: "attack", rarity: "common", cost: 0, art: "🧪", target: "enemy",
    fx: { dmg: 3, brine: 3 }, up: { dmg: 4, brine: 5 }, text: "Deal {dmg} damage. Apply {brine} Brine." },
  breakwater: { name: "Breakwater Slam", kind: "attack", rarity: "common", cost: 2, art: "🧱", target: "enemy",
    fx: { dmg: 13 }, up: { dmg: 17 }, text: "Deal {dmg} damage." },
  lantern_flare: { name: "Lantern Flare", kind: "attack", rarity: "common", cost: 1, art: "🏮", target: "all",
    fx: { dmg: 5 }, up: { dmg: 7 }, text: "Deal {dmg} damage to ALL enemies." },
  // ---- common skills ----
  read_the_stars: { name: "Read the Stars", kind: "skill", rarity: "common", cost: 1, art: "🔭", target: "self",
    fx: { draw: 2 }, up: { draw: 3 }, text: "Draw {draw} cards." },
  rope_and_tar: { name: "Rope & Tar", kind: "skill", rarity: "common", cost: 1, art: "🪢", target: "self",
    fx: { block: 7 }, up: { block: 10 }, text: "Gain {block} Block." },
  soak_the_deck: { name: "Soak the Deck", kind: "skill", rarity: "common", cost: 1, art: "💦", target: "all",
    fx: { soak: 2 }, up: { soak: 3 }, text: "Apply {soak} Soak to ALL enemies." },
  steady_helm: { name: "Steady Helm", kind: "skill", rarity: "common", cost: 0, art: "🧭", target: "self",
    fx: { block: 4 }, up: { block: 6 }, text: "Gain {block} Block." },
  bilge_pump: { name: "Bilge Pump", kind: "skill", rarity: "common", cost: 1, art: "⚙️", target: "self",
    fx: { energy: 1, draw: 1 }, up: { energy: 2 }, text: "Gain {energy} Energy. Draw {draw} card." },
  salt_ward: { name: "Salt Ward", kind: "skill", rarity: "common", cost: 2, art: "🧂", target: "self",
    fx: { block: 12 }, up: { block: 16 }, text: "Gain {block} Block." },
  // ---- uncommon ----
  undertow: { name: "Undertow", kind: "attack", rarity: "uncommon", cost: 1, art: "🌀", target: "enemy",
    fx: { dmg: 6, draw: 1 }, up: { dmg: 9 }, text: "Deal {dmg} damage. Draw {draw} card." },
  reef_rend: { name: "Reef Rend", kind: "attack", rarity: "uncommon", cost: 2, art: "🪸", target: "enemy",
    fx: { dmg: 10, brine: 4 }, up: { dmg: 13, brine: 6 }, text: "Deal {dmg} damage. Apply {brine} Brine." },
  storm_lash: { name: "Storm Lash", kind: "attack", rarity: "uncommon", cost: 2, art: "⚡", target: "all",
    fx: { dmg: 8, weak: 1 }, up: { dmg: 11 }, text: "Deal {dmg} damage to ALL enemies. Apply {weak} Weak." },
  keelbreaker: { name: "Keelbreaker", kind: "attack", rarity: "uncommon", cost: 2, art: "⚓", target: "enemy",
    fx: { dmg: 14, soak: 2 }, up: { dmg: 18, soak: 3 }, text: "Deal {dmg} damage. Apply {soak} Soak." },
  flurry_of_gulls: { name: "Flurry of Gulls", kind: "attack", rarity: "uncommon", cost: 1, art: "🕊️", target: "enemy",
    fx: { dmg: 3, hits: 3 }, up: { dmg: 4 }, text: "Deal {dmg} damage 3 times." },
  barnacle_wall: { name: "Barnacle Wall", kind: "skill", rarity: "uncommon", cost: 2, art: "🐚", target: "self",
    fx: { block: 11, dex: 1 }, up: { block: 14 }, text: "Gain {block} Block and {dex} Dexterity." },
  chart_the_abyss: { name: "Chart the Abyss", kind: "skill", rarity: "uncommon", cost: 0, art: "🗺️", target: "self",
    fx: { draw: 2, exhaust: 1 }, up: { draw: 3 }, text: "Draw {draw} cards. Exhaust." },
  second_wind: { name: "Second Wind", kind: "skill", rarity: "uncommon", cost: 1, art: "🍃", target: "self",
    fx: { heal: 6, exhaust: 1 }, up: { heal: 9 }, text: "Heal {heal} HP. Exhaust." },
  iron_tide: { name: "Iron Tide", kind: "skill", rarity: "uncommon", cost: 1, art: "🌑", target: "self",
    fx: { block: 6, strength: 1 }, up: { block: 9 }, text: "Gain {block} Block and {strength} Strength." },
  drown_their_lanterns: { name: "Drown Their Lanterns", kind: "skill", rarity: "uncommon", cost: 1, art: "🕯️", target: "all",
    fx: { weak: 2, soak: 1 }, up: { weak: 3 }, text: "Apply {weak} Weak and {soak} Soak to ALL enemies." },
  full_sail_ballast: { name: "Full-Sail Ballast", kind: "skill", rarity: "uncommon", cost: 1, art: "⛵", target: "self",
    fx: { blockPerHand: 2 }, up: { blockPerHand: 3 },
    text: "Gain {blockPerHand} Block for each other card in your hand." },
  // ---- powers ----
  lighthouse_heart: { name: "Lighthouse Heart", kind: "power", rarity: "uncommon", cost: 2, art: "💡", target: "self",
    fx: { power: "blockPerTurn", amount: 4 }, up: { amount: 6 }, text: "At the start of your turn, gain {amount} Block." },
  riptide_mind: { name: "Riptide Mind", kind: "power", rarity: "uncommon", cost: 1, art: "🧠", target: "self",
    fx: { power: "drawPerTurn", amount: 1 }, up: { amount: 2 }, text: "Draw {amount} extra card each turn." },
  brine_blood: { name: "Brine Blood", kind: "power", rarity: "uncommon", cost: 1, art: "🩸", target: "self",
    fx: { power: "brineOnHit", amount: 2 }, up: { amount: 3 }, text: "Whenever you deal attack damage, apply {amount} Brine." },
  // ---- rare ----
  maelstrom: { name: "Maelstrom", kind: "attack", rarity: "rare", cost: 3, art: "🌊", target: "all",
    fx: { dmg: 16, soak: 2 }, up: { dmg: 21 }, text: "Deal {dmg} damage to ALL enemies. Apply {soak} Soak." },
  starfall_harpoon: { name: "Starfall Harpoon", kind: "attack", rarity: "rare", cost: 2, art: "☄️", target: "enemy",
    fx: { dmg: 22 }, up: { dmg: 28 }, text: "Deal {dmg} damage." },
  eclipse_blade: { name: "Eclipse Blade", kind: "attack", rarity: "rare", cost: 1, art: "🌒", target: "enemy",
    fx: { dmg: 9, hits: 2, exhaust: 1 }, up: { dmg: 12 }, text: "Deal {dmg} damage twice. Exhaust." },
  full_moon_tide: { name: "Full-Moon Tide", kind: "skill", rarity: "rare", cost: 2, art: "🌕", target: "self",
    fx: { energy: 2, draw: 3, exhaust: 1 }, up: { cost: 1 }, text: "Gain {energy} Energy. Draw {draw} cards. Exhaust." },
  aegis_of_pearls: { name: "Aegis of Pearls", kind: "skill", rarity: "rare", cost: 2, art: "🦪", target: "self",
    fx: { block: 18, retainBlock: 1 }, up: { block: 24 }, text: "Gain {block} Block. Block is not lost next turn." },
  captains_order: { name: "Captain's Order", kind: "skill", rarity: "rare", cost: 1, art: "📜", target: "self",
    fx: { strength: 2, draw: 1, exhaust: 1 }, up: { strength: 3 }, text: "Gain {strength} Strength. Draw {draw} card. Exhaust." },
  crown_of_coral: { name: "Crown of Coral", kind: "power", rarity: "rare", cost: 3, art: "👑", target: "self",
    fx: { power: "strengthPerTurn", amount: 1 }, up: { amount: 2 }, text: "At the start of your turn, gain {amount} Strength." },
  the_long_dark: { name: "The Long Dark", kind: "power", rarity: "rare", cost: 2, art: "🌌", target: "self",
    fx: { power: "energyPerTurn", amount: 1 }, up: { amount: 2 }, text: "Gain {amount} extra Energy each turn." },
  // ---- curse-ish weight ----
  waterlogged_chart: { name: "Waterlogged Chart", kind: "skill", rarity: "curse", cost: 1, art: "📄", target: "self",
    fx: { exhaust: 1 }, up: {}, text: "A sodden, useless chart. Exhaust." },
};

export const STARTER_DECK = [
  "chart_strike", "chart_strike", "chart_strike", "chart_strike",
  "brace", "brace", "brace", "brace", "tide_surge", "read_the_stars",
];

let uid = 1;
export function makeCard(id, upgraded = false) {
  return { uid: uid++, id, upgraded };
}

export function cardDef(card) { return CARDS[card.id]; }

export function cardFx(card) {
  const def = CARDS[card.id];
  return card.upgraded ? { ...def.fx, ...def.up } : { ...def.fx };
}

export function cardCost(card) {
  const def = CARDS[card.id];
  if (card.upgraded && def.up.cost !== undefined) return def.up.cost;
  return def.cost;
}

export function cardName(card) {
  return CARDS[card.id].name + (card.upgraded ? "+" : "");
}

export function cardText(card) {
  const fx = cardFx(card);
  return CARDS[card.id].text.replace(/\{(\w+)\}/g, (_, key) =>
    fx[key] !== undefined ? `<b>${fx[key]}</b>` : "?");
}

export function rewardPool() {
  return Object.keys(CARDS).filter((id) =>
    ["common", "uncommon", "rare"].includes(CARDS[id].rarity));
}

export function rollRewardCards(rng, count, eliteBonus = 0) {
  const pool = rewardPool();
  const byRarity = (r) => pool.filter((id) => CARDS[id].rarity === r);
  const chosen = [];
  let guard = 0;
  while (chosen.length < count && guard++ < 200) {
    const rarity = rng.weighted([
      ["common", 58], ["uncommon", 32 + eliteBonus], ["rare", 10 + eliteBonus],
    ]);
    const id = rng.pick(byRarity(rarity));
    if (!chosen.includes(id)) chosen.push(id);
  }
  return chosen.map((id) => makeCard(id));
}
