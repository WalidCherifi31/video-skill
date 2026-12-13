// __TITLE__: the pictures (style.md §15 "How a video is built"). Model: videos/_example-clinic-story/shots.tsx.
// One persistent world drawn from time + one SHOTS entry per storyboard beat. Words are referred to by their
// index in timing/captions.json: `at(12)` = when word 12 is heard (seconds; frames in marks via `c.at(12)`).
import React from 'react';
import {Easing, interpolate} from 'remotion';
import type {CueSpec} from '../../styles/story-telling/components/sfx';
import type {Front, Shot} from '../../styles/story-telling/components/StoryFilm';
import {Tag} from '../../styles/story-telling/components/overlay';
import {Dollhouse} from '../../styles/story-telling/components/props';
import {Ground} from '../../styles/story-telling/components/World';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
/** 0 → 1 from second `a` over `d` seconds: every action starts on its word (§7). */
export const ramp = (t: number, a: number, d: number, e: (x: number) => number = Easing.inOut(Easing.quad)) => interpolate(t, [a, a + d], [0, 1], {...cl, easing: e});
type At = (w: number) => number;

/** The whole world at time t. `shot` = the shot on screen ('01'…), `front` places things close to the lens (§10). */
export const world = (t: number, at: At, shot: string, front: Front, land: boolean) => {
	const n = Number(shot);
	void t; void at; void front; void land; void n;
	return (
		<>
			<Ground rooms={[]} />
			<Dollhouse x0={-1.6} x1={1.6} floors={[[0, 2.7], [2.9, 5.6]]} />
		</>
	);
};

/** One entry per beat of the storyboard: first word, cut, two framings (start → end), marks. */
export const SHOTS: Shot[] = [
	{id: '01', word: 0, cam: [{x: 0, y: 3.4, w: 4.2}, {x: 0, y: 3.2, w: 3.8}], marks: (c) => <Tag at={[540, 300]} text="…" frame={c.frame} from={c.at(0)} size={64} />},
];

/** Story sounds (§11): [role, word, seconds after the word]. Labels, ✓ / ✗, ? / ! and flash cuts are found by the style. */
const ACTIONS: [string, number, number?][] = [];
export const cues = (words: {t: number}[]): CueSpec[] => ACTIONS.map(([role, w, dt = 0]) => ({role, at: words[w].t + dt}));
