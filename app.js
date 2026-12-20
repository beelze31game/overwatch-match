"use strict";

const MODES = {
  5: ["tank", "damage", "damage", "support", "support"],
  6: ["tank", "tank", "damage", "damage", "support", "support"]
};
let mode = 5;
let ROLES = MODES[mode];
const ROLE_LABELS = { tank: "Tank", damage: "DPS", support: "Support" };
const TEAM_LABELS = ["Team Blue", "Team Red"];
// Garder la clé de la V1 pour conserver les anciennes parties.
const STORE = "ow-match-history-v1";
const RESULTS = {
  win: { label: "Victoire", id: "resultWin" },
  loss: { label: "Défaite", id: "resultLoss" },
  draw: { label: "Nul", id: "resultDraw" }
};
const heroByKey = new Map(HEROES.map(hero => [hero.key, hero]));
const el = id => document.getElementById(id);
const newDraft = () => [Array(ROLES.length).fill(null), Array(ROLES.length).fill(null)];
let draft = newDraft();
let player = null;
let result = null;
let active = null;
let matches = [];
let storageAvailable = true;
const modeDrafts = new Map();

function rolesForSize(size) {
  return size === 5 || size === 6 ? MODES[size] : null;
}

function validComposition(teams, expectedRoles = ROLES) {
  return !!expectedRoles && Array.isArray(teams) && teams.length === 2 &&
    teams.every(team => Array.isArray(team) && team.length === expectedRoles.length &&
      new Set(team).size === expectedRoles.length &&
      team.every((key, index) => heroByKey.get(key)?.role === expectedRoles[index]));
}

function validPlayer(selection, teams) {
  return !!selection && Number.isInteger(selection.team) && Number.isInteger(selection.slot) &&
    selection.team >= 0 && selection.team < 2 && selection.slot >= 0 && selection.slot < (teams[selection.team]?.length ?? 0) &&
    !!heroByKey.get(teams[selection.team]?.[selection.slot]);
}

function validResult(value) {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(RESULTS, value);
}

function readHistory() {
  try {
    const raw = localStorage.getItem(STORE);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(item => item && validComposition(item.teams, rolesForSize(item.teams?.[0]?.length)) &&
      typeof item.date === "string" && Number.isFinite(Date.parse(item.date)));
  } catch {
    storageAvailable = false;
    return [];
  }
}

function persist(next) {
  try {
    localStorage.setItem(STORE, JSON.stringify(next));
    storageAvailable = true;
    return true;
  } catch {
    storageAvailable = false;
    return false;
  }
}

function node(tag, className, content) {
  const item = document.createElement(tag);
  if (className) item.className = className;
  if (content !== undefined) item.textContent = content;
  return item;
}

function portrait(hero) {
  const frame = node("div", "portrait");
  if (hero) {
    const img = document.createElement("img");
    img.src = hero.portrait;
    img.alt = hero.name;
    img.loading = "lazy";
    img.addEventListener("error", () => {
      frame.replaceChildren(node("span", "fallback", hero.name.slice(0, 3)));
    }, { once: true });
    frame.append(img);
  } else {
    const plus = node("span", "plus", "+");
    plus.setAttribute("aria-hidden", "true");
    frame.append(plus);
  }
  return frame;
}

function slot(teamNumber, slotNumber, value, editable, playerSelection, roles) {
  const wrapper = node("div", "slot");
  const hero = heroByKey.get(value);
  const isMe = !!hero && playerSelection?.team === teamNumber && playerSelection?.slot === slotNumber;
  if (isMe) wrapper.classList.add("is-me");
  const control = node(editable ? "button" : "div", editable ? "slot-button" + (hero ? " filled" : "") : "slot-view");
  if (editable) {
    control.type = "button";
    control.setAttribute("aria-label", TEAM_LABELS[teamNumber] + ", " + ROLE_LABELS[roles[slotNumber]] +
      ", emplacement " + (slotNumber + 1) + (hero ? ", " + hero.name : ", choisir un héros"));
    control.title = hero ? hero.name : "Choisir un héros";
    control.addEventListener("click", () => openPicker(teamNumber, slotNumber));
  } else if (hero) {
    control.title = hero.name;
  }
  control.append(portrait(hero), node("span", "hero-name", hero ? hero.name : "Choisir"));
  if (isMe) {
    control.firstChild.append(node("span", "me-badge", "MOI"));
    control.title = hero.name + " · Moi";
  }
  wrapper.append(control, node("span", "role", ROLE_LABELS[roles[slotNumber]]));
  if (editable) {
    const me = node("button", "me-button" + (isMe ? " selected" : ""), isMe ? "✓ Moi" : "Moi");
    me.type = "button";
    me.disabled = !hero;
    me.setAttribute("aria-label", hero ? "Me désigner : " + hero.name + ", " + TEAM_LABELS[teamNumber] : "Choisis d’abord un héros");
    me.setAttribute("aria-pressed", String(isMe));
    me.addEventListener("click", () => selectPlayer(teamNumber, slotNumber));
    wrapper.append(me);
  }
  return wrapper;
}

