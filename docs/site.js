const byId = (id) => document.getElementById(id);
const tabs = [
  { title: "Team documentation", host: "docs.example.com", color: "#5b8def", state: "awake" },
  { title: "Reading list", host: "blog.example.com", color: "#e8825a", state: "awake" },
  { title: "Video course", host: "learn.example.com", color: "#58b88f", state: "discarded" },
  { title: "Issue tracker", host: "issues.example.com", color: "#b58bea", state: "awake" },
];
let activeTab = tabs[0];
let menuTab = null;

function makeIcon(color) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><rect width="10" height="10" rx="2.5" fill="${color}"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function makeTabRow(tab) {
  const row = document.createElement("li");
  row.classList.toggle("active", tab === activeTab);
  row.classList.toggle("ring", tab.state === "discarded");

  const button = document.createElement("button");
  button.type = "button";
  button.className = "tab";
  if (tab === activeTab) button.setAttribute("aria-current", "true");
  const icon = document.createElement("span");
  icon.className = "favicon";
  icon.classList.toggle("badge", tab.state !== "awake");
  icon.style.background = tab.color;
  const label = document.createElement("span");
  label.textContent = tab.title;
  button.append(icon, label);
  button.addEventListener("click", () => openTab(tab));
  row.append(button);

  if (tab.state === "awake") {
    const sleepButton = document.createElement("button");
    sleepButton.type = "button";
    sleepButton.className = "moon-button";
    sleepButton.setAttribute("aria-label", `Sleep ${tab.title}`);
    sleepButton.innerHTML =
      '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z"/></svg>';
    sleepButton.addEventListener("click", () => sleepTab(tab));
    row.append(sleepButton);
    row.addEventListener("contextmenu", (event) => showMenu(event, tab));
  }
  return row;
}

function render(message) {
  byId("tabs").replaceChildren(...tabs.map(makeTabRow));
  const isAsleep = activeTab.state === "screen";
  const prefix = isAsleep ? "board" : "page";
  byId("page").hidden = isAsleep;
  byId("asleep").hidden = !isAsleep;
  byId(`${prefix}-title`).textContent = activeTab.title;
  byId(`${prefix}-host`).textContent = activeTab.host;
  document.querySelector(".name").classList.add("medium");
  byId("board-icon").src = makeIcon(activeTab.color);
  byId("screen-icon").src = makeIcon(activeTab.color);
  if (message) byId("status").textContent = message;
}

function sleepTab(tab) {
  hideMenu();
  if (tab === activeTab) {
    tab.state = "screen";
    render("The tab on your screen shows the sleep screen. Go to a different tab to free its memory.");
  } else {
    tab.state = "discarded";
    render(`${tab.title} sleeps now. The dashed ring shows that its memory is free.`);
  }
}

function openTab(tab) {
  hideMenu();
  if (tab === activeTab) return;
  const messages = [];
  if (activeTab.state === "screen") {
    activeTab.state = "discarded";
    messages.push(`${activeTab.title} now sleeps fully, and its memory is free.`);
  }
  if (tab.state === "discarded") {
    tab.state = "awake";
    messages.push(`${tab.title} is awake again.`);
  }
  activeTab = tab;
  render(messages.join(" "));
}

function showMenu(event, tab) {
  event.preventDefault();
  menuTab = tab;
  const menu = byId("menu");
  const frame = menu.parentElement.getBoundingClientRect();
  menu.style.left = `${event.clientX - frame.left}px`;
  menu.style.top = `${event.clientY - frame.top}px`;
  menu.hidden = false;
  menu.firstElementChild.focus();
}

function hideMenu() {
  byId("menu").hidden = true;
}

byId("menu").firstElementChild.addEventListener("click", () => sleepTab(menuTab));
byId("asleep").addEventListener("click", () => {
  activeTab.state = "awake";
  render(`${activeTab.title} is awake again.`);
});
document.addEventListener("click", (event) => {
  if (!event.target.closest("#menu")) hideMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") hideMenu();
});

render();
