// __TITLE__: the pictures (style.md §15). One shot per storyboard row, written by hand; the worked example is
// videos/_example-clinic-toon/shots.tsx (helpers faceAt / squashAt / tailTo / tapAt, Clinic and Home sets).
// Words by index in timing/captions.json: c.at(i) = when word i is heard. `scene` draws in world space (the
// 1080 × 1920 room, under the camera); `fx` draws the floating symbols in screen space (c.S maps world → screen).
import React from 'react';
import {type FaceState, HeroSit} from '../../styles/cozy-toon/components/Hero';
import {RoomSide} from '../../styles/cozy-toon/components/Room';
import {Symbol} from '../../styles/cozy-toon/components/symbols';
import {type Shot, WIDE} from '../../styles/cozy-toon/components/ToonFilm';
import captions from './timing/captions.json';

const calm: FaceState = {eyes: 'open', brows: 'none', mouth: 'smile'};

export const SHOTS: Shot[] = [
	{
		// 01: <the storyboard row's "what it says">
		id: '01', word: 0, cam: [WIDE, WIDE],
		scene: () => (
			<>
				<RoomSide min={600} />
				<HeroSit breath={0} face={calm} look={[-0.85, 0.7]} glow={1} />
			</>
		),
		fx: (c) => <Symbol x={250} y={640} icon="chat" k={c.pop(c.at(0))} s={1.5} />,
	},
];

// story actions the picture can't tell by itself (style.md §11): [role, word, seconds after the word, gain]
type A = [string, number, number?, number?];
const ACTIONS: A[] = [];
export const CUES = ACTIONS.map(([role, w, dt = 0, gain]) => ({role, at: captions.words[w].t + dt, gain}));
