const SLEEP_PAGE = chrome.runtime.getURL("sleep.html");

function createMenu(contexts) {
  chrome.contextMenus.create({ id: "sleep-tab", title: "Sleep tab", contexts });
}

async function installMenu() {
  await chrome.contextMenus.removeAll();
  try {
    createMenu(["tab", "page"]);
  } catch {
    createMenu(["page"]);
  }
}

async function showSleepScreen(tab) {
  const details = new URLSearchParams({
    title: tab.title ?? "",
    url: tab.url,
    icon: tab.favIconUrl ?? "",
  });
  await chrome.tabs.update(tab.id, { url: `${SLEEP_PAGE}#${details}` });
}

async function moveToAwakeTab(windowId, sleepingIds) {
  const awakeTabs = await chrome.tabs.query({ windowId, discarded: false });
  const [nextTab] = awakeTabs
    .filter(({ id }) => !sleepingIds.includes(id))
    .sort((a, b) => b.lastAccessed - a.lastAccessed);
  if (nextTab) {
    await chrome.tabs.update(nextTab.id, { active: true });
  } else {
    await chrome.tabs.create({ windowId });
  }
}

async function sleepTab(tab, sleepingIds = [tab.id]) {
  if (tab.discarded || tab.url?.startsWith(SLEEP_PAGE)) return;
  if (tab.active) {
    if (/^https?:/.test(tab.url)) return showSleepScreen(tab);
    await moveToAwakeTab(tab.windowId, sleepingIds);
  }
  await chrome.tabs.discard(tab.id);
}

async function sleepMany(tabs) {
  const quietTabs = tabs.filter((tab) => !tab.audible);
  const ids = quietTabs.map(({ id }) => id);
  const results = await Promise.allSettled(
    quietTabs.map((tab) => sleepTab(tab, ids)),
  );
  for (const result of results) {
    if (result.status === "rejected") console.warn(result.reason);
  }
}

async function sleepTabOrSelection(tab) {
  const selected = await chrome.tabs.query({
    windowId: tab.windowId,
    highlighted: true,
  });
  const isInSelection = selected.some(({ id }) => id === tab.id);
  if (isInSelection && selected.length > 1) return sleepMany(selected);
  await sleepTab(tab);
}

async function discardHiddenSleepScreens() {
  const hiddenTabs = await chrome.tabs.query({
    active: false,
    discarded: false,
  });
  const sleepScreens = hiddenTabs.filter((tab) =>
    tab.url?.startsWith(SLEEP_PAGE),
  );
  await Promise.allSettled(
    sleepScreens.map((tab) => chrome.tabs.discard(tab.id)),
  );
}

chrome.runtime.onInstalled.addListener(installMenu);

chrome.tabs.onActivated.addListener(discardHiddenSleepScreens);

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (tab) return sleepTabOrSelection(tab);
});

chrome.commands.onCommand.addListener((command, tab) => {
  if (command === "sleep-tab" && tab) return sleepTabOrSelection(tab);
});
