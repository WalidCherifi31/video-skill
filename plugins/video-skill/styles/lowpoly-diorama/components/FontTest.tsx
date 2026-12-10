// Font comparison for §4 (0.1.0-draft): the reel's first caption set in local candidates.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender} from 'remotion';
import c8 from '@fontsource/cairo/files/cairo-arabic-800-normal.woff2';
import c9 from '@fontsource/cairo/files/cairo-arabic-900-normal.woff2';
import a8 from '@fontsource/alexandria/files/alexandria-arabic-800-normal.woff2';
import l4 from '@fontsource/lalezar/files/lalezar-arabic-400-normal.woff2';

const faces = [
	new FontFace('T-Cairo800', `url(${c8}) format('woff2')`),
	new FontFace('T-Cairo900', `url(${c9}) format('woff2')`),
	new FontFace('T-Alex800', `url(${a8}) format('woff2')`),
	new FontFace('T-Lalezar', `url(${l4}) format('woff2')`),
];

export const FontTest: React.FC = () => {
	const [h] = useState(() => delayRender('fonts'));
	useEffect(() => {
		Promise.all(faces.map((f) => f.load().then((x) => document.fonts.add(x)))).then(() => continueRender(h));
	}, [h]);
	return (
		<AbsoluteFill style={{background: '#22304A', padding: 40, gap: 30, direction: 'rtl'}}>
			{faces.map((f) => (
				<div key={f.family} style={{fontFamily: f.family, fontSize: 64, color: '#fff', textAlign: 'center', textShadow: '0 4px 8px rgba(0,0,0,.45)', lineHeight: 1.25}}>
					هاذ <span style={{color: '#F2CC48'}}>الحفّاف</span> راهو يخلّص في <span style={{color: '#FA7656'}}>الإشهار</span>
					<div style={{fontSize: 22, color: '#9FB0CC', fontFamily: 'sans-serif', direction: 'ltr'}}>{f.family}</div>
				</div>
			))}
		</AbsoluteFill>
	);
};
