importScripts("palette.js");

function drawBadge(size, colors) {
  const canvas = new OffscreenCanvas(size, size);
  const ctx = canvas.getContext("2d");
  ctx.scale(size / 32, size / 32);
  const gradient = ctx.createLinearGradient(0, 6, 32, 26);
  gradient.addColorStop(0, colors.start);
  gradient.addColorStop(1, colors.end);
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.roundRect(0, 6, 32, 20, 5.6);
  ctx.fill();
  ctx.fillStyle = colors.ink;
  ctx.beginPath();
  ctx.moveTo(13, 10.5);
  ctx.lineTo(13, 21.5);
  ctx.lineTo(22, 16);
  ctx.closePath();
  ctx.fill();
  return ctx.getImageData(0, 0, size, size);
}

function updateToolbar(value) {
  const colors = MeTubeTheme.palette(value);
  const imageData = {};
  for (const size of [16, 20, 24, 32, 40, 48]) {
    imageData[size] = drawBadge(size, colors);
  }
  return chrome.action.setIcon({ imageData });
}

async function restoreToolbar() {
  const { metubeColor } = await chrome.storage.local.get(MeTubeTheme.defaults);
  await updateToolbar(metubeColor);
}

chrome.runtime.onInstalled.addListener(restoreToolbar);
chrome.runtime.onStartup.addListener(restoreToolbar);
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.metubeColor) {
    updateToolbar(changes.metubeColor.newValue);
  }
});
