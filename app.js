"use strict";

const STORAGE_KEY = "sacpret.v1";

const state = {
  removedLabels: [],
  customItems: [],
};

let currentItems = [];

/* Contenu d'une chip/ligne : icône SVG fine + libellé texte */
function setIconLabel(el, iconName, text) {
  el.innerHTML = icon(iconName);
  el.appendChild(document.createTextNode(text));
}

/* ===== Persistance des personnalisations ===== */
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.removedLabels)) state.removedLabels = parsed.removedLabels;
      if (Array.isArray(parsed.customItems)) state.customItems = parsed.customItems;
    }
    const inputs = localStorage.getItem(STORAGE_KEY + ".inputs");
    return inputs ? JSON.parse(inputs) : null;
  } catch {
    return null;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function saveInputs(inputs) {
  localStorage.setItem(STORAGE_KEY + ".inputs", JSON.stringify(inputs));
}

/* ===== Formulaire ===== */
function selectedActivities() {
  return [...document.querySelectorAll("#activities .chip.selected")].map((el) => el.dataset.id);
}

function selectedWeathers() {
  return [...document.querySelectorAll("#weathers .chip.selected")].map((el) => el.dataset.id);
}

function renderForm(saved) {
  const activitiesEl = document.getElementById("activities");
  Object.entries(BASE_ACTIVITIES).forEach(([id, a]) => {
    const chip = document.createElement("div");
    chip.className = "chip";
    chip.dataset.id = id;
    setIconLabel(chip, a.icon, a.label);
    chip.setAttribute("role", "button");
    chip.tabIndex = 0;
    chip.addEventListener("click", () => chip.classList.toggle("selected"));
    chip.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); chip.classList.toggle("selected"); }
    });
    activitiesEl.appendChild(chip);
  });

  const weathersEl = document.getElementById("weathers");
  WEATHERS.forEach((w) => {
    const chip = document.createElement("div");
    chip.className = "chip";
    chip.dataset.id = w.id;
    setIconLabel(chip, w.icon, w.label);
    chip.setAttribute("role", "button");
    chip.tabIndex = 0;
    chip.addEventListener("click", () => chip.classList.toggle("selected"));
    chip.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); chip.classList.toggle("selected"); }
    });
    weathersEl.appendChild(chip);
  });

  const placeEl = document.getElementById("place");
  PLACES.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = p.label;
    placeEl.appendChild(opt);
  });

  const durationEl = document.getElementById("duration");
  DURATIONS.forEach((d) => {
    const opt = document.createElement("option");
    opt.value = d.id;
    opt.textContent = d.label;
    durationEl.appendChild(opt);
  });

  const catEl = document.getElementById("add-category");
  CATEGORY_ORDER.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = CATEGORIES[c].label;
    catEl.appendChild(opt);
  });

  if (saved) {
    (saved.activities || []).forEach((id) => {
      const chip = activitiesEl.querySelector(`[data-id="${id}"]`);
      if (chip) chip.classList.add("selected");
    });
    (saved.weather || []).forEach((id) => {
      const chip = weathersEl.querySelector(`[data-id="${id}"]`);
      if (chip) chip.classList.add("selected");
    });
    if (saved.place) placeEl.value = saved.place;
    if (saved.duration) durationEl.value = saved.duration;
  }
}

function getInputs() {
  return {
    activities: selectedActivities(),
    place: document.getElementById("place").value,
    weather: selectedWeathers(),
    duration: document.getElementById("duration").value,
  };
}

/* ===== Check-list ===== */
function generate() {
  const inputs = getInputs();
  if (inputs.activities.length === 0) {
    alert("Choisissez au moins une activité.");
    return;
  }
  saveInputs(inputs);

  const base = buildChecklist(inputs);
  const removed = new Set(state.removedLabels.map((l) => l.toLowerCase()));
  currentItems = base
    .filter((i) => !removed.has(i.label.toLowerCase()))
    .map((i) => ({ ...i, checked: false, custom: false }));

  state.customItems.forEach((i) => {
    if (!removed.has(i.label.toLowerCase())) {
      currentItems.push({ ...i, checked: false, custom: true });
    }
  });

  const names = inputs.activities.map((id) => BASE_ACTIVITIES[id].label).join(" + ");
  document.getElementById("checklist-title").textContent = `2 · Matériel — ${names}`;

  document.getElementById("checklist-section").hidden = false;
  renderChecklist();
  document.getElementById("checklist-section").scrollIntoView({ behavior: "smooth" });
}

