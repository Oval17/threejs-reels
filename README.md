# Three.js Scene Vault — 100 visual scenes

> Particle systems, geometry, shaders, and 3D objects built with Three.js — rendered to vertical and landscape video, ready to post.

[![Three.js](https://img.shields.io/badge/Three.js-r128-049ef4?logo=threedotjs)](https://threejs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A curated collection of **100 Three.js scenes** for Reels, Shorts, TikTok, or any video project. Each scene is self-contained, runs in the browser, and can be batch-rendered to MP4.

---

## What's inside

```
threejs-reels/
├── threejs-reels.html        ← Live preview of all 100 scenes (open in browser)
├── render.sh / render.js     ← Renders 100 × 10s MP4s (1080×1920 + 1920×1080)
├── code/
│   ├── scenes/               ← Standalone runnable HTML files per scene (1-100)
│   │   ├── 001_galaxy_spiral.html
│   │   ├── 002_particle_morph.html
│   │   └── ...
│   └── _template.html        ← Template for creating new scenes
└── videos/                   ← Rendered MP4s (after running render.sh)
    ├── portrait_9x16/
    └── landscape_16x9/
```

## Quick start

**Preview**

```bash
open threejs-reels.html
```

Switch between portrait and landscape with the "Switch to 16:9" button.

**Render videos**

```bash
brew install ffmpeg
./render.sh             # all 200 videos (100 portrait + 100 landscape)
./render.sh --portrait  # 9:16 only (100 videos for Reels/Shorts/TikTok)
./render.sh --landscape # 16:9 only (100 videos for YouTube / Twitter)
```

Output:
- `videos/portrait_9x16/scene-01.mp4` … (1080×1920)
- `videos/landscape_16x9/scene-01.mp4` … (1920×1080)

**Use a scene in your own page**

Open any file in `code/scenes/` — each is a fully self-contained HTML file. Copy the `<script>` block into your project, or embed the file directly.

## All 100 scenes

| # | Category | Title |
|---|----------|-------|
| 001 | PARTICLES | Galaxy Spiral |
| 002 | PARTICLES | Particle Morph |
| 003 | PARTICLES | Aurora Wave |
| 004 | PARTICLES | Fireworks |
| 005 | PARTICLES | Cosmic Dust |
| 006 | PARTICLES | DNA Helix |
| 007 | PARTICLES | Snow Storm |
| 008 | PARTICLES | Vortex Tornado |
| 009 | PARTICLES | Big Bang |
| 010 | GEOMETRY | Icosahedron |
| 011 | GEOMETRY | Cube Wave |
| 012 | GEOMETRY | Möbius Strip |
| 013 | GEOMETRY | Infinite Tunnel |
| 014 | GEOMETRY | Sacred Geometry |
| 015 | GEOMETRY | Torus Knot |
| 016 | GEOMETRY | Concentric Rings |
| 017 | GEOMETRY | Platonic Cycle |
| 018 | GEOMETRY | Cube Field |
| 019 | SHADER | Liquid Metal |
| 020 | SHADER | Plasma Sphere |
| 021 | SHADER | Fresnel Globe |
| 022 | SHADER | Perlin Wave |
| 023 | SHADER | Caustics |
| 024 | SHADER | Neon Synthwave |
| 025 | SHADER | Iridescent Bubble |
| 026 | SHADER | Hologram |
| 027 | SHADER | Black Hole |
| 028 | OBJECT | Crystal Heart |
| 029 | OBJECT | Earth Globe |
| 030 | OBJECT | Diamond Spin |
| 031 | OBJECT | Floating Cubes |
| 032 | OBJECT | Logo Morph |
| 033 | OBJECT | Schooling Boids |
| 034 | OBJECT | Planetary Orbit |
| 035 | OBJECT | Escher Stairs |
| 036 | OBJECT | Robotic Eye |
| 037 | PARTICLES | Warp Speed |
| 038 | SHADER | Metaball Lava Lamp |
| 039 | SHADER | Glitch Wormhole |
| 040 | OBJECT | Audio Visualizer |
| 041 | PARTICLES | Text Particles |
| 042 | GEOMETRY | Crystal Grow |
| 043 | SHADER | Smoke Plume |
| 044 | OBJECT | Lightning Bolts |
| 045 | PARTICLES | Petal Storm |
| 046 | SHADER | Aurora Curtain |
| 047 | SHADER | Ink in Water |
| 048 | PARTICLES | Sand Falling |
| 049 | GEOMETRY | Wireframe City |
| 050 | GEOMETRY | Cube Tunnel |
| 051 | SHADER | Honeycomb Pulse |
| 052 | SHADER | Voronoi Cells |
| 053 | SHADER | Holographic Foil |
| 054 | OBJECT | Glass Marbles |
| 055 | PARTICLES | Particle Stream |
| 056 | OBJECT | Refraction Sphere |
| 057 | GEOMETRY | Wave Plane |
| 058 | OBJECT | Splash Droplets |
| 059 | PARTICLES | Comet Trail |
| 060 | PARTICLES | Magic Dust |
| 061 | OBJECT | Atomic Orbit |
| 062 | GEOMETRY | Pyramid Stack |
| 063 | GEOMETRY | Star Lattice |
| 064 | SHADER | Mandala |
| 065 | SHADER | Plasma Ring |
| 066 | OBJECT | Energy Core |
| 067 | OBJECT | Ribbon Dance |
| 068 | OBJECT | Sphere Swarm |
| 069 | GEOMETRY | Twisted Column |
| 070 | GEOMETRY | Crystal Spiral |
| 071 | GEOMETRY | Pulsing Torus |
| 072 | GEOMETRY | Quantum Cube |
| 073 | OBJECT | Saturn Rings |
| 074 | SHADER | Nebula |
| 075 | OBJECT | Cosmic Horizon |
| 076 | PARTICLES | Voxel Rain |
| 077 | GEOMETRY | Lattice Cube |
| 078 | GEOMETRY | Cube Field Wave |
| 079 | GEOMETRY | Helix Tower |
| 080 | PARTICLES | Galaxy Cyan |
| 081 | GEOMETRY | Sphere Pyramid |
| 082 | OBJECT | Refraction Grid |
| 083 | SHADER | Mandelbrot Zoom |
| 084 | OBJECT | Bouncing Balls |
| 085 | SHADER | Color Blob |
| 086 | PARTICLES | Sphere of Stars |
| 087 | OBJECT | Energy Field |
| 088 | GEOMETRY | Tube Path |
| 089 | GEOMETRY | Sphere Matrix |
| 090 | PARTICLES | Toroidal Flow |
| 091 | SHADER | Pulsing Grid |
| 092 | PARTICLES | Cosmic Explosion |
| 093 | PARTICLES | Twinkling Stars |
| 094 | PARTICLES | Galaxy Emerald |
| 095 | SHADER | Lava Tunnel |
| 096 | GEOMETRY | Mandala 3D |
| 097 | OBJECT | Energy Beams |
| 098 | GEOMETRY | Cube Storm |
| 099 | PARTICLES | Final Fireworks |
| 100 | OBJECT | Centennial 💯 |

## How it works

Each scene is a factory function:

```js
function makeGalaxy() {
  const N = 30000;
  const pos = new Float32Array(N * 3);
  // ... build particles, mesh, etc ...
  scene.add(points);
  camera.position.set(0, 18, 38);
  return (t, dt) => {
    // called every frame with t = seconds since start
    points.rotation.y = t * 0.15;
  };
}
```

The factory builds the scene and returns a `tick(t, dt)` callback. The main loop calls it once per frame. Each standalone file in `code/scenes/` follows the same pattern.

## Creating a new scene

1. Copy `code/scenes/_template.html`
2. Replace the scene code between the `▼▼▼` and `▲▲▲` markers
3. Add a `make*` function and register it in the `SCENES` array in `threejs-reels.html`

## License

MIT — use, fork, ship in your own projects, even commercial. No attribution required (but appreciated).

## Acknowledgements

Built with [Three.js](https://threejs.org). Loaded from cdnjs / unpkg / jsdelivr (auto-fallback).
