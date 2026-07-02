import { Modal, Notice, Plugin, TFile } from "obsidian";
import type { Moment } from "moment";
import {
	appHasDailyNotesPluginLoaded,
	createDailyNote,
	getDailyNote,
	getAllDailyNotes,
} from "obsidian-daily-notes-interface";

export default class FutureNotePlugin extends Plugin {
	async onload() {
		this.addRibbonIcon("calendar-plus", "Open daily note for...", () => {
			this.openPicker();
		});

		this.addCommand({
			id: "open-daily-note-for-date",
			name: "Open daily note for...",
			callback: () => this.openPicker(),
		});
	}

	openPicker() {
		if (!appHasDailyNotesPluginLoaded()) {
			new Notice(
				"Future Note requires the core 'Daily notes' plugin to be enabled."
			);
			return;
		}
		new DatePickerModal(this, (date) => this.openOrCreateDailyNote(date)).open();
	}

	async openOrCreateDailyNote(date: Moment) {
		const allNotes = getAllDailyNotes();
		let file: TFile | undefined = getDailyNote(date, allNotes);

		if (!file) {
			file = await createDailyNote(date);
		}

		if (!file) {
			new Notice("Could not create the daily note. Check your Daily notes settings.");
			return;
		}

		await this.app.workspace.getLeaf(false).openFile(file);
	}
}

function nextMonday(m: Moment): Moment {
	const d = m.clone().isoWeekday(1);
	if (d.isSameOrBefore(m, "day")) {
		d.add(1, "week");
	}
	return d;
}

const QUICK_OPTIONS: [string, (m: Moment) => Moment][] = [
	["Tomorrow", (m) => m.clone().add(1, "day")],
	["Next Monday", nextMonday],
	["One week from now", (m) => m.clone().add(1, "week")],
	["One month from now", (m) => m.clone().add(1, "month")],
];

class DatePickerModal extends Modal {
	private onChoose: (date: Moment) => void;

	constructor(plugin: Plugin, onChoose: (date: Moment) => void) {
		super(plugin.app);
		this.onChoose = onChoose;
	}

	onOpen() {
		const { contentEl, modalEl } = this;
		contentEl.empty();
		modalEl.addClass("future-note-modal");
		contentEl.createEl("h2", { text: "Open daily note for:" });

		const moment = (window as any).moment;

		const grid = contentEl.createDiv({ cls: "future-note-grid" });

		for (const [label, resolve] of QUICK_OPTIONS) {
			const btn = grid.createEl("button", { text: label });
			btn.onclick = () => {
				this.onChoose(resolve(moment()));
				this.close();
			};
		}

		const pickBtn = grid.createEl("button", { text: "Pick date", cls: "mod-cta" });

		const hiddenDateInput = contentEl.createEl("input", {
			type: "date",
			cls: "future-note-hidden-date-input",
		});
		// Belt-and-suspenders: hide inline too, so this stays invisible even if styles.css
		// wasn't copied alongside main.js/manifest.json into the plugin folder.
		// (display:none would make showPicker()/focus() fail, so shrink it instead.)
		hiddenDateInput.style.position = "absolute";
		hiddenDateInput.style.width = "0";
		hiddenDateInput.style.height = "0";
		hiddenDateInput.style.padding = "0";
		hiddenDateInput.style.border = "none";
		hiddenDateInput.style.opacity = "0";
		hiddenDateInput.style.pointerEvents = "none";
		hiddenDateInput.value = moment().format("YYYY-MM-DD");

		hiddenDateInput.addEventListener("change", () => {
			if (!hiddenDateInput.value) return;
			this.onChoose(moment(hiddenDateInput.value, "YYYY-MM-DD"));
			this.close();
		});

		pickBtn.onclick = () => {
			const anyInput = hiddenDateInput as HTMLInputElement & { showPicker?: () => void };
			if (typeof anyInput.showPicker === "function") {
				anyInput.showPicker();
			} else {
				hiddenDateInput.focus();
				hiddenDateInput.click();
			}
		};
	}

	onClose() {
		this.contentEl.empty();
	}
}