function renderChecklist() {
  const container = document.getElementById("checklist");
  container.textContent = "";
  currentItems.sort((a, b) =>
    CATEGORY_ORDER.indexOf(a.cat) - CATEGORY_ORDER.indexOf(b.cat) ||
    a.label.localeCompare(b.label, "fr")
  );

  renderFilterCats(new Set(currentItems.map((i) => i.cat)));

  let visible = 0;
  CATEGORY_ORDER.forEach((cat) => {
    const items = currentItems.filter((i) => i.cat === cat && itemMatchesFilter(i));
    if (items.length === 0) return;
    visible += items.length;

    const block = document.createElement("div");
    block.className = "category";

    const h = document.createElement("h3");
    setIconLabel(h, CATEGORIES[cat].icon, CATEGORIES[cat].label);
    block.appendChild(h);

    items.forEach((item) => block.appendChild(renderItemRow(item)));
    container.appendChild(block);
  });

  document.getElementById("no-result").hidden = visible > 0;
  updateProgress();
}

function renderItemRow(item) {
  const row = document.createElement("div");
  row.className = "item-row" + (item.checked ? " checked" : "");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = item.checked;
  checkbox.id = "item-" + slug(item.label);

  const label = document.createElement("label");
  label.className = "item-label";
  label.htmlFor = checkbox.id;
  label.textContent = item.label;
  if (item.note) {
    const note = document.createElement("span");
    note.className = "note";
    note.textContent = ` — ${item.note}`;
    label.appendChild(note);
  }

  const remove = document.createElement("button");
  remove.className = "item-remove";
  remove.type = "button";
  remove.title = item.custom ? "Supprimer définitivement" : "Retirer de cette liste";
  remove.innerHTML = icon("x");
  remove.setAttribute("aria-label", `Retirer ${item.label}`);
  remove.addEventListener("click", () => removeItem(item));

  checkbox.addEventListener("change", () => {
    item.checked = checkbox.checked;
    row.classList.toggle("checked", item.checked);
    updateProgress();
  });

  row.append(checkbox, label, remove);
  return row;
}

function slug(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-");
}

function updateProgress() {
  const total = currentItems.length;
  const done = currentItems.filter((i) => i.checked).length;
  document.getElementById("progress-count").textContent = `${done}/${total} coché${done > 1 ? "s" : ""}`;
  document.getElementById("progress-fill").style.width = total ? `${(done / total) * 100}%` : "0%";
  document.getElementById("progress-message").hidden = !(total > 0 && done === total);
}

function removeItem(item) {
  currentItems = currentItems.filter((i) => i !== item);
  if (!item.custom) {
    state.removedLabels.push(item.label);
    saveState();
  } else {
    state.customItems = state.customItems.filter((i) => i.label !== item.label);
    saveState();
  }
  renderChecklist();
}

function addCustomItem() {
  const labelInput = document.getElementById("add-label");
  const label = labelInput.value.trim();
  if (!label) {
    labelInput.focus();
    return;
  }
  if (currentItems.some((i) => i.label.toLowerCase() === label.toLowerCase())) {
    alert("Cet objet est déjà dans la check-list.");
    return;
  }
  const item = { cat: document.getElementById("add-category").value, label };
  currentItems.push({ ...item, checked: false, custom: true });
  state.customItems.push(item);
  saveState();
  labelInput.value = "";
  renderChecklist();
}

function restoreDefaults() {
  if (!confirm("Rétablir la check-list par défaut ? Vos ajouts et retraits personnalisés seront effacés.")) return;
  state.removedLabels = [];
  state.customItems = [];
  saveState();
  generate();
}

function copyList() {
  const lines = [];
  CATEGORY_ORDER.forEach((cat) => {
    const items = currentItems.filter((i) => i.cat === cat);
    if (!items.length) return;
    lines.push(CATEGORIES[cat].label);
    items.forEach((i) => lines.push(`  [${i.checked ? "x" : " "}] ${i.label}`));
    lines.push("");
  });
  navigator.clipboard.writeText(lines.join("\n")).then(
    () => alert("Liste de matériel copiée dans le presse-papiers."),
    () => alert("Copie impossible dans ce navigateur.")
  );
}