function teamPanel(team, teamNumber, editable, playerSelection = null) {
  const panel = node("section", "team " + (teamNumber === 0 ? "blue" : "red"));
  panel.setAttribute("aria-label", TEAM_LABELS[teamNumber]);
  const header = node("div", "team-title");
  header.append(node(editable ? "h2" : "h3", undefined, TEAM_LABELS[teamNumber].toUpperCase()));
  if (editable) header.append(node("span", "count", team.filter(Boolean).length + "/" + team.length));
  else if (playerSelection?.team === teamNumber) header.append(node("span", "my-team", "Mon équipe"));
  const roles = rolesForSize(team.length);
  const slots = node("div", "slots" + (team.length === 5 ? " slots-five" : " slots-six"));
  team.forEach((value, i) => slots.append(slot(teamNumber, i, value, editable, playerSelection, roles)));
  panel.append(header, slots);
  return panel;
}

function renderDraft() {
  el("teams").replaceChildren(...draft.map((team, t) => teamPanel(team, t, true, player)));
  renderDetails();
}

function renderDetails() {
  const count = draft.flat().filter(Boolean).length;
  const hasPlayer = validPlayer(player, draft);
  const playerName = hasPlayer ? heroByKey.get(draft[player.team][player.slot]).name : null;
  const summary = el("playerSummary");
  summary.textContent = playerName ? "Moi : " + playerName + " · " + TEAM_LABELS[player.team] : "Choisis ton héros avec le bouton « Moi ».";
  summary.classList.toggle("identified", hasPlayer);
  Object.entries(RESULTS).forEach(([key, info]) => {
    el(info.id).setAttribute("aria-pressed", String(result === key));
  });
  const missing = [];
  const total = ROLES.length * 2;
  if (count < total) missing.push((total - count) + " héros à sélectionner");
  if (!hasPlayer) missing.push("ton héros");
  if (!validResult(result)) missing.push("le résultat");
  el("remaining").textContent = missing.length ? "À renseigner : " + missing.join(" · ") : "Partie prête à enregistrer.";
  el("save").disabled = !(validComposition(draft) && hasPlayer && validResult(result));
}

function selectPlayer(teamNumber, slotNumber) {
  const next = { team: teamNumber, slot: slotNumber };
  if (!validPlayer(next, draft)) return;
  player = next;
  showFeedback("");
  renderDraft();
  el("teams").children[teamNumber].querySelectorAll(".me-button")[slotNumber]?.focus();
}

function selectResult(value) {
  if (!validResult(value)) return;
  result = value;
  showFeedback("");
  renderDetails();
}

function showFeedback(text, error = false) {
  const target = el("feedback");
  target.textContent = text;
  target.classList.toggle("error", error);
}

function renderStorageStatus() {
  const target = el("storageStatus");
  target.textContent = storageAvailable ? "Sauvegarde locale" : "Stockage indisponible";
  target.title = storageAvailable ? "Les compositions sont conservées dans ce navigateur." : "Les compositions ne peuvent pas être conservées dans ce navigateur.";
  target.classList.toggle("error", !storageAvailable);
}

