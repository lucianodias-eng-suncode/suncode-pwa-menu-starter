# SUN CODE PWA Menu Starter: user guide

For owners of small venues and the people who build their menus.

## Get the kit

1. Download [suncode-pwa-menu-starter.zip](https://github.com/lucianodias-eng-suncode/suncode-pwa-menu-starter/releases/latest/download/suncode-pwa-menu-starter.zip) and unzip it.
2. You need Node.js 24 or newer for the preview and tests.

## See the demo

Open a terminal in the unzipped folder:
```bash
node scripts/serve.mjs
```
Open http://127.0.0.1:8080 and switch between the two venues.

## Use your own menu

Edit `public/assets/menu-demo.json` (names in `en` and `fr`, numeric prices).
Edit the phone, map and delivery links in `public/index.html`.
Run `node --test`; adjust the venue names expected in `tests/smoke.test.js`.

## Publish

Upload the `public` folder to a static host such as Cloudflare Pages, then open the address on a phone and add it to the home screen.

## Help

Open an issue at https://github.com/lucianodias-eng-suncode/suncode-pwa-menu-starter/issues or write to contact@digitalprojects.dev. Do not send personal data.