/* ===== Filtre de la check-list ===== */
const checklistFilter = { query: "", cat: "all" };

function itemMatchesFilter(item) {
  if (checklistFilter.cat !== "all" && item.cat !== checklistFilter.cat) return false;
  if (checklistFilter.query) {
    const haystack = (item.label + " " + item.note).toLowerCase();
    return checklistFilter.query
      .toLowerCase()
      .split(/\s+/)
      .every((word) => haystack.includes(word));
  }
  return true;
}

function renderFilterCats(presentCats) {
  const container = document.getElementById("filter-cats");
  container.textContent = "";
  const options = [{ id: "all", label: "Tout", icon: null }]
    .concat(CATEGORY_ORDER
      .filter((c) => presentCats.has(c))
      .map((c) => ({ id: c, label: CATEGORIES[c].label, icon: CATEGORIES[c].icon })));
  options.forEach((opt) => {
    const chip = document.createElement("div");
    chip.className = "chip small" + (checklistFilter.cat === opt.id ? " selected" : "");
    setIconLabel(chip, opt.icon, opt.label);
    chip.setAttribute("role", "button");
    chip.tabIndex = 0;
    chip.addEventListener("click", () => {
      checklistFilter.cat = opt.id;
      renderFilterCats(presentCats);
      renderChecklist();
    });
    chip.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        chip.click();
      }
    });
    container.appendChild(chip);
  });
}

/* ===== Onglet Nourriture ===== */
function renderEquipment(savedEquipment) {
  const container = document.getElementById("equipment");
  COOKING_EQUIPMENT.forEach((eq) => {
    const chip = document.createElement("div");
    chip.className = "chip";
    chip.dataset.id = eq.id;
    setIconLabel(chip, eq.icon, eq.label);
    chip.setAttribute("role", "button");
    chip.tabIndex = 0;
    if ((savedEquipment || []).includes(eq.id)) chip.classList.add("selected");
    chip.addEventListener("click", () => chip.classList.toggle("selected"));
    chip.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); chip.classList.toggle("selected"); }
    });
    container.appendChild(chip);
  });
}

function loadFoodInputs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY + ".food");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveFoodInputs(inputs) {
  localStorage.setItem(STORAGE_KEY + ".food", JSON.stringify(inputs));
}

function clampInt(id, min, max) {
  const value = parseInt(document.getElementById(id).value, 10);
  return isNaN(value) ? 0 : Math.min(max, Math.max(min, value));
}

function getFoodInputs() {
  const people = clampInt("nb-people", 1, 20) || 1;
  return {
    people,
    meals: {
      pdj: clampInt("nb-pdj", 0, 21),
      midi: clampInt("nb-midi", 0, 21),
      soir: clampInt("nb-soir", 0, 21),
    },
    equipment: [...document.querySelectorAll("#equipment .chip.selected")].map((el) => el.dataset.id),
  };
}

const equipmentLabel = (id) => (COOKING_EQUIPMENT.find((eq) => eq.id === id) || { label: id }).label;

