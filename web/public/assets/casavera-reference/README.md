# CASAVERA scroll frame pack

This pack contains two frame sets for a luxury architectural scrollytelling prototype.

## Recommended website sequence

Use **`room-build/frames/`** as the primary scroll-controlled sequence. It contains 25 text-free frames in order, showing one consistent luxury living-room viewpoint moving from an unfinished shell toward a fully furnished interior. The images are exported as 1280×720 WebP files and named `frame-001.webp` through `frame-025.webp`.

Use **`storyboard-exploded/frames/`** as a 16-scene visual storyboard. It includes the material reveal, architectural formation, room types, an exploded construction view (frame 013), reassembly (frame 014), the studio process and the final brand frame. This set is a storyboard reference with generated editorial lettering embedded in the panels; it is not the clean primary scroll sequence.

## Quick preview

Open `scroll-demo.html` using a local development server from this folder. The demo scrubs the 25 room-build frames based on scroll position. For Vite, copy this pack into `public/casavera/` and adjust the demo paths if needed.

## React / Vite integration

The frame images are intended to live in:

`public/casavera/room-build/frames/frame-001.webp` … `frame-025.webp`

A scroll section should be about 400–500vh tall with a sticky 100vh canvas. Convert section scroll progress (0–1) to a frame index:

`frameIndex = Math.round(progress * (25 - 1))`

Preload the images, draw the selected frame to a canvas, and use `requestAnimationFrame` to avoid drawing on every raw scroll event. Preserve a reduced-motion fallback and avoid loading the secondary storyboard sequence on the initial page load.

## Important production note

These are AI-generated storyboard/keyframe assets, not a continuous 3D render or 25 independently rendered 4K frames. The primary set has been upscaled from a 5×5 composite to 1280×720 WebP for prototyping. For a final high-end production experience, render or generate the in-between frames individually at native 1920×1080 (or higher), keeping the same camera, room geometry, lighting and materials across the sequence. A real 3D scene driven by GSAP ScrollTrigger / Three.js will provide smoother parallax, lighting and camera motion than still-frame scrubbing alone.

## Brand direction

The generated visual direction uses warm ivory / Calacatta-style marble, champagne brass, walnut joinery, and restrained Verde Imperial green accents. Check the live website's exact brand assets, logo and official colour values before publishing.
