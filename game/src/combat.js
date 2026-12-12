// Combat engine: turns, energy, intents and statuses. Pure state in,
// events out — the renderer turns events into floating numbers and shakes.
import { cardDef, cardFx, cardCost, cardName } from "./cards.js";
import { encounterFor, spawnEnemy } from "./enemies.js";
import { hasRelic } from "./run.js";

export function startCombat(run, kind, row) {
  const ids = encounterFor(run.rng, row, kind);
  const enemies = ids.map((id) => spawnEnemy(run.rng, id, row));
  for (const enemy of enemies) advanceIntent(enemy);
  const combat = {
    kind, enemies,
    drawPile: run.rng.shuffle(run.deck.map((c) => ({ ...c }))),
    hand: [], discardPile: [], exhaustPile: [],
    energy: 3, maxEnergy: 3, block: 0,
    strength: hasRelic(run, "iron_anchor") ? 1 : 0, dexterity: 0,
    weak: 0, soak: 0, powers: {}, turn: 0,
    retainBlock: false, firstCardFree: hasRelic(run, "gull_feather"),
    cardsThisTurn: 0,
    selectedUid: null, over: false, won: false,
    log: kind === "boss"
      ? "The Sunken Astronomer looks up from his charts. “You are late, keeper.”"
      : "The tide brings company.",
  };
  if (hasRelic(run, "pearl_charm")) combat.block += 6;
  if (hasRelic(run, "keeper_lantern")) for (const e of enemies) e.soak += 1;
  run.combat = combat;
  beginPlayerTurn(run, true);
  return combat;
}

function advanceIntent(enemy) {
  enemy.intent = enemy.moves[enemy.moveIdx % enemy.moves.length];
  enemy.moveIdx += 1;
}

export function drawCards(run, count) {
  const c = run.combat;
  for (let i = 0; i < count; i++) {
    if (c.hand.length >= 10) return;
    if (!c.drawPile.length) {
      if (!c.discardPile.length) return;
      c.drawPile = run.rng.shuffle(c.discardPile);
      c.discardPile = [];
    }
    c.hand.push(c.drawPile.pop());
  }
}

export function beginPlayerTurn(run, first = false) {
  const c = run.combat;
  c.turn += 1;
  c.cardsThisTurn = 0;
  run.stats.turns += 1;
  if (!c.retainBlock) c.block = 0;
  c.retainBlock = false;
  c.energy = c.maxEnergy + (c.powers.energyPerTurn || 0);
  if (first && hasRelic(run, "storm_glass")) c.energy += 1;
  if (hasRelic(run, "moon_dial") && c.turn % 3 === 0) c.energy += 1;
  if (c.powers.strengthPerTurn) c.strength += c.powers.strengthPerTurn;
  if (c.powers.blockPerTurn) c.block += c.powers.blockPerTurn;
  if (hasRelic(run, "brine_flask")) {
    const alive = c.enemies.filter((e) => e.hp > 0);
    if (alive.length) run.rng.pick(alive).brine += 3;
  }
  let draw = 5 + (c.powers.drawPerTurn || 0);
  if (first && hasRelic(run, "brass_compass")) draw += 1;
  drawCards(run, draw);
}

// Total attack damage the living enemies will deal when the turn ends,
// folded through the same modifiers enemyActs applies: an enemy's Weak
// trims each hit, the keeper's Soak (which ticks down as the turn ends,
// so a single stack expires first) swells each hit, and an enemy whose
// Brine will finish it never gets to swing at all.
export function incomingDamage(run) {
  const c = run.combat;
  if (!c || c.over) return 0;
  let soakStacks = Math.max(0, c.soak - 1);
  let total = 0;
  for (const enemy of c.enemies) {
    if (enemy.hp <= 0 || enemy.brine >= enemy.hp) continue;
    const move = enemy.intent;
    if (!move) continue;
    if (move.kind === "hex" && move.soak) { soakStacks += move.soak; continue; }
    if (move.kind !== "attack") continue;
    let per = move.dmg + enemy.strength;
    if (enemy.weak > 0) per = Math.floor(per * 0.75);
    if (soakStacks > 0) per = Math.floor(per * 1.5);
    total += per * (move.hits || 1);
  }
  return total;
}

export function effectiveCost(run, card) {
  if (run.combat.firstCardFree) return 0;
  return cardCost(card);
}

