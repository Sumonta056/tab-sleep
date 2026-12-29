const details = new URLSearchParams(location.hash.slice(1));
const title = details.get("title");
const url = URL.parse(details.get("url") ?? "");
const isWebPage = url?.protocol === "https:" || url?.protocol === "http:";

function getSiteIconUrl(size) {
  const iconUrl = new URL(chrome.runtime.getURL("/_favicon/"));
  iconUrl.searchParams.set("pageUrl", url.href);
  iconUrl.searchParams.set("size", size);
  return iconUrl.href;
}

function fillCircle(context, x, y, radius, color) {
  context.fillStyle = color;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fill();
}

async function showMoonBadge() {
  const siteIcon = new Image();
  siteIcon.src = getSiteIconUrl(64);
  await siteIcon.decode();
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const context = canvas.getContext("2d");
  context.drawImage(siteIcon, 0, 0, 64, 64);
  fillCircle(context, 45, 45, 17, "#1d2440");
  fillCircle(context, 45, 45, 12, "#f9e0a0");
  fillCircle(context, 50, 40, 10, "#1d2440");
  document.getElementById("tab-icon").href = canvas.toDataURL();
}

function wake() {
  if (isWebPage) location.replace(url.href);
}

async function discardWhenHidden() {
  const ownTab = await chrome.tabs.getCurrent();
  if (!ownTab.active) await chrome.tabs.discard(ownTab.id);
}

if (title) {
  document.title = title;
  document.getElementById("board-title").textContent = title;
  const name = document.querySelector(".name");
  name.classList.toggle("medium", title.length > 17);
  name.classList.toggle("long", title.length > 44);
}
if (isWebPage) {
  document.getElementById("board-host").textContent = url.host;
  document.getElementById("board-icon").src = getSiteIconUrl(64);
  document.getElementById("screen-icon").src = getSiteIconUrl(64);
  showMoonBadge().catch(console.warn);
}
document.getElementById("wake").addEventListener("click", wake);

discardWhenHidden().catch(console.warn);
