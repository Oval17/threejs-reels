# scenes/

Each file is a fully self-contained HTML page that renders one scene. Open in a browser, no build step needed.

```
scenes/
├── 01_galaxy_spiral.html
├── 02_particle_morph.html
├── 03_aurora_wave.html
├── ...
```

## Open one locally

```bash
open scenes/01_galaxy_spiral.html
```

## Embed in your own site

Copy the file and link to it:

```html
<iframe src="scenes/01_galaxy_spiral.html" width="540" height="960"></iframe>
```

Or extract just the `<script>` block — each scene depends only on `THREE` from a CDN.

## Make your own

Each file follows the same shape:

```js
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, w / h, 0.1, 2000);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });

// build your scene here
scene.add(/* ... */);

function tick(t, dt) {
  // animate
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
```

Drop new files in this folder, then add them to the registry in `../../threejs-reels.html` if you want them in the reel player.
