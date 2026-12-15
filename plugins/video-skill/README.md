# video-skill 0.6.0

Make short videos in approved Remotion styles from a script and a voice-over: `/video-skill:make-video`.

Install (private repo: the Mac needs GitHub access, `gh auth login` then `gh auth setup-git`):

    /plugin install video-skill --marketplace WalidCherifi31/video-skill

Update (both steps: `/plugin update` alone reuses Claude's local copy of the marketplace, which it does not refresh by itself):

    /plugin marketplace update video-skill
    /plugin update video-skill@video-skill

Then restart Claude Code. The next `/video-skill:make-video` offers to refresh your video workspace (engine + styles; your videos are not touched). New styles appear only after that refresh.

Built by `tools/build-plugin.mjs` from the repo; do not edit here.

- Styles: cozy-toon 0.6.0, kinetic-editorial 0.8.0, lowpoly-diorama 0.8.0, mint-arch 0.6.0, story-telling 0.3.0, teal-noir 0.8.0
- Examples: `examples/dental-kinetic`, `examples/clinic-teal`, `examples/clinic-lowpoly`, `examples/clinic-story`, `examples/clinic-toon`, `examples/clinic-arch` (one approved pilot per style: storyboard with scene specs, film, timing, sound kit)
- Style structure: `STYLE-SCHEMA.md`
- Needs on the Mac: Node 20+, ffmpeg, whisper-cli + ggml-large-v3-turbo-q5_0 model, python3; Soundza MCP for sound; Icons8 MCP optional.