function generateFood() {
  const inputs = getFoodInputs();
  if (inputs.meals.pdj + inputs.meals.midi + inputs.meals.soir === 0) {
    alert("Indiquez au moins un repas (petit-déjeuner, midi ou soir).");
    return;
  }
  saveFoodInputs(inputs);

  const { plan, shopping } = planMeals(inputs);
  const planEl = document.getElementById("meal-plan");
  planEl.textContent = "";

  let globalIndex = 0;
  plan.forEach((slot) => {
    const card = document.createElement("div");
    card.className = "meal-card";

    const h = document.createElement("h3");
    h.textContent = slot.label + " ";
    const count = document.createElement("span");
    count.className = "meal-count";
    count.textContent = `(${slot.count} pour ${inputs.people} personne${inputs.people > 1 ? "s" : ""})`;
    h.appendChild(count);
    card.appendChild(h);

    if (slot.recipes.length === 0) {
      const line = document.createElement("div");
      line.className = "meal-line";
      line.textContent = "Aucune recette disponible : ajoutez du matériel de cuisson ou choisissez d'autres repas.";
      card.appendChild(line);
    } else {
      slot.recipes.forEach((recipe, i) => {
        globalIndex++;
        const line = document.createElement("div");
        line.className = "meal-line";
        const when = document.createElement("span");
        when.className = "when";
        when.textContent = `Repas ${globalIndex}`;
        line.appendChild(when);
        line.appendChild(document.createTextNode(recipe.name));
        card.appendChild(line);
      });
    }
    planEl.appendChild(card);
  });

  const listEl = document.getElementById("shopping-list");
  listEl.textContent = "";
  shopping.sort((a, b) => a.label.localeCompare(b.label, "fr"));
  shopping.forEach((entry) => {
    const li = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = entry.label;
    const qty = document.createElement("span");
    qty.className = "qty";
    qty.textContent = formatAmount(entry);
    li.append(name, qty);
    listEl.appendChild(li);
  });

  document.getElementById("shopping-context").textContent =
    `(pour ${inputs.people} personne${inputs.people > 1 ? "s" : ""})`;

  const hintsEl = document.getElementById("equipment-hints");
  const hints = equipmentHints(inputs.equipment);
  hintsEl.textContent = "";
  if (hints.length > 0) {
    hintsEl.hidden = false;
    const strong = document.createElement("strong");
    setIconLabel(strong, "bulb", "Envie de plus de choix ?");
    hintsEl.appendChild(strong);
    const ul = document.createElement("ul");
    hints.forEach((hint) => {
      const li = document.createElement("li");
      const labels = hint.missing.map(equipmentLabel).join(" + ");
      const names = hint.recipes.slice(0, 3).join(", ");
      li.textContent = `Avec ${labels} : +${hint.recipes.length} recette${hint.recipes.length > 1 ? "s" : ""} (${names}${hint.recipes.length > 3 ? "…" : ""})`;
      ul.appendChild(li);
    });
    hintsEl.appendChild(ul);
  } else {
    hintsEl.hidden = true;
  }

  document.getElementById("food-result").hidden = false;
  document.getElementById("food-result").scrollIntoView({ behavior: "smooth" });
}

function copyShoppingList() {
  const people = getFoodInputs().people;
  const lines = [`Liste de courses (${people} personne${people > 1 ? "s" : ""})`, ""];
  document.querySelectorAll("#shopping-list li").forEach((li) => {
    lines.push(`- ${li.firstChild.textContent} : ${li.lastChild.textContent}`);
  });
  navigator.clipboard.writeText(lines.join("\n")).then(
    () => alert("Liste de courses copiée dans le presse-papiers."),
    () => alert("Copie impossible dans ce navigateur.")
  );
}

/* ===== Onglet Véhicule ===== */
const VEHICLE_STATE_KEY = STORAGE_KEY + ".vehicle";

const vstate = { removedLabels: [], customItems: [] };
let currentVehicleItems = [];

function loadVehicleState() {
  try {
    const raw = localStorage.getItem(VEHICLE_STATE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.removedLabels)) vstate.removedLabels = parsed.removedLabels;
      if (Array.isArray(parsed.customItems)) vstate.customItems = parsed.customItems;
    }
    const inputs = localStorage.getItem(VEHICLE_STATE_KEY + ".inputs");
    return inputs ? JSON.parse(inputs) : null;
  } catch {
    return null;
  }
}

function saveVehicleState() {
  localStorage.setItem(VEHICLE_STATE_KEY, JSON.stringify(vstate));
}

function saveVehicleInputs(inputs) {
  localStorage.setItem(VEHICLE_STATE_KEY + ".inputs", JSON.stringify(inputs));
}

function selectedVehicleContexts() {
  return [...document.querySelectorAll("#vehicle-contexts .chip.selected")].map((el) => el.dataset.id);
}

function renderVehicleForm(saved) {
  const container = document.getElementById("vehicle-contexts");
  VEHICLE_CONTEXTS.forEach((c) => {
    const chip = document.createElement("div");
    chip.className = "chip";
    chip.dataset.id = c.id;
    setIconLabel(chip, c.icon, c.label);
    chip.setAttribute("role", "button");
    chip.tabIndex = 0;
    if ((saved ? saved.contexts : []).includes(c.id)) chip.classList.add("selected");
    chip.addEventListener("click", () => chip.classList.toggle("selected"));
    chip.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); chip.classList.toggle("selected"); }
    });
    container.appendChild(chip);
  });

  const catEl = document.getElementById("vehicle-add-category");
  VEHICLE_CATEGORY_ORDER.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = VEHICLE_CATEGORIES[c].label;
    catEl.appendChild(opt);
  });
}

