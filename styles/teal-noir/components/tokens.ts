// Teal Noir tokens (style.md §3, §4). Colours measured from the reference (≈).
export const C = {
	groundLight: '#40464C',
	groundDark: '#1D1F21',
	/** the one accent (brand-replaceable) */
	teal: '#43CBC5',
	tealLit: '#65DDD5',
	tealDeep: '#1F8F8B',
	text: '#F4F7F9',
	onTeal: '#1E2A30',
	silverLight: '#C9CED3',
	silverDark: '#7D858C',
	steel: '#2A2F34',
	screen: '#15181B',
	dim: '#8A9298',
} as const;

/** Type roles (§4). Arabic first; the same family's Latin file covers digits and Latin. */
export const FACE = {
	heavy: {family: "'Cairo'", weight: 800, style: 'normal'},
	italic: {family: "'Amiri'", weight: 700, style: 'italic'},
	light: {family: "'Cairo'", weight: 500, style: 'normal'},
	ghost: {family: "'Cairo'", weight: 900, style: 'normal'},
	caption: {family: "'Cairo'", weight: 700, style: 'normal'},
	ui: {family: "'Cairo'", weight: 700, style: 'normal'},
} as const;
export type Role = keyof typeof FACE;

/** Vertical sizes per role (px at 1080 w). */
export const SIZE: Record<Role, number> = {heavy: 124, italic: 96, light: 68, ghost: 330, caption: 46, ui: 40};

/** Default colour per headline role. */
export const ROLE_COLOR: Partial<Record<Role, string>> = {heavy: C.text, italic: C.teal, light: C.text};
