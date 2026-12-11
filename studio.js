// Studio mixes creator content and UI inside the same views. Only edit known UI
// nodes in place, never an editor, input value, title of a video or channel name.
const MeTubeStudio = (() => {
  const labels = [
    "ytcp-navigation-drawer #entity-type", "ytcp-navigation-drawer [role=menuitem]",
    "ytcp-omnisearch label", "ytcp-omnisearch #placeholder",
    "ytcp-channel-editing-profile-tab :is(.description, .section-description, [class*='SectionDescription'])",
    ".ytcpBannerUploadDescription", ".ytcpChannelEditingChannelNameDescription",
    "ytcp-profile-image-upload .description", "ytcp-video-watermark-upload .description",
    "ytcp-channel-editing-section .section-description",
    "ytcp-channel-editing-section .section-title",
    "ytcd-post-snapshot-create-item .text", "ytcp-empty-state .description",
    "ytcp-empty-state .title", "ytcp-icon-tooltip #tooltip", "ytcp-form-input-container #label"
  ].join(", ");
  const hints = [
    "input[placeholder]", "textarea[placeholder]", "ytcp-omnisearch #query-input",
    "ytcp-icon-tooltip [aria-label]", "ytcp-channel-editing-section [role=switch]",
    "ytcp-channel-editing-section [role=textbox]", "ytcp-channel-editing-section #shelf-actions-menu",
    "ytcp-navigation-drawer [role=menuitem]", "[aria-placeholder]", "[data-placeholder]"
  ].join(", ");
  const ignore = "script, style, svg, textarea, [contenteditable], [role=textbox], #entity-name, #video-title, ytcp-video-row, ytcp-comment-thread";
  const attrs = ["placeholder", "aria-placeholder", "data-placeholder", "aria-label", "title"];
  const originals = new Map();
  const system = matchMedia("(prefers-color-scheme: dark)");
  let active = false;

  function edit(node, attr = null) {
    const value = attr ? node.getAttribute(attr) : node.data;
    if (!value || !/\byour?\b|[你您]/i.test(value)) return;
    const next = MeTubeLabels.rename(value);
    if (value === next) return;
    if (!originals.has(node)) originals.set(node, new Map());
    originals.get(node).set(attr, { value, next });
    if (attr) node.setAttribute(attr, next);
    else node.data = next;
  }

  function updateText(node) {
    const parent = node.parentElement;
    if (parent?.closest(labels) && !parent.closest(ignore)) edit(node);
  }

  function editHints(el) {
    for (const attr of attrs) {
      // An input's title can be the creator's current value.
      if ((attr === "title" || attr === "aria-label") &&
          !el.closest("ytcp-omnisearch, ytcp-icon-tooltip, ytcp-channel-editing-section, ytcp-navigation-drawer")) continue;
      edit(el, attr);
    }
  }

  function scan(root) {
    if (root.nodeType === Node.TEXT_NODE) return updateText(root);
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    const sections = root.closest(labels) ? [root] : root.querySelectorAll(labels);
    for (const el of sections) {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) updateText(walker.currentNode);
    }
    if (root.matches(hints)) editHints(root);
    root.querySelectorAll(hints).forEach(editHints);
  }

  function restoreDetached() {
    for (const [node, edits] of originals) {
      if (active && node.isConnected) continue;
      for (const [attr, { value, next }] of edits) {
        if (attr && node.getAttribute(attr) === next) node.setAttribute(attr, value);
        if (!attr && node.data === next) node.data = value;
      }
      originals.delete(node);
    }
  }

  // The header can follow a Studio preference independent of the OS.
  function isDark(link) {
    for (let el = link; el; el = el.parentElement) {
      const rgb = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
      if (!rgb || rgb.length < 3 || Number(rgb[3] ?? 1) < 0.5) continue;
      return rgb[0] * 0.299 + rgb[1] * 0.587 + rgb[2] * 0.114 < 128;
    }
    return !!link.closest('[dark], [dark-theme], [theme="dark"]') || system.matches;
  }

  function sync(enabled, links) {
    if (enabled !== active) {
      active = enabled;
      if (active) scan(document.documentElement);
    }
    restoreDetached();
    if (!active) return;
    for (const link of links) {
      link.querySelector(".metube-wordmark")?.toggleAttribute("data-metube-dark", isDark(link));
    }
  }

  function observe(schedule) {
    const header = "html, body, ytcp-app, ytcp-entity-page, ytcp-header, ytcp-header header, ytcp-home-button, ytcp-home-button img";
    const logo = "ytcp-header, ytcp-home-button, a#home-button";
    new MutationObserver(records => {
      if (!active) return;
      for (const { type, target, addedNodes, removedNodes, attributeName } of records) {
        if (type === "characterData") {
          if (/\byour?\b|[你您]/i.test(target.data)) updateText(target);
        } else if (type === "attributes") {
          if (attrs.includes(attributeName) && target.matches(hints)) editHints(target);
          if (target.matches(header)) schedule();
        } else {
          if (removedNodes.length || target.matches(logo)) schedule();
          for (const node of addedNodes) {
            if (!node.isConnected) continue;
            scan(node);
            if (node.nodeType === Node.ELEMENT_NODE && (node.matches(logo) || node.querySelector(logo))) schedule();
          }
        }
      }
    }).observe(document.documentElement, {
      childList: true, subtree: true, characterData: true,
      attributeFilter: [...attrs, "dark", "dark-theme", "theme", "color-theme", "class", "style", "src"]
    });
    system.addEventListener("change", schedule);
    document.addEventListener("transitionend", event => {
      if (event.propertyName === "background-color" && event.target.matches(header)) schedule();
    });
  }

  return { observe, sync };
})();
