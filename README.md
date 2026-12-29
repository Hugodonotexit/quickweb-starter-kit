# Starter kit for QuickWeb

A small extension for [QuickWeb](https://github.com/Hugodonotexit/QuickWeb), and an example to copy for your own. It adds one
of each kind:

- **Words on this page**, a toolbar button that also says how long the page takes to read
- **Count words** in the right-click menu, for selected text
- **Words you read in a minute**, a setting

It only reads: it looks at a page when you press its button, changes nothing on it, and does not use the internet.

## Install

Download this repository and unpack it. Open `chrome://extensions` in QuickWeb, turn on **Developer mode**, press
**Load unpacked** and choose the folder.

## Make your own

1. Copy this repository and change `name` and `description` in `manifest.json`, `developer` (your Zetalon account), `category`
   and `about` in `quickweb.json`, and the pictures in `icons`. Take out the parts and `permissions` you don't need.
2. Try it with **Load unpacked**. After a change, press the round arrow on its card in `chrome://extensions`.
3. Push it to GitHub, and send its link at [dev.zetalon.com](https://dev.zetalon.com/) to have it in the
   [extension store](https://quickweb.zetalon.com/store/).

Everything the store needs is in [Publish an extension for QuickWeb](https://dev.zetalon.com/how/quickweb), and everything an
extension can do is in [Chrome's documentation](https://developer.chrome.com/docs/extensions/reference/api).
