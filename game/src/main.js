// Controller: wires screens, clicks and keys to the run and combat engines.
import { seedFromUrl } from "./rng.js";
import { newRun, heal, gainRelic, gainPotion, applyEventFx, fightRewards, unownedRelics } from "./run.js";
import { startCombat, playCard, usePotion, endPlayerTurn, enemyActs, beginPlayerTurn, effectiveCost } from "./combat.js";
import { cardDef, rollRewardCards, makeCard } from "./cards.js";
import { EVENTS, POTIONS } from "./relics.js";
import { spawnEnemy } from "./enemies.js";
import * as view from "./render.js";
import { sfx, setMuted, isMuted } from "./audio.js";

const stage = document.getElementById("stage");
const topbar = document.getElementById("topbar");
const floaters = document.getElementById("floaters");
const toastEl = document.getElementById("toast");
let run = newRun(seedFromUrl());
let busy = false;
let returnScreen = "map";

function toast(text) {
  toastEl.textContent = text;
  toastEl.classList.add("show");
  setTimeout(() => toastEl.classList.remove("show"), 2200);
}

function render() {
  topbar.innerHTML = view.topbarHtml(run, isMuted());
  const screens = {
    title: () => view.titleHtml(),
    map: () => view.mapHtml(run),
    combat: () => view.combatHtml(run),
    reward: () => view.rewardHtml(run),
    rest: () => view.restHtml(run),
    upgrade: () => view.upgradeHtml(run),
    shop: () => view.shopHtml(run),
    remove: () => view.removeHtml(run),
    event: () => view.eventHtml(run),
    deck: () => view.deckHtml(run),
    victory: () => view.endHtml(run, true),
    defeat: () => view.endHtml(run, false),
  };
  stage.innerHTML = (screens[run.screen] || screens.map)();
}

function showEvents(events) {
  for (const event of events) {
    const anchor = document.getElementById(event.anchor);
    if (!anchor) continue;
    const rect = anchor.getBoundingClientRect();
    const el = document.createElement("div");
    el.className = `floater ${event.type}`;
    el.textContent = event.text;
    el.style.left = `${rect.left + rect.width / 2 - 20 + (Math.random() * 36 - 18)}px`;
    el.style.top = `${rect.top + 26}px`;
    floaters.appendChild(el);
    setTimeout(() => el.remove(), 1100);
    if (event.type === "dmg" || event.type === "hurt") {
      anchor.classList.add("hit");
      setTimeout(() => anchor.classList.remove("hit"), 340);
    }
  }
  if (events.some((e) => e.type === "dmg")) sfx.hit();
  if (events.some((e) => e.type === "hurt")) sfx.hurt();
  if (events.some((e) => e.type === "block")) sfx.block();
  if (events.some((e) => e.type === "heal")) sfx.heal();
  if (events.some((e) => e.type === "death")) sfx.death();
}

function afterCombatCheck() {
  const c = run.combat;
  if (!c.over) return false;
  if (!c.won) {
    run.screen = "defeat";
    sfx.death();
    render();
    return true;
  }
  if (hasRelicHeal()) heal(run, 4);
  if (c.kind === "boss") {
    run.screen = "victory";
    sfx.win();
    render();
    return true;
  }
  run.pending = fightRewards(run, c.kind);
  run.screen = "reward";
  sfx.coin();
  render();
  return true;
}

function hasRelicHeal() { return run.relics.includes("coral_crown_shard"); }

function enterNode(nodeId) {
  const node = run.map.nodes[nodeId];
  if (!node || busy) return;
  run.currentNodeId = nodeId;
  run.floor = node.row + 1;
  node.done = true;
  run.message = "";
  if (node.type === "battle" || node.type === "elite" || node.type === "boss") {
    startCombat(run, node.type, node.row);
    run.screen = "combat";
  } else if (node.type === "rest") {
    run.screen = "rest";
  } else if (node.type === "shop") {
    run.pending = makeShop();
    run.screen = "shop";
  } else if (node.type === "event") {
    run.pending = run.rng.pick(EVENTS);
    run.screen = "event";
  }
  render();
}

