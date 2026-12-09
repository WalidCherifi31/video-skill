# video-skill 0.2.0

Make short videos in approved Remotion styles from a script and a voice-over: `/video-skill:make-video`.

Install (private repo: the Mac needs GitHub access, `gh auth login` then `gh auth setup-git`):

    /plugin install video-skill --marketplace WalidCherifi31/video-skill
Built by `tools/build-plugin.mjs` from the repo; do not edit here.

- Styles: kinetic-editorial 0.8.0, teal-noir 0.8.0
- Examples: `examples/dental-kinetic`, `examples/clinic-teal` (one approved pilot per style: storyboard with scene specs, film, timing, sound kit)
- Style structure: `STYLE-SCHEMA.md`
- Needs on the Mac: Node 20+, ffmpeg, whisper-cli + ggml-large-v3-turbo-q5_0 model, python3; Soundza MCP for sound; Icons8 MCP optional.
