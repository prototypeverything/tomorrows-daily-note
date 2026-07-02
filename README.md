# Tomorrow's Daily Note

Open the daily note for any date — including future dates — creating it first if it doesn't exist yet. Uses whatever folder/filename format/template you've already configured in Obsidian's core **Daily notes** plugin (or the **Periodic Notes** community plugin, if installed).

## Use

- Command palette: **Open daily note for date...**
- Ribbon icon (calendar with a plus) — tap for the same picker, handy on mobile.

The picker has quick buttons (Tomorrow, Next Monday, One week from now, One month from now, This day next year) plus a **Pick date** button that opens the native date picker for any arbitrary date.

## Requirements

Enable the core **Daily notes** plugin (Settings → Core plugins) so Tomorrow's Daily Note knows your folder/format/template.

## Install (manual)

1. `npm install`
2. `npm run build`
3. Copy `manifest.json`, `main.js`, and `styles.css` into `<your vault>/.obsidian/plugins/tomorrows-daily-note/`
4. Reload Obsidian and enable "Tomorrow's Daily Note" under Settings → Community plugins.
5. To use on mobile, sync the `.obsidian/plugins/tomorrows-daily-note` folder to your vault (e.g. via Obsidian Sync, iCloud, or Git) and enable it there too.

## Dev

`npm run dev` starts esbuild in watch mode.
