<p align="center">
  <img src="icons/icon128.png" width="96" height="96" alt="Tab Sleep icon">
</p>

<h1 align="center">Tab Sleep</h1>

<p align="center">
  <b>Put browser tabs to sleep by hand.</b><br>
  Right-click a tab to free its memory. Click the tab to wake it.
</p>

<p align="center">
  <img alt="Manifest V3" src="https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4?logo=googlechrome&logoColor=white">
  <img alt="Works in Brave" src="https://img.shields.io/badge/Brave-works-FB542B?logo=brave&logoColor=white">
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-brightgreen">
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-blue"></a>
</p>

<p align="center">
  <a href="https://sumonta056.github.io/tab-sleep/"><b>Website</b></a> ·
  <a href="https://sumonta056.github.io/tab-sleep/#demo"><b>Demo</b></a> ·
  <a href="#install"><b>Install</b></a>
</p>

<p align="center">
  <img src="docs/sleep-screen.png" alt="The sleep screen: a bedroom at night with a whiteboard that shows the site name and a Wake this tab button, a window with a city, a developer asleep in bed and a desk with a computer" width="100%">
</p>

## Contents

- [Why Tab Sleep](#why-tab-sleep)
- [Features](#features)
- [Install](#install)
- [Use](#use)
- [Check that a tab sleeps](#check-that-a-tab-sleeps)
- [How it works](#how-it-works)
- [Limits](#limits)
- [Privacy and permissions](#privacy-and-permissions)
- [Project files](#project-files)
- [License](#license)

## Why Tab Sleep

You keep many tabs open, but you do not use all of them. Each one uses memory. Browsers can sleep tabs automatically, but then the browser selects the tabs. With Tab Sleep, you select them.

## Features

- **Sleep from the tab menu.** Right-click any tab, also in the vertical tab list. You do not need to open it.
- **Sleep from the page or the keyboard.** Use the page menu or a shortcut for the current tab.
- **Sleep many tabs.** Select tabs, then sleep them together. Tabs that play sound stay awake.
- **A sleep screen.** The tab on your screen shows a bedroom at night. A whiteboard shows the name of the site and a **Wake this tab** button. A click anywhere wakes the tab.
- **A moon badge.** The site icon stays, with a small moon on it, so you still recognize each tab in your list.
- **Nothing automatic.** A tab sleeps only when you tell it to.

## Install

Tab Sleep is not in the Chrome Web Store yet. Load it from a folder:

1. [Download the ZIP](https://github.com/Sumonta056/tab-sleep/archive/refs/heads/main.zip) and unzip it in a folder that you keep. Or clone the repository:

   ```sh
   git clone https://github.com/Sumonta056/tab-sleep.git
   ```

2. Open `chrome://extensions` in Chrome, or `brave://extensions` in Brave.
3. Turn on **Developer mode**.
4. Click **Load unpacked** and select the folder that contains `manifest.json`.

**Before you update or remove Tab Sleep, wake your sleeping tabs.** The browser can close an open sleep screen when the extension reloads.

## Use

| Action | Result |
| --- | --- |
| Right-click a tab or a page, then **Sleep tab** | The tab sleeps |
| `Option+Shift+S` (macOS) or `Alt+Shift+S` (Windows, Linux) | The current tab sleeps |
| Select tabs with `Cmd` or `Ctrl` and click, then sleep one of them | All selected tabs sleep |
| Click a tab that sleeps | The tab wakes |

To change the shortcut, open `chrome://extensions/shortcuts` or `brave://extensions/shortcuts`.

## Check that a tab sleeps

1. Look at the tab icon. A dashed ring shows that the browser removed the page from memory.
2. Hold the pointer on the tab. The card shows the memory that the browser released.
3. Open `chrome://discards` or `brave://discards`. The **Loading State** of a tab that sleeps is `unloaded`.

In a test in Chrome 156, a page that used about 390 MB fell to about 150 MB. Your result depends on the site.

## How it works

**A tab in the background:** Tab Sleep calls [`chrome.tabs.discard()`](https://developer.chrome.com/docs/extensions/reference/api/tabs#method-discard). The browser removes the page from memory but keeps the tab. The page loads again when you click the tab.

**The tab on your screen:** the browser cannot discard an active tab. So Tab Sleep replaces the page with its own sleep screen. When you go to a different tab, Tab Sleep discards the sleep screen too.

When Tab Sleep cannot read the address of the tab on your screen, it moves to an awake tab and then discards the first one. This occurs on internal browser pages, for example.

## Limits

- A page loads again when it wakes, so you can lose text in a form.
- The browser can keep a page in memory while its sleep screen is on your screen. Go to a different tab to release it.

## Privacy and permissions

Tab Sleep has no server, no account and no tracking. The developer receives no data.

| Permission | Why it is needed |
| --- | --- |
| `contextMenus` | Add **Sleep tab** to the menus |
| `activeTab` | Read the title and address of a tab, only when you use Tab Sleep on it |
| `favicon` | Show the site icon that the browser already saved |

- Chrome shows one warning at install: "Read the icons of the websites that you visit". It comes from the `favicon` permission. Tab Sleep uses the icons only on your computer.
- The sleep screen keeps the title and address of the site in its own address. They can show in your browser history.

## Project files

Tab Sleep is plain JavaScript. It has no dependencies and no build step.

```
manifest.json    Manifest V3 settings, permissions and shortcut
background.js    Menu, shortcut and sleep logic
sleep.html       Sleep screen
sleep.css        Sleep screen page style
scene.css        Whiteboard and room layout (docs/ has a copy)
room.svg         Drawing of the room and its movement (docs/ has a copy)
sleep.js         Wakes the site and shows its title and the moon badge
icons/           Extension icons
docs/            Website (GitHub Pages)
```

Found a problem? [Open an issue](https://github.com/Sumonta056/tab-sleep/issues).

## License

[MIT](LICENSE) © 2026 Sumonta Saha Mridul
