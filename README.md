# SUN CODE PWA Menu Starter

**Documents, English · Português · Français:** [Project brief](suncode-pwa-menu-starter-dec-2026.pdf) · [User manual](docs/suncode-pwa-menu-starter-manual-dec-2026.pdf) · [Quick guide](docs/suncode-pwa-menu-starter-quick-guide-dec-2026.pdf)

**An offline-first digital menu starter with two fictitious venues, ready for a static host.**

[![CI](https://github.com/lucianodias-eng-suncode/suncode-pwa-menu-starter/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/lucianodias-eng-suncode/suncode-pwa-menu-starter/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

> **MVP kit:** [download the zip](https://github.com/lucianodias-eng-suncode/suncode-pwa-menu-starter/releases/latest/download/suncode-pwa-menu-starter.zip) · **[User guide](docs/USER-GUIDE.md)**

## Overview

- **Problem:** Small venues need a menu that opens fast from a QR code and still works with a weak connection, without accounts or monthly fees.
- **Solution:** A static progressive web app: menu data in one JSON file, venue switcher, contact and delivery buttons, service worker cache and automatic language.
- **Evidence:** Smoke tests serve every cached file, validate the menu data and scan the repository for secrets and personal data.

## Architecture

```mermaid
flowchart LR
  Q[QR code] --> P[static PWA]
  P --> J[(menu-demo.json)]
  P --> S[service worker cache]
  P --> L[phone, maps, delivery links]
```

## Quick start

Requires Node.js 24 or newer for the preview and tests.

```bash
node scripts/serve.mjs
```

## Languages

English (default) and French, picked from the browser language, which follows the system. The French text has not been reviewed by a native speaker.

## Tests

```bash
node --test
```

## Limits

- All venues, dishes, prices and phone numbers are fictitious.
- Delivery and ride buttons open public home pages; third-party names belong to their owners and there is no affiliation.
- No ordering, payment or admin panel.
- Not tested on physical phones in this version.

## Verify the download

```bash
gh attestation verify suncode-pwa-menu-starter.zip --repo lucianodias-eng-suncode/suncode-pwa-menu-starter
```

## About

SUN CODE .dev Solutions. A free, technological and educational project, open to dialogue: contact@digitalprojects.dev. Provided as is, under the MIT license.

## Mobile check

Android (Chromium engine) and iPhone (WebKit engine), portrait and landscape, run in CI (`mobile.yml`). Engines and screens are emulated: physical phones are not tested.

## Live demos

Two fictitious venues show what a finished digital menu looks like. Only the showcase is public: the full demo sites
and the production tooling are not part of this repository.

| [XPTO-Charm Restaurant Ltd.](https://xpto-charm.pages.dev/) | [XYZ Bistrô Ltd.](https://xyz-bistro.pages.dev/) |
|---|---|
| <img src="docs/demos/xpto-charm.jpg" alt="XPTO-Charm demo home page" width="260"> | <img src="docs/demos/xyz-bistro.jpg" alt="XYZ Bistrô demo home page" width="260"> |
