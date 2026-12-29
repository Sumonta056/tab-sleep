const MAX_TAB_TITLE_LENGTH = 30;
const details = new URLSearchParams(location.hash.slice(1));
const title = details.get("title");
const icon = details.get("icon");
const url = URL.parse(details.get("url") ?? "");
const isWebPage = url?.protocol === "https:" || url?.protocol === "http:";

function shorten(text) {
  const characters = [...text];
  if (characters.length <= MAX_TAB_TITLE_LENGTH) return text;
  return `${characters.slice(0, MAX_TAB_TITLE_LENGTH).join("").trimEnd()}…`;
}

function wake() {
  if (isWebPage) location.replace(url.href);
}

async function followTabState() {
  const ownTab = await chrome.tabs.getCurrent();
  if (!ownTab.active) return chrome.tabs.discard(ownTab.id);
  if (document.wasDiscarded) return wake();
  chrome.tabs.onActivated.addListener(({ tabId }) => {
    if (tabId === ownTab.id) wake();
  });
}

if (title) {
  document.title = `${shorten(title)} 🌙`;
  document.getElementById("title").textContent = title;
}
if (isWebPage) {
  document.getElementById("host").textContent = url.host;
}
if (icon) {
  document.getElementById("tab-icon").href = icon;
  document.getElementById("screen-icon").setAttribute("href", icon);
}

document.getElementById("wake").addEventListener("click", wake);

followTabState().catch(console.warn);
