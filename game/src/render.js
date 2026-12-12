// Every screen of the climb, rendered as HTML the controller wires up.
import { cardDef, cardName, cardText, cardCost } from "./cards.js";
import { SPRITES } from "./sprites.js";
import { ROOM_ICONS, ROOM_NAMES, openNodes } from "./mapgen.js";
import { RELICS, POTIONS } from "./relics.js";
import { intentLabel, intentIsAttack } from "./enemies.js";
import { effectiveCost, incomingDamage } from "./combat.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (ch) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));

export function cardHtml(card, opts = {}) {
  const def = cardDef(card);
  const cost = opts.cost !== undefined ? opts.cost : cardCost(card);
  const classes = ["card", def.kind, def.rarity,
    opts.unplayable ? "unplayable" : "", opts.selected ? "selected" : ""].join(" ");
  const style = opts.style ? ` style="${opts.style}"` : "";
  const data = opts.action ? ` data-action="${opts.action}" data-uid="${card.uid}"` : "";
  return `<div class="${classes}"${style}${data} title="${esc(cardName(card))}">
    <div class="cost">${cost}</div>
    <div class="name">${esc(cardName(card))}</div>
    <div class="art">${def.art}</div>
    <div class="kind">${def.kind} · ${def.rarity}</div>
    <div class="text">${cardText(card)}</div>
  </div>`;
}

export function topbarHtml(run, muted) {
  const relics = run.relics.map((id) =>
    `<div class="relic" title="${esc(RELICS[id].name)}: ${esc(RELICS[id].text)}">${RELICS[id].art}</div>`).join("");
  return `<div class="brand">🌊 Tidebound Deck</div>
    <div class="stat">❤️ <b>${run.hp}</b>/${run.maxHp}</div>
    <div class="stat">🪙 <b>${run.gold}</b></div>
    <div class="stat">🗂️ Deck <b>${run.deck.length}</b></div>
    <div class="stat">🗼 Floor <b>${Math.max(1, run.floor)}</b>/10</div>
    <div class="relicrow">${relics}</div>
    <div class="spacer"></div>
    <button data-action="view-deck">View Deck</button>
    <button data-action="toggle-mute">${muted ? "🔇 Sound" : "🔊 Sound"}</button>`;
}

export function titleHtml() {
  return `<div class="screen">
    <h1 class="title">Tidebound Deck</h1>
    <p class="subtitle">The observatory drowned, but its charts still burn. Climb nine
    flooded floors with a deck of tide and starlight, read every enemy's intent,
    and face the Sunken Astronomer beneath the dome.</p>
    <div class="panel" style="text-align:center">
      <p>⚔️ Build your deck &nbsp;·&nbsp; 🗺️ Choose your path &nbsp;·&nbsp; 💀 Elites guard relics<br>
      <span class="kbd">1</span>–<span class="kbd">9</span> play a card &nbsp;
      <span class="kbd">Space</span> end turn &nbsp; click a card, then a foe, to aim it</p>
      <div class="row"><button class="btn big" data-action="start-run">▶ Begin the Climb</button></div>
    </div>
  </div>`;
}

export function mapHtml(run) {
  const map = run.map;
  const open = new Set(openNodes(map, run.currentNodeId));
  const all = [...map.rows.flat(), map.boss];
  const lines = [];
  for (const node of all) {
    for (const nextId of node.next) {
      const target = map.nodes[nextId];
      const walked = node.done && (target.done || target.id === run.currentNodeId);
      lines.push(`<line x1="${node.x * 100}" y1="${node.y * 100}" x2="${target.x * 100}" y2="${target.y * 100}"
        stroke="${walked ? "#f0c46a" : "rgba(160,220,205,.4)"}" stroke-width="${walked ? 0.55 : 0.35}"
        stroke-dasharray="${walked ? "" : "1.4 1.1"}"/>`);
    }
  }
  const nodes = all.map((node) => {
    const cls = ["node", node.type,
      node.done ? "done" : "", node.id === run.currentNodeId ? "here" : "",
      open.has(node.id) ? "open" : ""].join(" ");
    const action = open.has(node.id) ? ` data-action="enter-node" data-node="${node.id}"` : "";
    return `<div class="${cls}" style="left:${node.x * 100}%;top:${node.y * 100}%"${action}
      title="${ROOM_NAMES[node.type]}">${ROOM_ICONS[node.type]}</div>`;
  }).join("");
  return `<div id="mapwrap">
    <h2>🗺️ The Drowned Observatory</h2>
    <p class="hint">Choose a glowing room. Every path ends at the Astronomer — pick which risks to carry there.</p>
    <div id="map"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${lines.join("")}</svg>${nodes}</div>
    <div class="legend"><span>⚔️ Battle</span><span>💀 Elite (relic)</span><span>🔥 Rest</span>
      <span>🪙 Shop</span><span>❓ Mystery</span><span>🔭 Boss</span></div>
  </div>`;
}

