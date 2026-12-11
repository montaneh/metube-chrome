// Only rewrite YouTube's own navigation labels. Keep links and their listeners intact.
const MeTubeNavigation = (() => {
  const roots = "ytd-guide-renderer, ytd-mini-guide-renderer, ytd-multi-page-menu-renderer";
  const entries = [
    "ytd-guide-entry-renderer", "ytd-mini-guide-entry-renderer",
    "#guide-section-title", "#footer a", "ytd-active-account-header-renderer #manage-account",
    "ytd-compact-link-renderer"
  ].join(", ");
  const originals = new Map();
  const watched = new Set();
  const observer = new MutationObserver(refresh);

  function rename(value) {
    return value.replace(/\b(YouTube|Your|You)\b(?!\.\w)/gi, word => {
      if (word.toLowerCase() === "youtube") return "MeTube";
      const replacement = word.length === 4 ? "My" : "Me";
      return word[0] === "y" ? replacement.toLowerCase() : replacement;
    });
  }

  function update(node, attribute = null) {
    const value = attribute ? node.getAttribute(attribute) : node.data;
    if (!value) return;
    const next = rename(value);
    if (value === next) return;
    if (!originals.has(node)) originals.set(node, new Map());
    originals.get(node).set(attribute, { value, next });
    if (attribute) node.setAttribute(attribute, next);
    else node.data = next;
  }

  function updateEntry(entry) {
    if (entry.closest("ytd-account-item-renderer, ytd-account-section-list-renderer, ytd-guide-subscriptions-section-renderer")) return;
    const link = entry.querySelector("a[href]");
    const path = (link?.getAttribute("href") || "").replace(/^https?:\/\/(?:www\.|m\.)?youtube\.com/i, "");
    // Subscriptions can have arbitrary names, including the same words as a menu item.
    if (entry.matches("ytd-guide-entry-renderer, ytd-mini-guide-entry-renderer") &&
        /^\/(?:@|channel\/|user\/|c\/)/.test(path) &&
        !(entry.closest("ytd-guide-collapsible-section-entry-renderer") &&
          /^(Your|My) channel$/i.test((link.querySelector(".title") || link).textContent.trim()))) return;
    if (path.startsWith("/playlist?") && !/^\/playlist\?list=(LL|WL)(&|$)/.test(path)) return;

    const walker = document.createTreeWalker(entry, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const text = walker.currentNode;
      if (text.parentElement.closest("svg, script, style, [contenteditable], yt-icon, #avatar")) continue;
      update(text);
    }
    for (const el of [entry, ...entry.querySelectorAll("[title], [aria-label]")]) {
      update(el, "title");
      update(el, "aria-label");
    }
  }

  function refresh() {
    observer.disconnect();
    for (const [node, edits] of originals) {
      const parent = node.nodeType === Node.TEXT_NODE ? node.parentElement : node;
      if (watched.size && node.isConnected && parent?.closest(roots)) continue;
      for (const [attr, { value, next }] of edits) {
        // YouTube may have reused a row or changed languages in the meantime.
        if (attr && node.getAttribute(attr) === next) node.setAttribute(attr, value);
        if (!attr && node.data === next) node.data = value;
      }
      originals.delete(node);
    }
    for (const root of watched) {
      root.querySelectorAll(entries).forEach(updateEntry);
      observer.observe(root, {
        subtree: true, childList: true, characterData: true,
        attributeFilter: ["title", "aria-label", "href"]
      });
    }
  }

  function sync(enabled) {
    const current = enabled ? document.querySelectorAll(roots) : [];
    if (current.length === watched.size && Array.from(current).every(root => watched.has(root))) return;
    watched.clear();
    current.forEach(root => watched.add(root));
    refresh();
  }

  return { sync };
})();