function damageEnemy(run, enemy, raw, events, isAttack = true) {
  const c = run.combat;
  let amount = raw;
  if (isAttack && enemy.soak > 0) amount = Math.floor(amount * 1.5);
  const blocked = Math.min(enemy.block, amount);
  enemy.block -= blocked;
  const dealt = amount - blocked;
  enemy.hp -= dealt;
  events.push({ type: dealt > 0 ? "dmg" : "block", anchor: enemyAnchor(run, enemy),
    text: dealt > 0 ? `-${dealt}` : "Blocked" });
  if (isAttack && dealt > 0 && c.powers.brineOnHit && enemy.hp > 0) {
    enemy.brine += c.powers.brineOnHit;
  }
  if (enemy.hp <= 0 && !enemy.counted) {
    enemy.counted = true;
    run.stats.kills += 1;
    events.push({ type: "death", anchor: enemyAnchor(run, enemy), text: "💀" });
  }
}

export function enemyAnchor(run, enemy) {
  return `enemy-${run.combat.enemies.indexOf(enemy)}`;
}

function damageHero(run, raw, events) {
  const c = run.combat;
  let amount = raw;
  if (c.soak > 0) amount = Math.floor(amount * 1.5);
  const blocked = Math.min(c.block, amount);
  c.block -= blocked;
  const dealt = amount - blocked;
  run.hp -= dealt;
  events.push({ type: dealt > 0 ? "hurt" : "block", anchor: "hero",
    text: dealt > 0 ? `-${dealt}` : "Blocked" });
}

export function playCard(run, uid, targetIdx = null) {
  const c = run.combat;
  const idx = c.hand.findIndex((card) => card.uid === uid);
  if (idx < 0 || c.over) return [];
  const card = c.hand[idx];
  const def = cardDef(card);
  const fx = cardFx(card);
  const cost = effectiveCost(run, card);
  if (cost > c.energy) return [];
  const alive = c.enemies.map((e, i) => [e, i]).filter(([e]) => e.hp > 0);
  let targets = [];
  if (def.target === "enemy") {
    const chosen = targetIdx !== null && c.enemies[targetIdx]?.hp > 0
      ? c.enemies[targetIdx] : alive[0]?.[0];
    if (!chosen) return [];
    targets = [chosen];
  } else if (def.target === "all") {
    targets = alive.map(([e]) => e);
  }
  c.energy -= cost;
  c.firstCardFree = false;
  c.hand.splice(idx, 1);
  run.stats.cardsPlayed += 1;
  const events = [];
  if (fx.power) {
    c.powers[fx.power] = (c.powers[fx.power] || 0) + fx.amount;
    events.push({ type: "heal", anchor: "hero", text: def.art });
  }
  if (fx.block) {
    const gained = fx.block + c.dexterity;
    c.block += gained;
    events.push({ type: "block", anchor: "hero", text: `🛡️ ${gained}` });
  }
  if (fx.blockPerHand) {
    // The played card has already left the hand, so this counts the rest.
    const gained = fx.blockPerHand * c.hand.length + c.dexterity;
    c.block += gained;
    events.push({ type: "block", anchor: "hero", text: `🛡️ ${gained}` });
  }
  c.cardsThisTurn += 1;
  if (hasRelic(run, "clockwork_orrery") && c.cardsThisTurn % 3 === 0) {
    c.energy += 1;
    events.push({ type: "heal", anchor: "hero", text: "🪐 +1 Energy" });
  }
  if (fx.strength) c.strength += fx.strength;
  if (fx.dex) c.dexterity += fx.dex;
  if (fx.energy) c.energy += fx.energy;
  if (fx.heal) {
    run.hp = Math.min(run.maxHp, run.hp + fx.heal);
    events.push({ type: "heal", anchor: "hero", text: `+${fx.heal}` });
  }
  if (fx.retainBlock) c.retainBlock = true;
  for (const enemy of targets) {
    if (fx.soak) enemy.soak += fx.soak;
    if (fx.weak) enemy.weak += fx.weak;
    if (fx.brine) enemy.brine += fx.brine;
    if (fx.dmg) {
      const hits = fx.hits || 1;
      for (let h = 0; h < hits && enemy.hp > 0; h++) {
        damageEnemy(run, enemy, fx.dmg + c.strength, events);
      }
    }
  }
  if (fx.draw) drawCards(run, fx.draw);
  if (fx.exhaust || def.kind === "power") c.exhaustPile.push(card);
  else c.discardPile.push(card);
  c.selectedUid = null;
  c.log = `You play ${cardName(card)}.`;
  checkCombatEnd(run);
  return events;
}

