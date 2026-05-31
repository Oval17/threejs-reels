# Three.js Reels — 36 visual scenes

> Particle systems, geometry, shaders, and 3D objects — built with Three.js, rendered to vertical and landscape video, ready to post.

[![Three.js](https://img.shields.io/badge/Three.js-r128-049ef4?logo=threedotjs)](https://threejs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## What's inside

```
threejs-reels/
├── threejs-reels.html     ← Live preview of all 36 scenes (open in browser)
├── render.sh / render.js  ← Renders 36 × 10s MP4s in both 1080×1920 and 1920×1080
├── code/
│   ├── README.md
│   ├── package.json
│   └── scenes/            ← Standalone runnable HTML files per scene
│       ├── 01_galaxy_spiral.html
│       ├── 02_particle_morph.html
│       └── ...
└── videos/                ← Rendered MP4s (after running render.sh)
    ├── portrait_9x16/
    └── landscape_16x9/
```

## 36 scenes

| # | Category | Title |
|---|----------|-------|
| 01 | Particles | Galaxy Spiral |
| 02 | Particles | Particle Morph |
| 03 | Particles | Aurora Wave |
| 04 | Particles | Fireworks |
| 05 | Particles | Cosmic Dust |
| 06 | Particles | DNA Helix |
| 07 | Particles | Snow Storm |
| 08 | Particles | Vortex Tornado |
| 09 | Particles | Big Bang |
| 10 | Geometry | Icosahedron |
| 11 | Geometry | Cube Wave |
| 12 | Geometry | Möbius Strip |
| 13 | Geometry | Infinite Tunnel |
| 14 | Geometry | Sacred Geometry |
| 15 | Geometry | Torus Knot |
| 16 | Geometry | Concentric Rings |
| 17 | Geometry | Platonic Cycle |
| 18 | Geometry | Cube Field |
| 19 | Shader | Liquid Metal |
| 20 | Shader | Plasma Sphere |
| 21 | Shader | Fresnel Globe |
| 22 | Shader | Perlin Wave |
| 23 | Shader | Caustics |
| 24 | Shader | Neon Synthwave |
| 25 | Shader | Iridescent Bubble |
| 26 | Shader | Hologram |
| 27 | Shader | Black Hole |
| 28 | Object | Crystal Heart |
| 29 | Object | Earth Globe |
| 30 | Object | Diamond Spin |
| 31 | Object | Floating Cubes |
| 32 | Object | Logo Morph |
| 33 | Object | Schooling Boids |
| 34 | Object | Planetary Orbit |
| 35 | Object | Escher Stairs |
| 36 | Object | Robotic Eye |

## Quick start

**Preview**

```bash
open threejs-reels.html
```

Switch between portrait and landscape with the "Switch to 16:9" button.

**Render videos**

```bash
brew install ffmpeg     # one-time
./render.sh             # all 72 (portrait + landscape)
./render.sh --portrait  # 9:16 only (36 videos for Reels/Shorts/TikTok)
./render.sh --landscape # 16:9 only (36 videos for YouTube / Twitter)
```

Output:
- `videos/portrait_9x16/scene-01.mp4` … (1080×1920)
- `videos/landscape_16x9/scene-01.mp4` … (1920×1080)

**Use a scene in your own page**

Open any file in `code/scenes/` — each is a fully self-contained HTML page. Copy the `<script>` block into your project, or embed the file directly.

## How it works

Each scene is a factory function:

```js
function makeGalaxy() {
  // ... build particles, mesh, etc ...
  scene.add(points);
  camera.position.set(0, 18, 38);
  return (t, dt) => {
    // called every frame with t = seconds since start
    points.rotation.y = t * 0.15;
  };
}
```

The factory builds the scene and returns a `tick(t, dt)` callback. The main loop calls it once per frame.

## License

MIT — use, fork, ship in your own projects, even commercial. No attribution required (but appreciated).

## Acknowledgements

Built with [Three.js](https://threejs.org). Loaded from cdnjs / unpkg / jsdelivr (auto-fallback).
