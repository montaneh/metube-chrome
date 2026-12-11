(() => {
  const studio = typeof MeTubeStudio !== "undefined" ? MeTubeStudio : null;
  const LOGO_SELECTORS = studio ? ["ytcp-home-button a#home-button", "ytcp-header a#home-button"] : [
    "ytd-topbar-logo-renderer a#logo",
    "ytm-mobile-topbar-renderer a.mobile-topbar-logo",
    "a#logo"
  ];
  const originalLabels = new WeakMap();
  const settings = { ...MeTubeTheme.defaults };
  const originalIcons = new Map();
  const favicon = document.createElement("link");
  const headObserver = new MutationObserver(syncFavicon);
  let iconUrl = "";

  let enabled = false;
  let scheduled = false;

  function syncFavicon() {
    const head = document.head;
    if (!head || !enabled) return;
    // Chrome chooses between several sizes. Suspend only tab icons, not touch icons.
    for (const link of head.querySelectorAll('link[rel~="icon" i]')) {
      if (link === favicon) continue;
      originalIcons.set(link, link.rel);
      link.rel = "metube-inactive-icon";
    }
    for (const link of originalIcons.keys()) {
      if (!link.isConnected) originalIcons.delete(link);
    }
    if (favicon.type !== "image/svg+xml") favicon.type = "image/svg+xml";
    if (favicon.rel !== "icon") favicon.rel = "icon";
    if (favicon.getAttribute("href") !== iconUrl) favicon.href = iconUrl;
    if (favicon.parentNode !== head) head.append(favicon);
  }

  function applySettings() {
    if (!document.documentElement || !document.head) return;
    enabled = settings.metubeEnabled !== false;
    document.documentElement.toggleAttribute("data-metube-theme", enabled);
    document.documentElement.toggleAttribute(
      "data-metube-buttons", enabled && settings.metubeButtonInteractions === true
    );
    headObserver.disconnect();
    if (enabled) {
      iconUrl = MeTubeTheme.iconUrl(MeTubeTheme.apply(settings.metubeColor));
      syncFavicon();
      headObserver.observe(document.head, {
        childList: true, subtree: true, attributeFilter: ["href", "rel", "type"]
      });
    } else {
      for (const [link, rel] of originalIcons) {
        if (link.rel === "metube-inactive-icon") link.rel = rel;
      }
      originalIcons.clear();
      favicon.remove();
    }
    updateInterface();
  }

  function buildWordmark() {
    const wordmark = document.createElement("span");
    wordmark.className = "metube-wordmark";
    wordmark.setAttribute("aria-hidden", "true");

    const badge = document.createElement("span");
    badge.className = "metube-badge";

    const play = document.createElement("span");
    play.className = "metube-play";

    const text = document.createElement("span");
    text.className = "metube-text";
    const tube = document.createElement("span");
    tube.className = "metube-tube";
    tube.textContent = studio ? "tudio" : "Tube";
    text.append(studio ? "S" : "Me", tube);

    badge.append(play);
    wordmark.append(badge, text);
    return wordmark;
  }

  function updateLogo(link) {
    if (!(link instanceof HTMLElement)) return;

    let wordmark = link.querySelector(":scope > .metube-wordmark");
    const original = originalLabels.get(link);
    if (enabled && wordmark && original && link.dataset.metubeActive === "true") return;
    if (!enabled) {
      if (!original) return;
      wordmark?.remove();
      link.removeAttribute("data-metube-active");
      for (const [name, value] of original) {
        if (value === null) link.removeAttribute(name);
        else link.setAttribute(name, value);
      }
      originalLabels.delete(link);
      return;
    }

    if (!original) {
      originalLabels.set(link, [
        ["aria-label", link.getAttribute("aria-label")],
        ["title", link.getAttribute("title")]
      ]);
    }
    if (!wordmark) {
      wordmark = buildWordmark();
      link.append(wordmark);
    }

    link.setAttribute("data-metube-active", "true");
    const dashboard = studio && link.querySelector("img")?.alt;
    link.setAttribute("aria-label", studio
      ? (dashboard || "MeTube Studio dashboard").replace(/YouTube/i, "MeTube")
      : "MeTube Home");
    link.setAttribute("title", studio ? "MeTube Studio" : "MeTube");
  }

  function updateInterface() {
    const links = new Set();
    for (const selector of LOGO_SELECTORS) {
      document.querySelectorAll(selector).forEach((link) => links.add(link));
    }
    links.forEach(updateLogo);
    if (studio) studio.sync(enabled, links);
    else MeTubeNavigation.sync(enabled);
  }

  function scheduleUpdate() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      updateInterface();
    });
  }

  function startObserver() {
    const root = document.documentElement;
    if (!root) return;

    if (studio) studio.observe(scheduleUpdate);
    else new MutationObserver(scheduleUpdate).observe(root, {
      childList: true,
      subtree: true
    });

    document.addEventListener("yt-navigate-finish", () => {
      syncFavicon();
      scheduleUpdate();
    });
    chrome.storage.local.get(MeTubeTheme.defaults, (result) => {
      Object.assign(settings, result);
      applySettings();
    });
  }

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local" || !Object.keys(settings).some(key => changes[key])) return;
    for (const key of Object.keys(settings)) {
      if (changes[key]) settings[key] = changes[key].newValue ?? MeTubeTheme.defaults[key];
    }
    applySettings();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startObserver, { once: true });
  } else {
    startObserver();
  }
})();