function makeShop() {
  const priceFor = (card) => {
    const rarity = cardDef(card).rarity;
    const base = rarity === "rare" ? 150 : rarity === "uncommon" ? 85 : 50;
    return base + run.rng.int(-8, 12);
  };
  const relicPool = unownedRelics(run);
  return {
    cards: rollRewardCards(run.rng, 3, 10).map((card) => ({ card, price: priceFor(card) })),
    relic: relicPool.length ? run.rng.pick(relicPool) : null,
    relicPrice: 145 + run.rng.int(-15, 20),
    potion: run.rng.pick(Object.keys(POTIONS)),
    potionPrice: 48,
    removePrice: 75,
  };
}

function tryPlayCard(uid) {
  const c = run.combat;
  if (!c || busy || c.over) return;
  const card = c.hand.find((held) => held.uid === uid);
  if (!card) return;
  if (effectiveCost(run, card) > c.energy) { toast("Not enough Energy ⚡"); return; }
  const alive = c.enemies.filter((e) => e.hp > 0);
  if (cardDef(card).target === "enemy" && alive.length > 1 && c.selectedUid !== uid) {
    c.selectedUid = uid;
    sfx.draw();
    render();
    return;
  }
  const events = playCard(run, uid);
  sfx.playCard();
  render();
  showEvents(events);
  afterCombatCheck();
}

async function endTurn() {
  const c = run.combat;
  if (!c || busy || c.over) return;
  busy = true;
  endPlayerTurn(run);
  sfx.turn();
  render();
  for (const enemy of c.enemies) {
    if (enemy.hp <= 0 || c.over) continue;
    await new Promise((resolve) => setTimeout(resolve, 520));
    const events = enemyActs(run, enemy);
    render();
    showEvents(events);
    if (afterCombatCheck()) { busy = false; return; }
  }
  await new Promise((resolve) => setTimeout(resolve, 320));
  beginPlayerTurn(run);
  c.log = `Turn ${c.turn}. The tide is yours.`;
  busy = false;
  render();
  sfx.draw();
}

const actions = {
  "start-run": () => {
    run = newRun(Math.floor(Math.random() * 1e9));
    run.screen = "map";
    sfx.power();
    render();
  },
  "enter-node": (el) => enterNode(el.dataset.node),
  "play-card": (el) => tryPlayCard(Number(el.dataset.uid)),
  "target-enemy": (el) => {
    const c = run.combat;
    if (!c || busy || c.selectedUid === null) return;
    const events = playCard(run, c.selectedUid, Number(el.dataset.idx));
    sfx.playCard();
    render();
    showEvents(events);
    afterCombatCheck();
  },
  "end-turn": () => endTurn(),
  "use-potion": (el) => {
    const c = run.combat;
    if (!c || busy || c.over) return;
    const [potionId] = run.potions.splice(Number(el.dataset.idx), 1);
    const events = usePotion(run, potionId);
    render();
    showEvents(events);
    afterCombatCheck();
  },
  "view-pile": (el) => {
    const pile = run.combat[el.dataset.pile];
    toast(pile.length
      ? pile.map((card) => cardDef(card).name).join(", ")
      : "That pile is empty.");
  },
  "take-card": (el) => {
    const card = run.pending.cards.find((c) => c.uid === Number(el.dataset.uid));
    if (card) run.deck.push(makeCard(card.id, card.upgraded));
    run.pending = null;
    run.screen = "map";
    sfx.coin();
    render();
  },
  "skip-card": () => { run.pending = null; run.screen = "map"; render(); },
  "rest-heal": () => {
    heal(run, Math.floor(run.maxHp * 0.3));
    sfx.heal();
    run.screen = "map";
    render();
  },
  "rest-smith": () => { run.screen = "upgrade"; render(); },
  "back-to-rest": () => { run.screen = "rest"; render(); },
  "upgrade-card": (el) => {
    const card = run.deck.find((c) => c.uid === Number(el.dataset.uid));
    if (card) card.upgraded = true;
    sfx.power();
    run.screen = "map";
    render();
  },
  "buy-card": (el) => {
    const item = run.pending.cards[Number(el.dataset.idx)];
    if (!item || run.gold < item.price) { toast("Not enough gold 🪙"); return; }
    run.gold -= item.price;
    run.deck.push(makeCard(item.card.id));
    run.pending.cards.splice(Number(el.dataset.idx), 1);
    sfx.coin();
    render();
  },
  "buy-relic": () => {
    const shop = run.pending;
    if (!shop.relic || run.gold < shop.relicPrice) { toast("Not enough gold 🪙"); return; }
    run.gold -= shop.relicPrice;
    gainRelic(run, shop.relic);
    shop.relic = null;
    sfx.power();
    render();
  },
  "buy-potion": () => {
    const shop = run.pending;
    if (!shop.potion || run.gold < shop.potionPrice) { toast("Not enough gold 🪙"); return; }
    if (!gainPotion(run, shop.potion)) { toast("Potion belt is full (3)."); return; }
    run.gold -= shop.potionPrice;
    shop.potion = null;
    sfx.coin();
    render();
  },
  "buy-remove": () => {
    if (run.gold < run.pending.removePrice) { toast("Not enough gold 🪙"); return; }
    run.screen = "remove";
    render();
  },
  "remove-card": (el) => {
    const idx = run.deck.findIndex((c) => c.uid === Number(el.dataset.uid));
    if (idx < 0) return;
    run.gold -= run.pending.removePrice;
    run.deck.splice(idx, 1);
    run.pending.removePrice += 25;
    sfx.death();
    run.screen = "shop";
    render();
  },
  "back-to-shop": () => { run.screen = "shop"; render(); },
  "leave-shop": () => { run.pending = null; run.screen = "map"; render(); },
  "event-choice": (el) => {
    const choice = run.pending.choices[Number(el.dataset.idx)];
    run.message = applyEventFx(run, choice.fx);
    sfx.coin();
    render();
  },
  "leave-event": () => { run.pending = null; run.message = ""; run.screen = "map"; render(); },
  "view-deck": () => {
    if (run.screen === "deck") return;
    returnScreen = run.screen === "title" ? "title" : run.screen;
    run.screen = "deck";
    render();
  },
  "close-deck": () => { run.screen = returnScreen; render(); },
  "toggle-mute": () => { setMuted(!isMuted()); render(); },
};

