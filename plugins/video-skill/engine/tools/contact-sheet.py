#!/usr/bin/env python3
"""Contact sheet of stills (ffmpeg only, no Python packages).

usage: python3 tools/contact-sheet.py <out.png> <cols> <still.png> [<still.png> ...]
Stills are scaled to 270 px wide (vertical) or 480 px (horizontal), tiled left to right.
"""
import subprocess, sys

def main(out, cols, *files):
    cols = int(cols)
    rows = (len(files) + cols - 1) // cols
    args = ['ffmpeg', '-v', 'error', '-y']
    for f in files:
        args += ['-i', f]
    # pad the grid with blank tiles so xstack has a full layout
    w = 270
    chains = [f'[{i}:v]scale={w}:-2,pad=iw+12:ih+12:6:6:white[v{i}]' for i in range(len(files))]
    layout = '|'.join(f'{"+".join(["w0"] * (i % cols)) or "0"}_{"+".join(["h0"] * (i // cols)) or "0"}' for i in range(len(files)))
    inputs = ''.join(f'[v{i}]' for i in range(len(files)))
    graph = ';'.join(chains) + f';{inputs}xstack=inputs={len(files)}:layout={layout}:fill=white'
    if len(files) == 1:
        graph = chains[0].replace('[v0]', '')
    subprocess.run(args + ['-filter_complex', graph, '-frames:v', '1', out], check=True)
    print(f'{out}: {len(files)} stills, {cols}×{rows}')

if __name__ == '__main__':
    if len(sys.argv) < 4:
        sys.exit(__doc__)
    main(*sys.argv[1:])