export function usePotion(run, potionId, targetIdx = null) {
  const c = run.combat;
  const events = [];
  const alive = c.enemies.filter((e) => e.hp > 0);
  if (potionId === "ember_tonic") {
    const target = (targetIdx !== null && c.enemies[targetIdx]?.hp > 0)
      ? c.enemies[targetIdx] : alive[0];
    if (target) damageEnemy(run, target, 14, events, false);
  } else if (potionId === "tide_elixir") {
    c.block += 12;
    events.push({ type: "block", anchor: "hero", text: "🛡️ 12" });
  } else if (potionId === "star_draught") {
    c.energy += 2;
    drawCards(run, 2);
    events.push({ type: "heal", anchor: "hero", text: "⭐ +2" });
  } else if (potionId === "brine_bomb") {
    for (const e of alive) e.brine += 8;
    events.push({ type: "dmg", anchor: "hero", text: "🧪 Brine!" });
  } else if (potionId === "heart_salve") {
    run.hp = Math.min(run.maxHp, run.hp + 14);
    events.push({ type: "heal", anchor: "hero", text: "+14" });
  }
  c.log = "A potion fizzes into the tide.";
  checkCombatEnd(run);
  return events;
}

export function endPlayerTurn(run) {
  const c = run.combat;
  c.discardPile.push(...c.hand);
  c.hand = [];
  c.selectedUid = null;
  if (c.weak > 0) c.weak -= 1;
  if (c.soak > 0) c.soak -= 1;
}

// One enemy acts; main.js calls this per enemy with a beat between them.
export function enemyActs(run, enemy) {
  const c = run.combat;
  const events = [];
  if (enemy.hp <= 0 || c.over) return events;
  if (enemy.brine > 0) {
    enemy.hp -= enemy.brine;
    events.push({ type: "dmg", anchor: enemyAnchor(run, enemy), text: `🧪 -${enemy.brine}` });
    enemy.brine -= 1;
    if (enemy.hp <= 0) {
      if (!enemy.counted) { enemy.counted = true; run.stats.kills += 1; }
      checkCombatEnd(run);
      return events;
    }
  }
  enemy.block = 0;
  const move = enemy.intent;
  if (move.kind === "attack") {
    const hits = move.hits || 1;
    for (let h = 0; h < hits; h++) {
      let per = move.dmg + enemy.strength;
      if (enemy.weak > 0) per = Math.floor(per * 0.75);
      damageHero(run, per, events);
      if (run.hp <= 0) break;
    }
    c.log = `${enemy.name} strikes!`;
  } else if (move.kind === "guard") {
    enemy.block += move.block;
    events.push({ type: "block", anchor: enemyAnchor(run, enemy), text: `🛡️ ${move.block}` });
    c.log = `${enemy.name} braces behind the tide.`;
  } else if (move.kind === "rouse") {
    enemy.strength += move.strength;
    events.push({ type: "dmg", anchor: enemyAnchor(run, enemy), text: `⬆️ +${move.strength}` });
    c.log = `${enemy.name} gathers strength.`;
  } else if (move.kind === "mend") {
    enemy.hp = Math.min(enemy.maxHp, enemy.hp + move.heal);
    events.push({ type: "heal", anchor: enemyAnchor(run, enemy), text: `+${move.heal}` });
    c.log = `${enemy.name} knits itself back together.`;
  } else if (move.kind === "hex") {
    if (move.weak) c.weak += move.weak;
    if (move.soak) c.soak += move.soak;
    events.push({ type: "hurt", anchor: "hero", text: move.weak ? "🌀 Weak" : "💦 Soak" });
    c.log = `${enemy.name} hexes you.`;
  }
  if (enemy.soak > 0) enemy.soak -= 1;
  if (enemy.weak > 0) enemy.weak -= 1;
  advanceIntent(enemy);
  checkCombatEnd(run);
  return events;
}

export function checkCombatEnd(run) {
  const c = run.combat;
  if (!c || c.over) return;
  if (run.hp <= 0) { run.hp = 0; c.over = true; c.won = false; }
  else if (c.enemies.every((e) => e.hp <= 0)) { c.over = true; c.won = true; }
}
