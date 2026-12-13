// Look test (0.1.0-draft): two beats of a neutral sentence, "but the shop is small / so you dig a storeroom
// under it": problem shot with ✗, flash cut, fix shot with the room, a label, an arrow and ✓. No VO.
import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {useFontsReady} from './fonts';
import {Arrow, Badge, type Cam, Flash, projector, Tag, WordCaption} from './overlay';
import {Crate, CutRoom, Daylight, Ground, PAL, Person, type Room, Shop, type V3} from './World';

const CUT = 56;
const ROOM: Room = {x0: -1.75, y0: -4.15, x1: 1.75, y1: -1.75, depth: 2.4, wall: 0.45};
const WORDS = [{text: 'لكن', at: 0}, {text: 'المحل', at: 14}, {text: 'صغير', at: 30}, {text: 'فتحفر', at: CUT + 1}, {text: 'مخزن', at: CUT + 16}, {text: 'تحته', at: CUT + 34}];
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const mix = (a: V3, b: V3, t: number) => a.map((v, i) => v + (b[i] - v) * t) as V3;

const SetCam: React.FC<{cam: Cam}> = ({cam}) => {
	const {camera} = useThree();
	const c = camera as import('three').PerspectiveCamera;
	c.position.set(...cam.pos); c.fov = cam.fov; c.lookAt(...cam.look); c.updateProjectionMatrix();
	return null;
};

export const Spike: React.FC = () => {
	const frame = useCurrentFrame();
	const {width, height, durationInFrames} = useVideoConfig();
	const fonts = useFontsReady();
	const fix = frame >= CUT;
	// one slow move per shot: A pushes in, B tilts down and pushes
	const t = fix ? (frame - CUT) / (durationInFrames - CUT) : frame / CUT;
	const cam: Cam = fix
		? {pos: mix([0, -0.6, 20], [0, -1.3, 18], t), look: mix([0, -1.1, 0], [0, -1.7, 0], t), fov: 30}
		: {pos: mix([0.4, 2.2, 21], [0.2, 1.6, 18], t), look: mix([0.4, 0.9, 0], [0.2, 0.6, 0], t), fov: 30};
	const px = projector(cam, width, height);
	const open = interpolate(frame - CUT - 14, [0, 7], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.4))});
	const room: Room | undefined = fix && open > 0.02
		? {...ROOM, x0: ROOM.x0 * open, x1: ROOM.x1 * open, y0: -2.95 + (ROOM.y0 + 2.95) * open, y1: -2.95 + (ROOM.y1 + 2.95) * open, wall: ROOM.wall * Math.min(1, open)}
		: undefined;
	const drop = (from: number) => interpolate(frame - CUT - from, [0, 6], [1.1, 0], {...clamp, easing: Easing.in(Easing.quad)});
	if (!fonts) return null;
	return (
		<AbsoluteFill style={{background: `linear-gradient(${PAL.skyTop}, ${PAL.skyLow} 45%)`}}>
			<ThreeCanvas width={width} height={height} shadows flat camera={{fov: 30, position: [0, 0, 20], near: 0.1, far: 200}}>
				<SetCam cam={cam} />
				<Daylight />
				<Ground rooms={room ? [room] : []} />
				<Shop p={[0, 0, -5]} />
				{fix ? null : <Person p={[1.25, 0, -1]} rotY={-0.35} headY={-0.2} look={{top: PAL.hero}} mood="flat" armL={{sh: [-0.5, 0, -0.35], el: [-1.9, 0, 0]}} />}
				{fix ? null : <><Crate p={[-0.55, 0, -0.9]} /><Crate p={[-0.5, 0.5, -0.95]} r={0.3} s={0.45} /><Crate p={[-1.15, 0, -1]} r={-0.2} s={0.55} /></>}
				{room ? (
					<CutRoom room={room}>
						{open > 0.98 ? <Person p={[0.75, ROOM.y0, -1.1]} rotY={-0.45} look={{top: PAL.hero}} armL={{sh: [-1.25, 0, -0.1], el: [-0.25, 0, 0]}} /> : null}
						{[[-1.2, 0, 22], [-0.6, 0, 25], [-0.95, 0.5, 29]].map(([x, y, f]) => (frame >= CUT + f ? <Crate key={f} p={[x, ROOM.y0 + y + drop(f), -1.4]} r={x * 0.2} /> : null))}
					</CutRoom>
				) : null}
			</ThreeCanvas>
			{fix ? (
				<>
					<Arrow from={px([1.15, -0.2, 0])} to={px([1.0, -1.65, 0])} bend={-0.3} frame={frame} at={CUT + 34} w={width} h={height} />
					<Tag at={px([-0.35, -1.5, 0])} text="مخزن" frame={frame} from={CUT + 17} />
					<Badge at={px([-0.35, -0.62, 0])} kind="ok" frame={frame} from={CUT + 46} />
				</>
			) : (
				<>
					<Tag at={px([0.4, 2.75, -2.9])} text="المحل" frame={frame} from={15} />
					<Badge at={px([0.4, 3.75, -2.9])} kind="no" frame={frame} from={36} />
				</>
			)}
			<WordCaption words={WORDS} frame={frame} />
			<Flash frame={frame} cuts={[CUT]} />
		</AbsoluteFill>
	);
};