function generateVehicle() {
  const inputs = { contexts: selectedVehicleContexts() };
  saveVehicleInputs(inputs);

  const base = buildVehicleChecklist(inputs);
  const removed = new Set(vstate.removedLabels.map((l) => l.toLowerCase()));
  currentVehicleItems = base
    .filter((i) => !removed.has(i.label.toLowerCase()))
    .map((i) => ({ ...i, checked: false, custom: false }));
  vstate.customItems.forEach((i) => {
    if (!removed.has(i.label.toLowerCase())) {
      currentVehicleItems.push({ ...i, checked: false, custom: true });
    }
  });

  document.getElementById("vehicle-result").hidden = false;
  renderVehicleChecklist();
  document.getElementById("vehicle-result").scrollIntoView({ behavior: "smooth" });
}

function renderVehicleChecklist() {
  const container = document.getElementById("vehicle-checklist");
  container.textContent = "";
  currentVehicleItems.sort((a, b) =>
    VEHICLE_CATEGORY_ORDER.indexOf(a.cat) - VEHICLE_CATEGORY_ORDER.indexOf(b.cat) ||
    a.label.localeCompare(b.label, "fr")
  );

  let visible = 0;
  VEHICLE_CATEGORY_ORDER.forEach((cat) => {
    const items = currentVehicleItems.filter((i) => i.cat === cat);
    if (items.length === 0) return;
    visible += items.length;

    const block = document.createElement("div");
    block.className = "category";

    const h = document.createElement("h3");
    setIconLabel(h, VEHICLE_CATEGORIES[cat].icon, VEHICLE_CATEGORIES[cat].label);
    block.appendChild(h);

    items.forEach((item) => block.appendChild(renderVehicleItemRow(item)));
    container.appendChild(block);
  });

  document.getElementById("vehicle-no-result").hidden = visible > 0;
  updateVehicleProgress();
}

function renderVehicleItemRow(item) {
  const row = document.createElement("div");
  row.className = "item-row" + (item.checked ? " checked" : "");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = item.checked;
  checkbox.id = "v-item-" + slug(item.label);

  const label = document.createElement("label");
  label.className = "item-label";
  label.htmlFor = checkbox.id;
  label.textContent = item.label;
  if (item.note) {
    const note = document.createElement("span");
    note.className = "note";
    note.textContent = ` — ${item.note}`;
    label.appendChild(note);
  }

  const remove = document.createElement("button");
  remove.className = "item-remove";
  remove.type = "button";
  remove.title = item.custom ? "Supprimer définitivement" : "Retirer de cette liste";
  remove.innerHTML = icon("x");
  remove.setAttribute("aria-label", `Retirer ${item.label}`);
  remove.addEventListener("click", () => removeVehicleItem(item));

  checkbox.addEventListener("change", () => {
    item.checked = checkbox.checked;
    row.classList.toggle("checked", item.checked);
    updateVehicleProgress();
  });

  row.append(checkbox, label, remove);
  return row;
}

function updateVehicleProgress() {
  const total = currentVehicleItems.length;
  const done = currentVehicleItems.filter((i) => i.checked).length;
  document.getElementById("vehicle-progress-count").textContent = `${done}/${total} coché${done > 1 ? "s" : ""}`;
  document.getElementById("vehicle-progress-fill").style.width = total ? `${(done / total) * 100}%` : "0%";
  document.getElementById("vehicle-progress-message").hidden = !(total > 0 && done === total);
}

function removeVehicleItem(item) {
  currentVehicleItems = currentVehicleItems.filter((i) => i !== item);
  if (!item.custom) {
    vstate.removedLabels.push(item.label);
    saveVehicleState();
  } else {
    vstate.customItems = vstate.customItems.filter((i) => i.label !== item.label);
    saveVehicleState();
  }
  renderVehicleChecklist();
}

