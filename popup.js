const message = key => chrome.i18n.getMessage(key);
const language = chrome.i18n.getUILanguage();
document.documentElement.lang = language.startsWith("zh") ? language : "en";
for (const el of document.querySelectorAll("[data-i18n]")) {
  el.textContent = message(el.dataset.i18n);
}
for (const el of document.querySelectorAll("[data-i18n-label]")) {
  el.setAttribute("aria-label", message(el.dataset.i18nLabel));
}
const guide = document.querySelector("details");
const chinese = guide.querySelector('[data-i18n="guideZh"]');
if (/^zh-(TW|HK|Hant)/i.test(language)) chinese.lang = "zh-Hant";
if (!language.startsWith("zh")) guide.append(chinese);

const toggle = document.querySelector("#enabled");
const interactions = document.querySelector("#interactions");
const picker = document.querySelector("#picker");
const hex = document.querySelector("#hex");
const swatches = document.querySelector("#swatches");
const feedback = document.querySelector("#feedback");
const hint = feedback.textContent;
const storage = globalThis.chrome?.storage?.local;
let savedColor = MeTubeTheme.defaults.metubeColor;

function renderColor(value) {
  const color = MeTubeTheme.normalize(value);
  MeTubeTheme.apply(color);
  picker.value = color;
  hex.value = color.toUpperCase();
  const choice = MeTubeTheme.presets.find(([, code]) => code === color);
  document.querySelector("#selection").textContent = choice ? message(choice[0]) : message("custom");
  for (const button of swatches.children) {
    button.setAttribute("aria-pressed", String(button.value === color));
  }
}

function renderToggle(enabled) {
  toggle.checked = enabled;
  interactions.disabled = !enabled;
  document.querySelector("#status").textContent = message(enabled ? "enabled" : "disabled");
}

async function save(change) {
  feedback.textContent = hint;
  try {
    await storage?.set(change);
    if (change.metubeColor) savedColor = change.metubeColor;
  } catch {
    feedback.textContent = message("saveError");
    renderColor(savedColor);
    if ("metubeEnabled" in change) renderToggle(!change.metubeEnabled);
    if ("metubeButtonInteractions" in change) interactions.checked = !change.metubeButtonInteractions;
  }
}

function selectColor(color) {
  renderColor(color);
  save({ metubeColor: picker.value });
}

for (const [key, color] of MeTubeTheme.presets) {
  const name = message(key);
  const button = document.createElement("button");
  button.type = "button";
  button.title = name;
  button.setAttribute("aria-label", name);
  button.style.setProperty("--swatch", color);
  button.value = color;
  button.addEventListener("click", () => selectColor(color));
  swatches.append(button);
}

toggle.addEventListener("change", () => {
  renderToggle(toggle.checked);
  save({ metubeEnabled: toggle.checked });
});
interactions.addEventListener("change", () => {
  save({ metubeButtonInteractions: interactions.checked });
});
picker.addEventListener("input", () => selectColor(picker.value));
picker.addEventListener("change", () => {
  if (picker.value !== savedColor) selectColor(picker.value);
});
function commitHex() {
  const value = hex.value.trim().replace(/^#/, "");
  if (/^[0-9a-f]{6}$/i.test(value)) selectColor("#" + value);
  else {
    renderColor(savedColor);
    feedback.textContent = message("hexError");
  }
}
hex.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    event.preventDefault();
    commitHex();
  }
  if (event.key === "Escape") renderColor(savedColor);
});
hex.addEventListener("blur", () => {
  if (hex.value.toLowerCase() !== picker.value) commitHex();
});

async function init() {
  const prefs = storage ? await storage.get(MeTubeTheme.defaults) : MeTubeTheme.defaults;
  savedColor = MeTubeTheme.normalize(prefs.metubeColor);
  interactions.checked = prefs.metubeButtonInteractions === true;
  renderToggle(prefs.metubeEnabled !== false);
  renderColor(savedColor);
}
init();
