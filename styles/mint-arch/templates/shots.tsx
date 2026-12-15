// __TITLE__: the pictures (style.md §15). The approved storyboard table is the contract, written here by hand;
// the worked example is videos/_example-clinic-arch/shots.tsx (pilot «ما طلعت بالجواب»: one arch, five arches,
// the 3D chair, a phone with a chat / booking page / notifications, a website card, a price card, the end card).
// HEADS = the «Headline lines» column, one string per headline: « / » = new line, **…** = green key words,
// (B) = a big line. Every spoken word appears once, in order (the engine stops on any mismatch).
// SCENES = one per row: `word` = its first word; `top` = where its stage starts (the headline must end above it);
// `back` (SVG), `three` (3D), `front` (SVG over the 3D). c.w(i) = the frame word i is heard; pops on their word.
import React from 'react';
import type {Chapter, Scene} from '../../styles/mint-arch/components/MintFilm';
import {Arch, Avatar, type Look, Pop} from '../../styles/mint-arch/components/stage';

const HERO: Look = {hair: 'side', beard: 'trim', top: {kind: 'coat', color: '#2C8C8C'}};
const ONE = {x: 272, y: 780, w: 536, h: 718}; // one arch (style §2)

export const HEADS: string[] = [
	// '<lead words> / **<key words>** (B)', // 01
];

export const CHAPTERS: Chapter[] = [
	// {n: 1, label: '<chip label>', word: <first word of the chapter>, until: <first word after it>},
];

export const SCENES: Scene[] = [
	{
		id: '01', word: 0, top: 780,
		back: (c) => (
			<Arch {...ONE}>
				<Pop frame={c.f} at={c.w(0)} x={540} y={1300}>
					<Avatar look={HERO} x={540} y={ONE.y + ONE.h} s={1.05} />
				</Pop>
			</Arch>
		),
	},
];

/** story sounds the picture can't tell (style §11): [role, word, seconds after the word, gain] */
const STORY: [string, number, number, number?][] = [];
export const CUES = STORY.map(([role, word, dt, gain]) => ({role, word, dt, gain}));
