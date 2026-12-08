"use strict";

const STORAGE_KEY = "sacpret.v1";

const state = {
  removedLabels: [],
  customItems: [],
};

let currentItems = [];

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
    chip.textContent = `${a.icon} ${a.label}`;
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
    chip.textContent = w.label;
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
    opt.textContent = `${CATEGORIES[c].icon} ${CATEGORIES[c].label}`;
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
  document.getElementById("checklist-title").textContent = `2 · Check-list — ${names}`;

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

  CATEGORY_ORDER.forEach((cat) => {
    const items = currentItems.filter((i) => i.cat === cat);
    if (items.length === 0) return;

    const block = document.createElement("div");
    block.className = "category";

    const h = document.createElement("h3");
    h.textContent = `${CATEGORIES[cat].icon} ${CATEGORIES[cat].label}`;
    block.appendChild(h);

    items.forEach((item) => block.appendChild(renderItemRow(item)));
    container.appendChild(block);
  });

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
  remove.textContent = "✕";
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
    lines.push(`${CATEGORIES[cat].icon} ${CATEGORIES[cat].label}`);
    items.forEach((i) => lines.push(`  [${i.checked ? "x" : " "}] ${i.label}`));
    lines.push("");
  });
  navigator.clipboard.writeText(lines.join("\n")).then(
    () => alert("Check-list copiée dans le presse-papiers."),
    () => alert("Copie impossible dans ce navigateur.")
  );
}

/* ===== Initialisation ===== */
document.addEventListener("DOMContentLoaded", () => {
  const saved = loadState();
  renderForm(saved);

  document.getElementById("generate").addEventListener("click", generate);
  document.getElementById("add-item").addEventListener("click", addCustomItem);
  document.getElementById("add-label").addEventListener("keydown", (e) => {
    if (e.key === "Enter") addCustomItem();
  });
  document.getElementById("restore-defaults").addEventListener("click", restoreDefaults);
  document.getElementById("copy-list").addEventListener("click", copyList);
  document.getElementById("print").addEventListener("click", () => window.print());
  document.getElementById("new-trip").addEventListener("click", () => {
    document.getElementById("checklist-section").hidden = true;
    document.getElementById("form-section").scrollIntoView({ behavior: "smooth" });
  });

  if (saved && (saved.activities || []).length > 0) generate();
});