function chipsHtml(c) {
  const chips = [];
  if (c.block > 0) chips.push(`<span class="chip block">🛡️ ${c.block} Block</span>`);
  if (c.strength) chips.push(`<span class="chip">💪 ${c.strength} Strength</span>`);
  if (c.dexterity) chips.push(`<span class="chip">🪶 ${c.dexterity} Dexterity</span>`);
  if (c.soak) chips.push(`<span class="chip bad">💦 ${c.soak} Soak</span>`);
  if (c.weak) chips.push(`<span class="chip bad">🌀 ${c.weak} Weak</span>`);
  if (c.brine) chips.push(`<span class="chip bad">🧪 ${c.brine} Brine</span>`);
  return `<div class="chips">${chips.join("")}</div>`;
}

function hpBar(hp, maxHp, hero = false) {
  const pct = Math.max(0, Math.min(100, (hp / maxHp) * 100));
  return `<div class="hpbar ${hero ? "hero" : ""}"><div class="fill" style="width:${pct}%"></div>
    <span>${Math.max(0, hp)} / ${maxHp}</span></div>`;
}

export function combatHtml(run) {
  const c = run.combat;
  const selected = c.hand.find((card) => card.uid === c.selectedUid);
  const aiming = selected && cardDef(selected).target === "enemy";
  const foes = c.enemies.map((enemy, i) => {
    if (enemy.hp <= 0) return "";
    const intent = enemy.intent;
    return `<div class="foe ${aiming ? "targetable" : ""}" id="enemy-${i}" data-action="target-enemy" data-idx="${i}">
      <div class="intent ${intentIsAttack(intent) ? "" : "calm"}" title="Enemy intent">${intentLabel(intent, enemy.strength)}</div>
      <div class="sprite">${SPRITES[enemy.sprite]()}</div>
      <div class="plate"><div class="who">${enemy.elite ? "💀 " : ""}${esc(enemy.name)}</div>
      ${hpBar(enemy.hp, enemy.maxHp)}${chipsHtml(enemy)}</div>
    </div>`;
  }).join("");
  const n = c.hand.length;
  const hand = c.hand.map((card, i) => {
    const cost = effectiveCost(run, card);
    const rot = n > 1 ? (i - (n - 1) / 2) * 4.2 : 0;
    const lift = n > 1 ? Math.abs(i - (n - 1) / 2) * 7 : 0;
    return cardHtml(card, {
      action: "play-card", cost,
      unplayable: cost > c.energy,
      selected: card.uid === c.selectedUid,
      style: `transform: rotate(${rot}deg) translateY(${lift}px); z-index:${i + 1}`,
    });
  }).join("");
  const incoming = incomingDamage(run);
  const warning = incoming > c.block
    ? `<div id="incoming" class="danger">⚠️ Incoming <b>${incoming}</b> — your Block covers ${c.block}, so <b>${incoming - c.block}</b> gets through</div>`
    : incoming > 0
      ? `<div id="incoming" class="covered">🛡️ Incoming <b>${incoming}</b> — fully covered by your Block</div>`
      : "";
  const potions = run.potions.map((id, i) =>
    `<div class="potion" data-action="use-potion" data-idx="${i}" title="${esc(POTIONS[id].name)}: ${esc(POTIONS[id].text)}">${POTIONS[id].art}</div>`).join("");
  return `<div id="combat">
    <div id="arena">
      <div class="moon"></div>
      <div class="dome-arch"></div>
      <div id="hero">
        <div class="sprite">${SPRITES.keeper()}</div>
        <div class="plate"><div class="who">The Chart-Keeper</div>
        ${hpBar(run.hp, run.maxHp, true)}${chipsHtml(c)}</div>
      </div>
      <div id="foes">${foes}</div>
    </div>
    <div id="log">${esc(c.log)}${aiming ? " <b>Choose a target.</b>" : ""}${warning}</div>
    <div id="handzone">
      <div id="energy"><div><div class="n">${c.energy}/${c.maxEnergy}</div><div class="lbl">ENERGY</div></div></div>
      <div class="pile" id="drawpile" data-action="view-pile" data-pile="drawPile" title="Draw pile">
        <div><div class="n">${c.drawPile.length}</div><div class="lbl">DRAW</div></div></div>
      <div id="potions">${potions}</div>
      <div id="hand">${hand}</div>
      <button class="btn" id="endturn" data-action="end-turn">End Turn ⏭</button>
      <div class="pile" id="discardpile" data-action="view-pile" data-pile="discardPile" title="Discard pile">
        <div><div class="n">${c.discardPile.length}</div><div class="lbl">DISCARD</div></div></div>
      <div class="pile" id="exhaustpile" data-action="view-pile" data-pile="exhaustPile" title="Exhausted">
        <div><div class="n">${c.exhaustPile.length}</div><div class="lbl">EXHAUST</div></div></div>
    </div>
  </div>`;
}

