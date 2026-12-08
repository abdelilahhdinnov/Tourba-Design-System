# VideoPlayer

16:9 video with Tourba controls (Figma "Video players").

- Play/pause (also Space and K on the player), time, seek bar, mute and full screen. A large play button sits over the poster until playback starts; controls fade while playing and come back on hover or focus.
- Sizes `sm`, `md`, `lg` scale the controls. `captions` takes a WebVTT track: add one for any video with speech.
- Consumer provides: `src`, `poster` and `title` (its accessible name). This preview has no video file, so only the frame and controls show.
