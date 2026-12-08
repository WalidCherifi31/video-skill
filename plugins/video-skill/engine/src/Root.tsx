// Generic root (src/contract.ts): one composition per video × format, plus its variants,
// read from src/registry.gen.ts (written by tools/register.mjs). Never edited per style or video.
import React from 'react';
import {Composition} from 'remotion';
import {SIZES, type Format, type StyleEntry, type VideoEntry} from './contract';
import {STYLES, VIDEOS} from './registry.gen';

// Film data can hold React components (a brand logo), which Remotion props cannot carry
// (props are serialised to JSON), so each film is bound in a closure; only the format and
// optional overrides travel as props.
const comp = (style: StyleEntry, film: VideoEntry['film'], format: Format, id: string) => {
	const Component = (props: Record<string, unknown>) => <style.Component {...props} film={film} format={format} />;
	return (
		<Composition
			key={id}
			id={id}
			component={Component}
			durationInFrames={Math.round(film.durationSec * style.fps)}
			fps={style.fps}
			width={SIZES[format].width}
			height={SIZES[format].height}
			defaultProps={{}}
		/>
	);
};

export const RemotionRoot: React.FC = () => (
	<>
		{VIDEOS.flatMap((v) => {
			const style = STYLES[v.style];
			if (!style) throw new Error(`video ${v.film.id}: unknown style "${v.style}" (styles: ${Object.keys(STYLES).join(', ')})`);
			const formats = (v.formats ?? style.formats).filter((f) => style.formats.includes(f));
			return [
				...formats.map((f) => comp(style, v.film, f, `${v.film.id}-${f}`)),
				...Object.entries(v.variants ?? {}).map(([key, x]) => comp(style, x.film, x.format, `${v.film.id}-${key}`)),
			];
		})}
	</>
);