export function rewardHtml(run) {
  const r = run.pending;
  const cards = r.cards.map((card) =>
    `<div data-action="take-card" data-uid="${card.uid}">${cardHtml(card)}</div>`).join("");
  const extras = [
    r.relic ? `<p>🏆 Relic gained: <b>${r.relic.art} ${esc(r.relic.name)}</b> — ${esc(r.relic.text)}</p>` : "",
    r.potion ? `<p>🧪 Potion gained: <b>${POTIONS[r.potion].art} ${esc(POTIONS[r.potion].name)}</b></p>` : "",
  ].join("");
  return `<div class="screen"><div class="panel" style="text-align:center">
    <h2>⚔️ Victory! +${r.gold} 🪙</h2>${extras}
    <p style="margin:8px 0 16px">Choose a card for your deck, or sail on without one.</p>
    <div class="cardrow">${cards}</div>
    <div class="row"><button class="btn ghost" data-action="skip-card">Skip — keep the deck lean</button></div>
  </div></div>`;
}

export function restHtml(run) {
  const upgradable = run.deck.filter((c) => !c.upgraded);
  return `<div class="screen"><div class="panel" style="text-align:center">
    <h2>🔥 A Dry Landing</h2>
    <p>A brazier of driftwood, a moment above the waterline. The charts dry. So do you.</p>
    <div class="choices">
      <button class="choice" data-action="rest-heal"><h3>🛏️ Rest</h3>
        <p>Heal ${Math.floor(run.maxHp * 0.3)} HP (30% of max).</p></button>
      <button class="choice" data-action="rest-smith" ${upgradable.length ? "" : "disabled"}><h3>🔨 Re-ink a Card</h3>
        <p>Upgrade a card in your deck, permanently.</p></button>
    </div>
  </div></div>`;
}

export function upgradeHtml(run) {
  const cards = run.deck.filter((c) => !c.upgraded).map((card) =>
    `<div data-action="upgrade-card" data-uid="${card.uid}">${cardHtml({ ...card, upgraded: true })}</div>`).join("");
  return `<div class="screen"><div class="panel" style="text-align:center;max-width:1020px">
    <h2>🔨 Choose a card to upgrade</h2>
    <div class="decklist">${cards}</div>
    <div class="row"><button class="btn ghost" data-action="back-to-rest">Back</button></div>
  </div></div>`;
}

