# Tomorrow's Daily Note

> Open (or create) the daily note for any date — including future dates — straight from a command or ribbon icon.

[![Obsidian Downloads](https://img.shields.io/badge/dynamic/json?logo=obsidian&color=%23483699&label=downloads&query=%24%5B%22tomorrows-daily-note%22%5D.downloads&url=https%3A%2F%2Fraw.githubusercontent.com%2Fobsidianmd%2Fobsidian-releases%2FHEAD%2Fcommunity-plugin-stats.json)](https://obsidian.md/plugins?id=tomorrows-daily-note)
[![GitHub release](https://img.shields.io/github/v/release/guusbaggermans/tomorrows-daily-note)](https://github.com/guusbaggermans/tomorrows-daily-note/releases/latest)
![Platforms](https://img.shields.io/badge/platforms-desktop%20%7C%20mobile-blue)

---

## Features

- **Quick-access buttons** — jump to Tomorrow, Next Monday, One week from now, or One month from now in a single click.
- **Full date picker** — choose any arbitrary date via the native date input.
- **Auto-creates the note** — if the note for the chosen date doesn't exist yet, it is created automatically using your existing folder, filename format, and template settings.
- **Works on mobile** — ribbon icon triggers the same picker; no extra setup required.
- **Zero config** — respects whatever you've already configured in the core **Daily notes** plugin or the **Periodic Notes** community plugin.

## Usage

| Method | Action |
|---|---|
| Command palette | Run **Open daily note for…** |
| Ribbon icon | Tap the **calendar-plus** icon in the left sidebar |

Both open the same date-picker modal:

1. Tap a quick button, **or** tap **Pick date** to choose any date.
2. The note opens immediately — created from your template if it doesn't exist yet.

## Requirements

- Obsidian **1.0.0** or later.
- The core **Daily notes** plugin must be enabled (**Settings → Core plugins → Daily notes**).  
  Alternatively, the **Periodic Notes** community plugin is supported automatically if installed.

## Installation

### From the Obsidian Community Plugin browser (recommended)

1. Open **Settings → Community plugins → Browse**.
2. Search for **Tomorrow's Daily Note**.
3. Click **Install**, then **Enable**.

### Manual installation

1. Download `main.js`, `manifest.json`, and `styles.css` from the [latest release](https://github.com/guusbaggermans/tomorrows-daily-note/releases/latest).
2. Copy the three files into `<your vault>/.obsidian/plugins/tomorrows-daily-note/`.
3. In Obsidian, go to **Settings → Community plugins**, disable safe mode if prompted, and enable **Tomorrow's Daily Note**.

**Mobile:** sync the `.obsidian/plugins/tomorrows-daily-note/` folder to your mobile vault (e.g. via Obsidian Sync, iCloud, or a Git-based solution) and enable the plugin there.

## Development

```bash
# Install dependencies
npm install

# Build once
npm run build

# Watch mode (rebuilds on every save)
npm run dev
```

Copy the built files (`main.js`, `manifest.json`, `styles.css`) into your vault's plugin folder and reload Obsidian.

## Contributing

Bug reports and pull requests are welcome! Please open an [issue](https://github.com/guusbaggermans/tomorrows-daily-note/issues) first for larger changes so we can discuss the approach.

## License

[MIT](LICENSE)
