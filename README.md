# Starter kit for QuickWeb

A small extension for [QuickWeb](https://github.com/Hugodonotexit/QuickWeb), and an example to copy for your own. It has one of each:

- **A toolbar button** that shows how many words the page has, and how long it takes to read
- **A right-click command**, "Count words", for selected text
- **A setting**: how fast you read

It reads a page only when you press its button, and doesn't use the internet. There is nothing to build.

## Try it

1. Download this repository and unpack it.
2. Open `chrome://extensions` in QuickWeb and turn on **Developer mode**.
3. Press **Load unpacked** and choose the folder.

After a change, press the round arrow on the extension's card.

## Make your own

1. Copy this repository. In `manifest.json`, change `name` and `description`, and draw your own `icons`.
2. In `quickweb.json`, put the name of your Zetalon account as `developer`, and change `category` and `about`.
3. Take out what you don't need, also from `permissions`: people see what an extension asks for.
4. Push it to a public GitHub repository and send its link at [dev.zetalon.com](https://dev.zetalon.com/), to have it in the [extension store](https://quickweb.zetalon.com/store/).

For a new version, raise `version` in `manifest.json`. The store looks for new versions once a day.

| File | What it does |
| --- | --- |
| `manifest.json` | Says what the extension is, and what it may do |
| `quickweb.json` | Only for the store: whose it is, and its page there |
| `popup.html`, `popup.js` | The toolbar button |
| `background.js` | The right-click command |
| `options.html`, `options.js` | The setting |
| `words.js`, `style.css` | Shared by the others |

What the store needs is in [its guide](https://dev.zetalon.com/how/quickweb). Everything an extension can do is in [Chrome's documentation](https://developer.chrome.com/docs/extensions/reference/api), which mostly applies to QuickWeb too.
