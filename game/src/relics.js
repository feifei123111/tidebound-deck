// Relics, potions and the strange rooms between fights.
export const RELICS = {
  brass_compass: { name: "Brass Compass", art: "🧭", text: "Draw 1 extra card on the first turn of each fight." },
  pearl_charm: { name: "Pearl Charm", art: "🦪", text: "Gain 6 Block at the start of each fight." },
  storm_glass: { name: "Storm Glass", art: "🌡️", text: "Gain 1 Energy on the first turn of each fight." },
  iron_anchor: { name: "Iron Anchor", art: "⚓", text: "Start each fight with 1 Strength." },
  tide_ledger: { name: "Tide Ledger", art: "📒", text: "Gain 25% more gold from fights." },
  gull_feather: { name: "Gull Feather", art: "🪶", text: "The first card you play each fight costs 0." },
  brine_flask: { name: "Brine Flask", art: "🧪", text: "Apply 3 Brine to a random enemy each turn." },
  coral_crown_shard: { name: "Coral Shard", art: "🪸", text: "Heal 4 HP after each fight." },
  moon_dial: { name: "Moon Dial", art: "🌙", text: "Every 3rd turn, gain 1 Energy." },
  keeper_lantern: { name: "Keeper's Lantern", art: "🏮", text: "Enemies start each fight with 1 Soak." },
  whalebone_amulet: { name: "Whalebone Amulet", art: "🦴", text: "Max HP +12. Heal 12 now." },
  cartographer_pen: { name: "Cartographer's Pen", art: "🖋️", text: "Card rewards offer 4 choices instead of 3." },
  clockwork_orrery: { name: "Clockwork Orrery", art: "🪐", text: "Every 3rd card you play in a turn, gain 1 Energy." },
};

export const POTIONS = {
  ember_tonic: { name: "Ember Tonic", art: "🔥", text: "Deal 14 damage to an enemy.", target: "enemy" },
  tide_elixir: { name: "Tide Elixir", art: "💧", text: "Gain 12 Block.", target: "self" },
  star_draught: { name: "Star Draught", art: "⭐", text: "Gain 2 Energy and draw 2 cards.", target: "self" },
  brine_bomb: { name: "Brine Bomb", art: "💣", text: "Apply 8 Brine to ALL enemies.", target: "all" },
  heart_salve: { name: "Heart Salve", art: "❤️", text: "Heal 14 HP.", target: "self" },
};

export const EVENTS = [
  {
    id: "singing_well", title: "The Singing Well", art: "🕳️",
    body: "A well in the observatory floor hums a chart-song you almost remember. Something glints far below, keeping time.",
    choices: [
      { label: "Sing back", detail: "Gain a random relic. Lose 6 HP.", fx: { relic: 1, hp: -6 } },
      { label: "Drop a coin", detail: "Lose 30 gold. Gain a rare card.", fx: { gold: -30, rareCard: 1 } },
      { label: "Walk on", detail: "Nothing happens.", fx: {} },
    ],
  },
  {
    id: "chart_room", title: "The Chart Room", art: "🗺️",
    body: "Dry charts, impossibly dry, cover every wall. One of them is a map of your own deck, annotated in your handwriting.",
    choices: [
      { label: "Study the annotations", detail: "Upgrade a random card.", fx: { upgradeRandom: 1 } },
      { label: "Burn the soggy ones", detail: "Remove a random starter card.", fx: { removeStarter: 1 } },
      { label: "Take the brass weights", detail: "Gain 55 gold.", fx: { gold: 55 } },
    ],
  },
  {
    id: "gull_market", title: "Gull Market", art: "🕊️",
    body: "Three gulls run a stall of stolen bright things. The largest gull wears a tiny admiral's hat and will not haggle.",
    choices: [
      { label: "Buy the shiny thing", detail: "Lose 45 gold. Gain a random relic.", fx: { gold: -45, relic: 1 } },
      { label: "Trade a chart", detail: "Gain a random uncommon card.", fx: { uncommonCard: 1 } },
      { label: "Bow to the admiral", detail: "Heal 8 HP.", fx: { hp: 8 } },
    ],
  },
  {
    id: "flooded_stair", title: "The Flooded Stair", art: "🪜",
    body: "The stair up is under black water. Something with too many elbows is using it as a shortcut too.",
    choices: [
      { label: "Dive through", detail: "Lose 9 HP. Gain 70 gold.", fx: { hp: -9, gold: 70 } },
      { label: "Wait for low tide", detail: "Heal 10 HP.", fx: { hp: 10 } },
      { label: "Shout a challenge", detail: "Gain 1 Strength in your next fight. (A card joins your deck.)", fx: { card: "iron_tide" } },
    ],
  },
  {
    id: "brine_shrine", title: "Brine Shrine", art: "⛲",
    body: "A shrine to the tide that took the observatory. The offering bowl is full of teeth, coins and one perfect pearl.",
    choices: [
      { label: "Offer blood", detail: "Lose 8 HP. Max HP +8.", fx: { hp: -8, maxHp: 8 } },
      { label: "Take the pearl", detail: "Gain 60 gold. A Waterlogged Chart joins your deck.", fx: { gold: 60, card: "waterlogged_chart" } },
      { label: "Pray quietly", detail: "Heal 12 HP.", fx: { hp: 12 } },
    ],
  },
  {
    id: "telescope", title: "The Great Telescope", art: "🔭",
    body: "The lens still turns, slow as a planet. Through it, the drowned sky is full of charts waiting to be read.",
    choices: [
      { label: "Read a new constellation", detail: "Gain a random rare card.", fx: { rareCard: 1 } },
      { label: "Align the mirrors", detail: "Upgrade 2 random cards.", fx: { upgradeRandom: 2 } },
      { label: "Rest in its shadow", detail: "Heal 16 HP.", fx: { hp: 16 } },
    ],
  },
];
