// Shared by the settings panel, toolbar worker and YouTube content script.
const MeTubeTheme = (() => {
  const presets = [
    ["swatchEmerald", "#27d980"], ["swatchLake", "#18bce5"], ["swatchOcean", "#477aff"],
    ["swatchViolet", "#a57aff"], ["swatchBerry", "#fc639c"], ["swatchOrange", "#ff9238"]
  ];
  const defaults = {
    metubeEnabled: true,
    metubeColor: presets[0][1],
    metubeButtonInteractions: false
  };

  function normalize(value) {
    return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value)
      ? value.toLowerCase() : defaults.metubeColor;
  }

  function channels(color) {
    return color.slice(1).match(/../g).map(pair => parseInt(pair, 16));
  }

  function mix(color, target, amount) {
    const base = channels(color);
    return "#" + channels(target).map((end, i) =>
      Math.round(base[i] + (end - base[i]) * amount).toString(16).padStart(2, "0")
    ).join("");
  }

  function luminance(color) {
    return channels(color).reduce((sum, channel, i) => {
      const c = channel / 255;
      const linear = c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      return sum + linear * [0.2126, 0.7152, 0.0722][i];
    }, 0);
  }

  function readable(color, surface, target) {
    const bg = luminance(surface) + 0.05;
    for (let step = 0; step < 20; step++) {
      const candidate = mix(color, target, step / 20);
      const fg = luminance(candidate) + 0.05;
      if (Math.max(fg / bg, bg / fg) >= 4.5) return candidate;
    }
    return target;
  }

  function palette(value) {
    const accent = normalize(value);
    const brightness = luminance(accent);
    const ink = brightness > 0.179 ? "#000000" : "#ffffff";
    const start = accent;
    const end = mix(accent, "#ffffff", 0.42);
    const lightCard = mix("#ffffff", accent, 0.13);
    const darkCard = mix("#0f0f0f", accent, 0.18);
    return {
      accent, ink, start, end,
      badge: "linear-gradient(135deg, " + start + ", " + end + ")",
      "card-bg-light": lightCard,
      "card-bg-dark": darkCard,
      "card-title-light": mix(accent, "#000000", 0.76),
      "card-title-dark": mix(accent, "#ffffff", 0.78),
      "card-meta-light": readable(mix(accent, "#000000", 0.28), lightCard, "#000000"),
      "card-meta-dark": readable(mix(accent, "#ffffff", 0.35), darkCard, "#ffffff"),
      "label-light": readable(accent, "#ffffff", "#000000"),
      "label-dark": readable(accent, "#171a19", "#ffffff")
    };
  }

  function apply(value) {
    const colors = palette(value);
    for (const [key, color] of Object.entries(colors)) {
      document.documentElement.style.setProperty("--metube-" + key, color);
    }
    return colors;
  }

  function iconUrl({ start, end, ink }) {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">' +
      '<linearGradient id="g" x2="1" y2="1"><stop stop-color="' + start +
      '"/><stop offset="1" stop-color="' + end + '"/></linearGradient>' +
      '<rect y="6" width="32" height="20" rx="5.6" fill="url(#g)"/>' +
      '<path d="M13 10.5v11l9-5.5z" fill="' + ink + '"/></svg>';
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }

  return { presets, defaults, normalize, palette, apply, iconUrl };
})();