function renderHistory() {
  const target = el("history");
  const visible = matches.filter(match => match.teams[0].length === mode);
  el("matchCount").textContent = visible.length + (visible.length === 1 ? " partie" : " parties");
  if (!visible.length) {
    target.replaceChildren(node("p", "empty", "Aucune partie enregistrée."));
    return;
  }
  const fragments = document.createDocumentFragment();
  visible.forEach((match, index) => {
    const entry = node("article", "match");
    const header = node("div", "match-head");
    const time = node("time", undefined, new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" }).format(new Date(match.date)));
    time.dateTime = match.date;
    const heading = node("div", "match-label");
    heading.append(node("h3", undefined, "Partie " + (visible.length - index)));
    const size = match.teams[0].length;
    heading.append(node("span", "format-label", size + "v" + size));
    const hasResult = validResult(match.result);
    heading.append(node("span", "result-badge " + (hasResult ? match.result : "unknown"),
      hasResult ? RESULTS[match.result].label : "Résultat non renseigné"));
    header.append(heading, time);
    const teams = node("div", "history-teams");
    const playerSelection = validPlayer(match.player, match.teams) ? match.player : null;
    match.teams.forEach((team, t) => teams.append(teamPanel(team, t, false, playerSelection)));
    entry.append(header, teams);
    fragments.append(entry);
  });
  target.replaceChildren(fragments);
}

function renderMode() {
  const label = mode + "v" + mode;
  el("activeFormat").textContent = "Overwatch · Competitive " + label;
  el("historyTitle").textContent = "Historique " + label;
  el("mode5").setAttribute("aria-pressed", String(mode === 5));
  el("mode6").setAttribute("aria-pressed", String(mode === 6));
  renderDraft();
  renderHistory();
}

function switchMode(nextMode) {
  if (!rolesForSize(nextMode) || nextMode === mode) return;
  modeDrafts.set(mode, { draft, player, result });
  active = null;
  if (el("picker").open) el("picker").close();
  mode = nextMode;
  ROLES = MODES[mode];
  const previous = modeDrafts.get(mode);
  draft = previous ? previous.draft : newDraft();
  player = previous ? previous.player : null;
  result = previous ? previous.result : null;
  showFeedback("");
  renderMode();
}

function openPicker(teamNumber, slotNumber) {
  active = { teamNumber, slotNumber };
  const role = ROLES[slotNumber];
  const current = draft[teamNumber][slotNumber];
  const alreadyChosen = new Set(draft[teamNumber].filter((_, i) => i !== slotNumber));
  el("pickerTeam").textContent = TEAM_LABELS[teamNumber].toUpperCase();
  el("pickerTitle").textContent = "Choisir un " + ROLE_LABELS[role];
  el("removeHero").disabled = !current;
  const fragments = document.createDocumentFragment();
  HEROES.filter(hero => hero.role === role)
    .sort((a, b) => a.name.localeCompare(b.name, "fr"))
    .forEach(hero => {
      const chosen = hero.key === current;
      const button = node("button", "hero-choice" + (chosen ? " current" : ""));
      button.type = "button";
      button.title = hero.name;
      button.disabled = alreadyChosen.has(hero.key);
      button.setAttribute("aria-label", hero.name + (button.disabled ? ", déjà choisi dans cette équipe" : ""));
      button.setAttribute("aria-pressed", String(chosen));
      button.append(portrait(hero), node("span", "hero-name", hero.name));
      button.addEventListener("click", () => chooseHero(hero.key));
      fragments.append(button);
    });
  el("heroOptions").replaceChildren(fragments);
  const dialog = el("picker");
  if (!dialog.open) dialog.showModal();
  const first = el("heroOptions").querySelector("button.current:not([disabled]), button:not([disabled])");
  if (first) first.focus();
}

function chooseHero(key) {
  if (!active) return;
  const { teamNumber, slotNumber } = active;
  if (key !== null) {
    if (heroByKey.get(key)?.role !== ROLES[slotNumber]) return;
    if (draft[teamNumber].some((value, i) => i !== slotNumber && value === key)) return;
  }
  draft[teamNumber][slotNumber] = key;
  if (key === null && player?.team === teamNumber && player?.slot === slotNumber) player = null;
  active = null;
  el("picker").close();
  showFeedback("");
  renderDraft();
  const control = el("teams").children[teamNumber].querySelectorAll(".slot-button")[slotNumber];
  control?.focus();
}

function saveMatch() {
  if (!validComposition(draft) || !validPlayer(player, draft) || !validResult(result)) return;
  const saved = { date: new Date().toISOString(), teams: draft.map(team => [...team]), player: { ...player }, result };
  const next = [saved, ...matches];
  if (!persist(next)) {
    renderStorageStatus();
    showFeedback("Impossible d’enregistrer localement. Ta composition reste affichée.", true);
    return;
  }
  matches = next;
  draft = newDraft();
  player = null;
  result = null;
  renderDraft();
  renderHistory();
  renderStorageStatus();
  showFeedback("Partie enregistrée.");
}

el("closePicker").addEventListener("click", () => el("picker").close());
el("removeHero").addEventListener("click", () => chooseHero(null));
el("picker").addEventListener("close", () => { active = null; });
el("picker").addEventListener("click", event => {
  if (event.target === el("picker")) {
    const rect = el("picker").getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      el("picker").close();
    }
  }
});
el("save").addEventListener("click", saveMatch);
Object.entries(RESULTS).forEach(([key, info]) => {
  el(info.id).addEventListener("click", () => selectResult(key));
});
el("mode5").addEventListener("click", () => switchMode(5));
el("mode6").addEventListener("click", () => switchMode(6));
matches = readHistory();
renderStorageStatus();
renderMode();
