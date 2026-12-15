// themes.js — every color theme, in one place.
//
// Shared-core module: the lyrics panel (panel.js), the "Your words" popup
// (vocab.js) and the companion app all read these definitions, so a theme is
// added or tweaked here once instead of being mirrored by hand.
//
// Two families:
// - Plain themes (Night, Paper): the v2 design, a single glassy surface.
// - Terminal themes (Aurora, Lilac): a retro handheld look. A colored bezel
//   frames a dark "screen"; buttons become cream keycaps and labels use a
//   pixel mono. The retro look is chrome only: lyrics keep a clean font,
//   and every text color clears WCAG AA on the surface it sits on.

const Themes = (() => {
  const DEFS = {
    // Terminal Aurora (default): near-black green glass in a dark teal shell,
    // mint for "yours", lilac for Spanish. Contrast on the screen #0B191B:
    // ink 14.3:1, haze 8.5:1, mint 8.5:1, lilac 6.6:1.
    aurora: {
      name: "Terminal Aurora",
      terminal: true,
      rgb: "11, 25, 27", // screen #0B191B, at the user's opacity
      raised: "#132A2B",
      chip: "#DDE8E3",
      ink: "#DDE8E3",
      haze: "#9DB8B1",
      esInk: "#BC85F0", // Spanish lines get their own color
      esInkActive: "#D3B0F6",
      rule: "rgba(157, 184, 177, 0.16)",
      ruleStrong: "rgba(157, 184, 177, 0.30)",
      dots: "rgba(157, 184, 177, 0.45)",
      shadow: "0 24px 60px -12px rgba(0, 0, 0, 0.75), 0 2px 10px rgba(0, 0, 0, 0.35)",
      bezel: "#1E4A47",
      bezelHi: "#2C6460",
      bezelLo: "#123331",
      bezelInk: "#DDE8E3",
      rim: "#2C6460",
      key: "#DDE8E3",
      keyEdge: "#8FA9A2",
      keyInk: "#0B191B",
      cardEs: "#6E35B0", // Spanish on the cream word card (6.0:1)
      cardHaze: "#3E5752",
      meterOff: "rgba(188, 133, 240, 0.22)",
      accent: "#42C892",
      accents: [
        ["#42C892", "Mint"],
        ["#BC85F0", "Lilac"],
        ["#F5C451", "Marigold"],
        ["#FF7AA8", "Pink"],
      ],
    },
    // Terminal Lilac: lilac shell, indigo glass, sunset orange. Contrast on
    // the screen #1C1838: ink 14.3:1, haze 7.3:1, orange 6.8:1.
    lilac: {
      name: "Terminal Lilac",
      terminal: true,
      rgb: "28, 24, 56", // screen #1C1838
      raised: "#262147",
      chip: "#EFE6D2",
      ink: "#F3EBDD",
      haze: "#ADA4CF",
      esInk: "#ADA4CF",
      esInkActive: "#D9CFF0",
      rule: "rgba(173, 164, 207, 0.16)",
      ruleStrong: "rgba(173, 164, 207, 0.30)",
      dots: "rgba(173, 164, 207, 0.55)",
      shadow: "0 24px 60px -12px rgba(0, 0, 0, 0.75), 0 2px 10px rgba(0, 0, 0, 0.35)",
      bezel: "#A493CF",
      bezelHi: "#BFB1E3",
      bezelLo: "#7C6AAE",
      bezelInk: "#2A2346",
      rim: "#F6F1FA",
      key: "#EFE6D2",
      keyEdge: "#B6A98F",
      keyInk: "#2A2346",
      cardEs: "#9A4316", // burnt orange on cream (5.3:1)
      cardHaze: "#5B5180",
      meterOff: "rgba(173, 164, 207, 0.18)",
      accent: "#F08A4B",
      accents: [
        ["#F08A4B", "Orange"],
        ["#F5C451", "Marigold"],
        ["#7FD6B5", "Mint"],
        ["#FF7AA8", "Pink"],
      ],
    },
    dark: {
      name: "Night",
      rgb: "26, 23, 34", // Night #1A1722
      raised: "#231F2D",
      chip: "#3A3447",
      ink: "#F5F2FA",
      haze: "#A39DB2",
      rule: "rgba(245, 242, 250, 0.09)",
      ruleStrong: "rgba(245, 242, 250, 0.17)",
      shadow: "0 24px 60px -12px rgba(0, 0, 0, 0.65), 0 2px 10px rgba(0, 0, 0, 0.3)",
      accent: "#FFB454",
    },
    light: {
      name: "Paper",
      light: true,
      rgb: "248, 246, 251",
      raised: "#FFFFFF",
      chip: "#FFFFFF",
      ink: "#1D1926",
      haze: "#6B6478",
      rule: "rgba(29, 25, 38, 0.08)",
      ruleStrong: "rgba(29, 25, 38, 0.16)",
      shadow: "0 24px 60px -16px rgba(40, 30, 60, 0.3), 0 2px 8px rgba(40, 30, 60, 0.08)",
      accent: "#FFB454",
    },
  };

  // The v2 swatches, for the plain themes.
  const PLAIN_ACCENTS = [
    ["#FFB454", "Amber"],
    ["#FF6EC7", "Pink"],
    ["#4DD8FF", "Sky"],
    ["#A6F750", "Lime"],
    ["#FF5C5C", "Coral"],
  ];

  const DEFAULT = "aurora";
  const ORDER = ["aurora", "lilac", "dark", "light"];

  function get(id) {
    return DEFS[id] || DEFS[DEFAULT];
  }

  function accentsFor(id) {
    return get(id).accents || PLAIN_ACCENTS;
  }

  // Text on an accent-filled button: dark ink or white, whichever has more
  // WCAG contrast against it, so any custom accent stays legible.
  function onAccent(hex) {
    const n = parseInt(hex.slice(1), 16);
    const lin = (c) => {
      c /= 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    };
    const L = 0.2126 * lin(n >> 16) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
    const vsWhite = 1.05 / (L + 0.05);
    const vsInk = (L + 0.05) / 0.0595; // luminance of Night #1A1722 + 0.05
    return vsInk >= vsWhite ? "#1A1722" : "#FFFFFF";
  }

  // A slightly darker shade of the accent: the "skirt" under an accent keycap.
  function shade(hex, amount = 0.72) {
    const n = parseInt(hex.slice(1), 16);
    const ch = (v) => Math.round(v * amount).toString(16).padStart(2, "0");
    return `#${ch(n >> 16)}${ch((n >> 8) & 255)}${ch(n & 255)}`;
  }

  return { DEFS, DEFAULT, ORDER, PLAIN_ACCENTS, get, accentsFor, onAccent, shade };
})();