export function shopHtml(run) {
  const shop = run.pending;
  const cards = shop.cards.map((item, i) =>
    `<div><div data-action="buy-card" data-idx="${i}">${cardHtml(item.card)}</div>
     <p style="text-align:center;margin-top:6px" class="price">🪙 ${item.price}${run.gold < item.price ? " (too dear)" : ""}</p></div>`).join("");
  const relic = shop.relic
    ? `<button class="choice" data-action="buy-relic"><h3>${RELICS[shop.relic].art} ${esc(RELICS[shop.relic].name)}</h3>
       <p>${esc(RELICS[shop.relic].text)}</p><p class="price">🪙 ${shop.relicPrice}</p></button>` : "";
  const potion = shop.potion
    ? `<button class="choice" data-action="buy-potion"><h3>${POTIONS[shop.potion].art} ${esc(POTIONS[shop.potion].name)}</h3>
       <p>${esc(POTIONS[shop.potion].text)}</p><p class="price">🪙 ${shop.potionPrice}</p></button>` : "";
  return `<div class="screen"><div class="panel" style="text-align:center;max-width:1040px">
    <h2>🪙 The Gull-Merchant's Stall</h2>
    <p>“Bright things for bright charts, keeper.” You hold <b>${run.gold} 🪙</b>.</p>
    <div class="cardrow" style="margin-top:16px">${cards}</div>
    <div class="choices">${relic}${potion}
      <button class="choice" data-action="buy-remove"><h3>✂️ Card Removal</h3>
        <p>The merchant eats one card of your choosing. A leaner deck draws its best cards more often.</p>
        <p class="price">🪙 ${shop.removePrice}</p></button>
    </div>
    <div class="row"><button class="btn" data-action="leave-shop">Leave the stall ▶</button></div>
  </div></div>`;
}

export function removeHtml(run) {
  const cards = run.deck.map((card) =>
    `<div data-action="remove-card" data-uid="${card.uid}">${cardHtml(card)}</div>`).join("");
  return `<div class="screen"><div class="panel" style="text-align:center;max-width:1020px">
    <h2>✂️ Choose a card to remove forever</h2>
    <div class="decklist">${cards}</div>
    <div class="row"><button class="btn ghost" data-action="back-to-shop">Back</button></div>
  </div></div>`;
}

export function eventHtml(run) {
  const event = run.pending;
  const choices = event.choices.map((choice, i) =>
    `<button class="choice" data-action="event-choice" data-idx="${i}">
       <h3>${esc(choice.label)}</h3><p>${esc(choice.detail)}</p></button>`).join("");
  return `<div class="screen"><div class="panel" style="text-align:center">
    <h2>${event.art} ${esc(event.title)}</h2>
    <p>${esc(event.body)}</p>
    ${run.message ? `<p style="margin-top:12px;color:#ffd97a"><b>${esc(run.message)}</b></p>
      <div class="row"><button class="btn" data-action="leave-event">Sail on ▶</button></div>`
      : `<div class="choices">${choices}</div>`}
  </div></div>`;
}

export function deckHtml(run, title = "🗂️ Your Deck") {
  const sorted = run.deck.slice().sort((a, b) =>
    cardDef(a).kind.localeCompare(cardDef(b).kind) || cardName(a).localeCompare(cardName(b)));
  return `<div class="screen"><div class="panel" style="text-align:center;max-width:1060px">
    <h2>${title} (${run.deck.length})</h2>
    <div class="decklist">${sorted.map((card) => cardHtml(card)).join("")}</div>
    <div class="row"><button class="btn" data-action="close-deck">Close</button></div>
  </div></div>`;
}

export function endHtml(run, won) {
  const s = run.stats;
  return `<div class="screen">
    <h1 class="title">${won ? "🌅 The Dome Opens" : "🌊 The Tide Keeps You"}</h1>
    <p class="subtitle">${won
      ? "The Astronomer folds his last chart and bows. Above the dome, for the first time in a century, the real stars."
      : `The water closes over floor ${Math.max(1, run.floor)}. The charts you gathered drift up without you.`}</p>
    <div class="panel" style="text-align:center">
      <p>💀 Foes felled <b>${s.kills}</b> &nbsp;·&nbsp; 🃏 Cards played <b>${s.cardsPlayed}</b> &nbsp;·&nbsp;
      ⏳ Turns <b>${s.turns}</b> &nbsp;·&nbsp; 🪙 Gold earned <b>${s.goldEarned}</b><br>
      🗂️ Final deck <b>${run.deck.length}</b> cards &nbsp;·&nbsp; 🏆 Relics <b>${run.relics.length}</b>
      &nbsp;·&nbsp; 🌱 Seed <b>${run.seed}</b></p>
      <div class="row"><button class="btn big" data-action="start-run">↻ Climb Again</button></div>
    </div>
  </div>`;
}
