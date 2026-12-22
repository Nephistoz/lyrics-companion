// settingsStore.js — display settings, persisted in chrome.storage.local.
//
// Shared-core module: panel styling, the vocab popup, and (someday) the
// companion app all read the same settings object. content.js connects
// onChange() to Panel.applySettings().

const SettingsStore = (() => {
  const KEY = "settings";

  const DEFAULTS = {
    theme: "aurora", // aurora | lilac | dark (Night) | light (Paper) — see themes.js
    accent: "#42C892", // any hex; swatches + a free color picker
    opacity: 0.92, // panel background alpha, 0.55..1
    font: "grotesk", // grotesk | system | serif | mono
    size: "m", // s | m | l | xl
    spacing: "cozy", // compact | cozy | airy (gap between lines)
    align: "left", // left | center
    highlight: "caret", // caret | glow | spotlight | classic
    scanlines: true, // terminal themes: faint scanlines on the screen ("Clean glass" turns them off)
    showTranslations: false, // Spanish line under each English line
    blurUpcoming: false, // self-test mode: blur lines not sung yet
    panel: null, // {x, y, w, h} once moved/resized; null = default spot
    themeIntro: 1, // which one-time theme switch this profile has had (see get)
  };

  let cached = null;
  const listeners = [];

  async function get() {
    if (!cached) {
      const data = await chrome.storage.local.get(KEY);
      const stored = data[KEY] || {};
      cached = { ...DEFAULTS, ...stored };
      // One-time move to the new default theme (Dec 2026): saved settings
      // from before it still say Night, the old default. Anyone on Night then
      // gets Terminal Aurora once; picking Night again afterwards sticks.
      if (data[KEY] && !stored.themeIntro) {
        if (cached.theme === "dark") {
          Object.assign(cached, { theme: "aurora", accent: DEFAULTS.accent });
          if (cached.highlight === "glow") cached.highlight = "caret";
        }
        cached.themeIntro = 1;
        await chrome.storage.local.set({ [KEY]: cached });
      }
    }
    return { ...cached };
  }

  async function set(patch) {
    const next = { ...(await get()), ...patch };
    cached = next;
    await chrome.storage.local.set({ [KEY]: next });
    for (const fn of listeners) fn({ ...next });
  }

  function onChange(fn) {
    listeners.push(fn);
  }

  return { get, set, onChange, DEFAULTS };
})();
