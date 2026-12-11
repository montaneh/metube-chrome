// Shared by the settings panel and the isolated YouTube content script.
const MeTubeTheme = (() => {
  const presets = [
    ["翡翠", "#27d980"], ["湖蓝", "#18bce5"], ["海蓝", "#477aff"],
    ["紫罗兰", "#a57aff"], ["莓粉", "#fc639c"], ["橘橙", "#ff9238"]
  ];
  const defaults = { metubeEnabled: true, metubeColor: presets[0][1] };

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
    const ink = luminance(accent) > 0.179 ? "#000000" : "#ffffff";
    const emerald = accent === defaults.metubeColor;
    const start = emerald ? "#64efac" : mix(accent, "#ffffff", 0.24);
    const end = emerald ? "#1b925c" : mix(accent, "#000000", 0.22);
    const lightHover = mix(accent, "#ffffff", 0.78);
    const darkHover = mix("#111111", accent, 0.22);
    return {
      accent, ink, start, end,
      badge: "linear-gradient(135deg, " + start + ", " + end + ")",
      "accent-hover": mix(accent, ink === "#000000" ? "#ffffff" : "#000000", 0.12),
      "word-light": readable(accent, lightHover, "#000000"),
      "word-dark": readable(accent, darkHover, "#ffffff"),
      "tone-light": mix(accent, "#ffffff", 0.89),
      "tone-dark": mix("#111111", accent, 0.14),
      "hover-light": lightHover,
      "hover-dark": darkHover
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

  return { presets, defaults, normalize, apply, iconUrl };
})();