function addVehicleCustomItem() {
  const labelInput = document.getElementById("vehicle-add-label");
  const label = labelInput.value.trim();
  if (!label) {
    labelInput.focus();
    return;
  }
  if (currentVehicleItems.some((i) => i.label.toLowerCase() === label.toLowerCase())) {
    alert("Cet objet est déjà dans la liste véhicule.");
    return;
  }
  const item = { cat: document.getElementById("vehicle-add-category").value, label };
  currentVehicleItems.push({ ...item, checked: false, custom: true });
  vstate.customItems.push(item);
  saveVehicleState();
  labelInput.value = "";
  renderVehicleChecklist();
}

function restoreVehicleDefaults() {
  if (!confirm("Rétablir la liste véhicule par défaut ? Vos ajouts et retraits personnalisés seront effacés.")) return;
  vstate.removedLabels = [];
  vstate.customItems = [];
  saveVehicleState();
  generateVehicle();
}

function copyVehicleList() {
  const lines = [];
  VEHICLE_CATEGORY_ORDER.forEach((cat) => {
    const items = currentVehicleItems.filter((i) => i.cat === cat);
    if (!items.length) return;
    lines.push(VEHICLE_CATEGORIES[cat].label);
    items.forEach((i) => lines.push(`  [${i.checked ? "x" : " "}] ${i.label}`));
    lines.push("");
  });
  navigator.clipboard.writeText(lines.join("\n")).then(
    () => alert("Liste véhicule copiée dans le presse-papiers."),
    () => alert("Copie impossible dans ce navigateur.")
  );
}

/* ===== Initialisation ===== */
document.addEventListener("DOMContentLoaded", () => {
  const saved = loadState();
  renderForm(saved);

  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b === btn));
      ["checklist", "food", "vehicle"].forEach((name) => {
        document.getElementById("tab-" + name).hidden = btn.dataset.tab !== name;
      });
    });
  });

  const savedFood = loadFoodInputs();
  renderEquipment(savedFood ? savedFood.equipment : []);
  if (savedFood) {
    document.getElementById("nb-people").value = savedFood.people;
    document.getElementById("nb-pdj").value = savedFood.meals.pdj;
    document.getElementById("nb-midi").value = savedFood.meals.midi;
    document.getElementById("nb-soir").value = savedFood.meals.soir;
  }

  document.getElementById("generate").addEventListener("click", generate);
  document.getElementById("generate-food").addEventListener("click", generateFood);

  const savedVehicle = loadVehicleState();
  renderVehicleForm(savedVehicle);
  document.getElementById("generate-vehicle").addEventListener("click", generateVehicle);
  document.getElementById("vehicle-add-item").addEventListener("click", addVehicleCustomItem);
  document.getElementById("vehicle-add-label").addEventListener("keydown", (e) => {
    if (e.key === "Enter") addVehicleCustomItem();
  });
  document.getElementById("restore-vehicle-defaults").addEventListener("click", restoreVehicleDefaults);
  document.getElementById("copy-vehicle").addEventListener("click", copyVehicleList);
  document.getElementById("print-vehicle").addEventListener("click", () => window.print());

  document.getElementById("filter-search").addEventListener("input", (e) => {
    checklistFilter.query = e.target.value.trim();
    if (!document.getElementById("checklist-section").hidden) renderChecklist();
  });
  document.getElementById("add-item").addEventListener("click", addCustomItem);
  document.getElementById("add-label").addEventListener("keydown", (e) => {
    if (e.key === "Enter") addCustomItem();
  });
  document.getElementById("restore-defaults").addEventListener("click", restoreDefaults);
  document.getElementById("copy-list").addEventListener("click", copyList);
  document.getElementById("print").addEventListener("click", () => window.print());
  document.getElementById("copy-shopping").addEventListener("click", copyShoppingList);
  document.getElementById("print-food").addEventListener("click", () => window.print());
  document.getElementById("new-trip").addEventListener("click", () => {
    document.getElementById("checklist-section").hidden = true;
    document.getElementById("form-section").scrollIntoView({ behavior: "smooth" });
  });

  if (saved && (saved.activities || []).length > 0) generate();
  if (savedVehicle) generateVehicle();

  /* Installation PWA : service worker enregistré uniquement en HTTPS ou en local */
  if ("serviceWorker" in navigator &&
      (location.protocol === "https:" || ["localhost", "127.0.0.1"].includes(location.hostname))) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
});
