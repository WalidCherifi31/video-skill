// Font comparison for §4 (0.1.0-draft): words seen in the reel, set in local candidates.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender} from 'remotion';
import a8 from '@fontsource/alexandria/files/alexandria-arabic-800-normal.woff2';
import c9 from '@fontsource/cairo/files/cairo-arabic-900-normal.woff2';
import c8 from '@fontsource/cairo/files/cairo-arabic-800-normal.woff2';
import l4 from '@fontsource/lalezar/files/lalezar-arabic-400-normal.woff2';

const faces = [['Cairo800', c8], ['Cairo900', c9], ['Lalezar', l4], ['Alexandria800', a8]].map(([n, u]) => new FontFace(`T-${n}`, `url(${u}) format('woff2')`));

export const FontTest: React.FC = () => {
	const [h] = useState(() => delayRender('fonts'));
	useEffect(() => {
		Promise.all(faces.map((f) => f.load().then((x) => document.fonts.add(x)))).then(() => continueRender(h));
	}, [h]);
	return (
		<AbsoluteFill style={{background: '#A6A189', padding: 40, gap: 24}}>
			{faces.map((f) => (
				<div key={f.family} style={{fontFamily: f.family, fontSize: 110, color: '#fff', textAlign: 'center', direction: 'rtl', lineHeight: 1.5, WebkitTextStroke: '16px #1F140B', paintOrder: 'stroke fill'}}>
					محكمة سميكة وثلاجة
					<div style={{fontSize: 26, color: '#1F140B', fontFamily: 'sans-serif', direction: 'ltr', WebkitTextStroke: '0'}}>{f.family}</div>
				</div>
			))}
		</AbsoluteFill>
	);
};
