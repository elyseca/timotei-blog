// Shared recipe-book state (Svelte 5 runes). Everything in `S` is saved on this device only
// (localStorage); nothing is sent anywhere.
import { browser } from '$app/environment';
import { RECIPES } from './data';
import { makeCombo } from './engine';
import { COOK_ICONS } from './cookIcons';
// Kept in sync with plan.ts MAX_WEEKS (plan.ts imports this file, so it can't be imported here).
const MAX_WEEKS = 8;
import type { Cook, Recipe } from './types';

const KEY = 'timotei-recipes-v1';

const pad2 = (n: number) => String(n).padStart(2, '0');
export const isoDate = (d: Date) =>
	`${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;

/** The Sunday on or before a date (local time; the calendar's columns run Sun..Sat). */
export function sundayOf(d: Date) {
	return isoDate(new Date(d.getFullYear(), d.getMonth(), d.getDate() - d.getDay()));
}
/** Parse 'YYYY-MM-DD' as a local date (never `new Date(iso)`, which reads it as UTC midnight). */
export function parseIso(iso: string): Date | null {
	const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? '');
	return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
}
export const thisSunday = () => sundayOf(new Date());
/** Whole weeks from one Sunday to another (rounded, so a DST change doesn't skew it). */
export const weeksBetween = (fromIso: string, toIso: string) =>
	Math.round(((parseIso(toIso)?.getTime() ?? 0) - (parseIso(fromIso)?.getTime() ?? 0)) / 6048e5);

function fresh() {
	return {
		household: 2,
		servingsPer: 6,
		perPlan: 3,
		shuffle: 0,
		plan: [] as { id: string; servings: number }[],
		checks: {} as Record<string, boolean>,
		user: [] as Recipe[],
		sched: {} as Record<string, { slot: number; chef: string; eats: number[] }>,
		// The slot of the grocery run (null until there is a plan). It stays on or before the first cook.
		shop: null as number | null,
		filters: {
			exclude: [] as string[],
			plant: false,
			fresh: false,
			// Only recipes that are quick and easy to make.
			easy: false,
			// Only plate-method meals in everyday plans (on unless switched off).
			plate: true,
			// Dietary: only recipes that are gluten-free, nut-free or dairy-free.
			veg: false,
			gf: false,
			nf: false,
			df: false,
			// Which meals plans draw from.
			occasion: 'everyday' as 'everyday' | 'special',
			have: [] as string[]
		},
		weekStart: thisSunday(),
		cooks: [
			{ id: 'e', name: 'Elyse', icon: 'shark' },
			{ id: 'g', name: 'Gabe', icon: 'jellyfish' }
		] as Cook[]
	};
}

export const S = $state(fresh());

// Not saved: search/filter state, toast, and the step of the calendar button.
export const ui = $state({
	F: {
		q: '',
		meal: '',
		by: '',
		equip: '',
		freezer: false,
		plate: false,
		garlic: false,
		// Effort levels (1 to 5) to show; none picked shows everything.
		effort: [] as number[]
	},
	// Id of the protein, veggie or carb being turned into a combo (opens the pop-up).
	comboFrom: '',
	toast: '',
	ready: false
});

/** Load saved state. Call once from the browser (onMount) so server rendering stays deterministic. */
export function hydrate() {
	if (!browser || ui.ready) return;
	try {
		const raw = localStorage.getItem(KEY);
		if (raw) {
			const saved = JSON.parse(raw);
			// Older saves used a cook time and per-day cooking; start the schedule fresh.
			delete saved.cookTime;
			delete saved.calendar;
			// Chefs can be renamed, added (up to four) and given faces; ignore anything not that shape,
			// and never let two chefs share a face.
			const base = fresh().cooks;
			const seen = new Set<string>();
			const cooks: Cook[] = [];
			for (const c of Array.isArray(saved.cooks) ? saved.cooks.slice(0, 4) : []) {
				if (typeof c?.id !== 'string' || cooks.some((x) => x.id === c.id)) continue;
				let icon = COOK_ICONS.includes(c.icon) && !seen.has(c.icon) ? c.icon : '';
				icon ||= COOK_ICONS.find((k) => !seen.has(k)) ?? 'shark';
				seen.add(icon);
				cooks.push({
					id: c.id,
					name: typeof c.name === 'string' && c.name.trim() ? c.name.slice(0, 20) : 'Chef',
					icon
				});
			}
			saved.cooks = cooks.length ? cooks : base;
			const first = Object.values(saved.sched ?? {})[0] as Record<string, unknown> | undefined;
			if (first && !('slot' in first)) saved.sched = {};
			saved.filters = { ...fresh().filters, ...saved.filters };
			// The calendar's first column is always a Sunday. Older saves could hold any date (or next
			// Sunday), which put dates under the wrong weekday. With nothing scheduled, or a plan too old
			// to reach today, start from this week.
			const start = parseIso(saved.weekStart);
			saved.weekStart = start ? sundayOf(start) : thisSunday();
			const behind = weeksBetween(saved.weekStart, thisSunday());
			if (!Object.keys(saved.sched ?? {}).length || behind >= MAX_WEEKS)
				saved.weekStart = thisSunday();
			Object.assign(S, saved);
		}
	} catch {
		// private window / blocked storage: just run without saving
	}
	ui.ready = true;
}

/** Write state to localStorage. Call from an $effect in a component so it re-runs on every change. */
export function persist() {
	if (!browser || !ui.ready) return;
	const snapshot = $state.snapshot(S);
	try {
		localStorage.setItem(KEY, JSON.stringify(snapshot));
	} catch {
		// ignore
	}
}

export const allRecipes = (): Recipe[] => RECIPES.concat(S.user);
export const byId = (id: string): Recipe | undefined =>
	id.startsWith('combo:')
		? (makeCombo(allRecipes(), id.slice(6).split('+')) as Recipe | undefined)
		: allRecipes().find((r) => r.id === id);

let toastTimer: ReturnType<typeof setTimeout>;
export function toast(msg: string) {
	ui.toast = msg;
	clearTimeout(toastTimer);
	toastTimer = setTimeout(() => (ui.toast = ''), 2400);
}
