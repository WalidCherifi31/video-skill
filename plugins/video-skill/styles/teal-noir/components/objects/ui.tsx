// Teal Noir satellites (style.md §1, §6): small teal line icons and UI chips that float around
// the hero object. Each draws in a 100 × 100 box, teal with a soft glow.
import React from 'react';
import {C} from '../tokens';

type IconProps = {c: string};
const stroke = (c: string) => ({fill: 'none', stroke: c, strokeWidth: 8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});

export const ICONS: Record<string, React.FC<IconProps>> = {
	close: ({c}) => (
		<g {...stroke(c)}>
			<circle cx={50} cy={50} r={38} />
			<path d="M35 35 L65 65 M65 35 L35 65" />
		</g>
	),
	question: ({c}) => (
		<g>
			<path d="M32 34 C32 18 44 10 54 10 C68 10 76 20 76 31 C76 44 62 48 56 56 C53 60 53 64 53 68" {...stroke(c)} strokeWidth={13} />
			<circle cx={53} cy={88} r={8} fill={c} />
		</g>
	),
	play: ({c}) => (
		<g>
			<circle cx={50} cy={50} r={44} fill={c} />
			<path d="M41 32 L70 50 L41 68 Z" fill={C.onTeal} />
		</g>
	),
	pause: ({c}) => (
		<g>
			<circle cx={50} cy={50} r={44} fill="none" stroke={c} strokeWidth={7} />
			<rect x={36} y={32} width={10} height={36} rx={3} fill={c} />
			<rect x={54} y={32} width={10} height={36} rx={3} fill={c} />
		</g>
	),
	wheel: ({c}) => (
		<g {...stroke(c)} strokeWidth={7}>
			<rect x={28} y={10} width={44} height={74} rx={22} />
			<path d="M50 24 L50 38" />
		</g>
	),
	chevrons: ({c}) => (
		<g {...stroke(c)} strokeWidth={10}>
			<path d="M24 22 L50 44 L76 22" />
			<path d="M24 52 L50 74 L76 52" opacity={0.55} />
		</g>
	),
	check: ({c}) => (
		<g>
			<rect x={6} y={6} width={88} height={88} rx={20} fill={c} />
			<path d="M28 52 L44 67 L73 35" fill="none" stroke="#FFFFFF" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
		</g>
	),
	clock: ({c}) => (
		<g {...stroke(c)} strokeWidth={7}>
			<circle cx={50} cy={54} r={36} />
			<path d="M50 34 L50 55 L64 64" />
			<path d="M40 8 L60 8 M50 8 L50 18" />
		</g>
	),
	chat: ({c}) => (
		<g>
			<path d="M14 20 H86 A8 8 0 0 1 94 28 V64 A8 8 0 0 1 86 72 H44 L24 88 V72 H14 A8 8 0 0 1 6 64 V28 A8 8 0 0 1 14 20 Z" fill={c} />
			<circle cx={30} cy={46} r={6} fill={C.onTeal} />
			<circle cx={50} cy={46} r={6} fill={C.onTeal} />
			<circle cx={70} cy={46} r={6} fill={C.onTeal} />
		</g>
	),
	pin: ({c}) => (
		<g>
			<path d="M50 94 C50 94 18 60 18 38 C18 20 32 6 50 6 C68 6 82 20 82 38 C82 60 50 94 50 94 Z" fill={c} />
			<circle cx={50} cy={38} r={13} fill={C.onTeal} />
		</g>
	),
	handset: ({c}) => (
		<path d="M28 10 L40 10 L46 32 L36 40 C40 52 48 60 60 64 L68 54 L90 60 L90 72 C90 82 82 90 72 90 C38 88 12 62 10 28 C10 18 18 10 28 10 Z" fill={c} />
	),
	share: ({c}) => (
		<g>
			<path d="M8 50 L92 12 L68 90 L50 58 Z" fill={c} />
			<path d="M50 58 L92 12" stroke={C.onTeal} strokeWidth={5} />
		</g>
	),
	sparkle: ({c}) => <path d="M50 4 C54 34 66 46 96 50 C66 54 54 66 50 96 C46 66 34 54 4 50 C34 46 46 34 50 4 Z" fill={c} />,
	caret: ({c}) => <rect x={44} y={8} width={12} height={84} rx={4} fill={c} />,
	equals: ({c}) => (
		<g>
			<rect x={6} y={14} width={88} height={72} rx={16} fill="none" stroke={c} strokeWidth={6} />
			<path d="M30 40 H70 M30 60 H70" stroke={c} strokeWidth={9} strokeLinecap="round" />
		</g>
	),
};

/** A satellite icon with glow; `p` = entrance progress (0–1). */
export const Satellite: React.FC<{name: string; size: number; p: number; rot?: number; color?: string}> = ({name, size, p, rot = 0, color = C.teal}) => {
	const Icon = ICONS[name];
	if (!Icon) return null;
	const back = p <= 0 ? 0 : p >= 1 ? 1 : 1 + 2.4 * Math.pow(p - 1, 3) + 1.4 * Math.pow(p - 1, 2);
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 100 100"
			style={{overflow: 'visible', transform: `scale(${back}) rotate(${rot}deg)`, opacity: Math.min(1, p * 3), filter: `drop-shadow(0 0 ${size * 0.12}px rgba(67,203,197,0.55)) drop-shadow(${size * 0.04}px ${size * 0.08}px ${size * 0.08}px rgba(0,0,0,0.5))`}}
		>
			<Icon c={color} />
		</svg>
	);
};
