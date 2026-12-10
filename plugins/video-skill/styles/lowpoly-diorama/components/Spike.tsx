// 3D spike (0.1.0-draft, kept as a quick render check): the night street with a slow dolly-in.
import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {ENV} from './World';
import {Lights, StreetSet} from './sets';

const Cam: React.FC<{t: number}> = ({t}) => {
	const {camera} = useThree();
	const e = Easing.inOut(Easing.cubic)(t);
	const x = interpolate(e, [0, 1], [0, 2.6]);
	camera.position.set(x, interpolate(e, [0, 1], [12, 4.6]), interpolate(e, [0, 1], [24, 9.5]));
	camera.lookAt(x, interpolate(e, [0, 1], [0.6, 1.9]), -2);
	return null;
};

export const Spike: React.FC = () => {
	const frame = useCurrentFrame();
	const {width, height, durationInFrames} = useVideoConfig();
	const t = frame / Math.max(1, durationInFrames - 1);
	const e = ENV.night;
	return (
		<AbsoluteFill style={{background: `linear-gradient(${e.skyTop}, ${e.skyLow})`}}>
			<ThreeCanvas width={width} height={height} shadows flat camera={{fov: 50, position: [0, 9, 20], near: 0.1, far: 200}}>
				<Cam t={t} />
				<fog attach="fog" args={[e.fog, 28, 80]} />
				<Lights env="night" />
				<StreetSet env="night" our={{lit: 0.6}} />
			</ThreeCanvas>
		</AbsoluteFill>
	);
};