document.addEventListener("click", (event) => {
  const el = event.target.closest("[data-action]");
  if (!el) return;
  const handler = actions[el.dataset.action];
  if (handler) handler(el, event);
});

document.addEventListener("keydown", (event) => {
  if (run.screen !== "combat" || busy) return;
  if (event.code === "Space" || event.key.toLowerCase() === "e") {
    event.preventDefault();
    endTurn();
    return;
  }
  const n = Number(event.key);
  if (n >= 1 && n <= 9) {
    const card = run.combat.hand[n - 1];
    if (card) tryPlayCard(card.uid);
  }
  if (event.key === "Escape" && run.combat.selectedUid !== null) {
    run.combat.selectedUid = null;
    render();
  }
});

// Staged scenes (?scene=combat|map|reward|boss) open the game mid-climb with
// a fixed seed — handy for screenshots and for showing the game at a glance.
function stageScene(scene) {
  run = newRun(20261213);
  run.gold = 186;
  run.relics = ["brass_compass", "keeper_lantern", "brine_flask"];
  run.potions = ["ember_tonic", "star_draught"];
  run.deck.push(makeCard("storm_lash"), makeCard("barnacle_wall"),
    makeCard("undertow", true), makeCard("lighthouse_heart"), makeCard("brine_dart"));
  run.hp = 58;
  if (scene === "map") {
    run.floor = 5;
    let node = run.map.rows[0][1];
    for (let r = 0; r < 4 && node; r++) {
      node.done = true;
      run.currentNodeId = node.id;
      node = run.map.nodes[node.next[0]];
    }
    run.screen = "map";
  } else if (scene === "reward") {
    run.floor = 6;
    run.pending = fightRewards(run, "elite");
    run.screen = "reward";
  } else if (scene === "boss" || scene === "combat") {
    run.floor = scene === "boss" ? 10 : 6;
    startCombat(run, scene === "boss" ? "boss" : "elite", scene === "boss" ? 9 : 5);
    const c = run.combat;
    if (scene === "combat") {
      const jelly = spawnEnemy(run.rng, "moon_jelly", 5);
      jelly.intent = jelly.moves[2];
      c.enemies.push(jelly);
      c.enemies[0].hp = Math.floor(c.enemies[0].maxHp * 0.62);
      c.enemies[0].brine = 4;
      c.block = 9;
      c.log = "Two shapes rise from the flooded floor. Read their intents.";
    } else {
      c.block = 12;
      c.strength = 2;
    }
    run.screen = "combat";
  }
}

const scene = new URLSearchParams(location.search).get("scene");
if (scene) stageScene(scene);
render();
