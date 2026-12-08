// Kinetic Editorial tokens (style.md §3, §4). Colours measured from the reference.
export const GROUND = {white: '#FFFFFF', gray: '#DBDBDB'} as const;
export type GroundName = keyof typeof GROUND;

export const C = {
	ink: '#141414',
	indigo: '#240D9E',
	lime: '#D5FE7A',
	limeDeep: '#9FD03A',
	amber: '#F2A33A',
	amberGlow: '#FF9A2E',
	violet: '#8419C8',
	lilac: '#C46BE0',
	steel: '#2F5B7A',
	teal: '#4FB3B8',
	purple: '#7B61D6',
	pink: '#E0679A',
	redOrange: '#E4502F',
	red: '#A3262E',
	green: '#25B562',
	white: '#FFFFFF',
} as const;

/** Type roles (§4). Arabic faces first; the Latin face of the same role covers digits and Latin. */
export const FACE = {
	title: {family: "'Alexandria'", weight: 900, style: 'normal'},
	heavy: {family: "'Lalezar'", weight: 400, style: 'normal'},
	serif: {family: "'Amiri'", weight: 700, style: 'italic'},
	wide: {family: "'Unbounded', 'Alexandria'", weight: 800, style: 'normal'},
	script: {family: "'Aref Ruqaa'", weight: 700, style: 'normal'},
	naskh: {family: "'Amiri'", weight: 700, style: 'normal'},
} as const;
export type Role = keyof typeof FACE;

/** Vertical sizes per role (px at 1080 w). */
export const SIZE: Record<Role, number> = {title: 118, heavy: 230, serif: 108, wide: 150, script: 96, naskh: 96};
