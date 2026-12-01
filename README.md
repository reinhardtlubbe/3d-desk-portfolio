# Interactive 3D Desk Portfolio

[![Reinhardt Lubbe · Software Engineer · Interactive 3D portfolio](public/og-image.png)](https://3d-desk-portfolio.vercel.app)

**Live site: [3d-desk-portfolio.vercel.app](https://3d-desk-portfolio.vercel.app)**

The personal portfolio of **Reinhardt Lubbe**, software engineer. Instead of a static CV page, visitors
land in a softly lit 3D desk scene in the browser, sit down at the monitor, and browse the CV inside a
working macOS-style desktop that runs as live React on the screen.

---

## Contents

- [What it does](#what-it-does)
- [Tech stack](#tech-stack)
- [How it works](#how-it-works)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Updating the content](#updating-the-content)
- [Customising the scene](#customising-the-scene)
- [Performance](#performance)
- [Accessibility](#accessibility)
- [Deployment](#deployment)
- [Credits](#credits)
- [Licence](#licence)

---

## What it does

1. **Lock screen.** Name, title, profile photo and a live clock. A progress bar tracks the 3D scene
   loading in the background; *Click to enter* appears once it has rendered.
2. **3D room.** A dark desk lit by a blue/purple wall glow, with a limited orbit (about ±55° around the
   front; no panning). A hint tells first-time visitors what to do.
3. **Sit down at the monitor.** Click or right-click the main monitor, or scroll / pinch in anywhere, and
   the camera glides to a seated view sized to fill the window. **Esc**, scrolling out, or the
   *Back to room* button stands you back up.
4. **Desktop OS.** A wallpaper, a menu bar with a live clock, and a dock. Each CV section opens from the
   dock as a window you can drag, minimise, maximise and close:
   About · Education · Skills · Experience · Projects · Certifications · Contact.
5. **Phones and touch devices** skip the 3D scene and get the same desktop full screen, with full-screen
   windows (three.js is never downloaded).

Small details:

- **Lamp mood toggle:** clicking the lamp cross-fades the room between a blue/purple *night* mood and a
  warm *sunset* mood.
- **Live props:** a seven-segment LED clock showing the visitor's local time, a glowing
  *OPEN TO WORK* sign, and a portrait monitor whose terminal types out commands on a loop.
- **Projects** have stat tiles, expandable details and themed SVG diagrams (application flow and system
  architecture for PIM Analytics).
- **Certifications** open the certificate scans in an in-window viewer.
- **CV download** (PDF) on the About and Contact pages.

## Tech stack

| Area | Technology |
|---|---|
| Language | TypeScript |
| UI | React 19 |
| 3D | three.js via React Three Fiber, drei helpers, postprocessing (bloom, vignette) |
| Animation | GSAP (camera and lighting transitions) |
| Build | Vite |
| Hosting | Vercel, with automatic deploys from `main` |

No 3D modelling tool was needed: most of the scene is built in code from primitives (boxes, cylinders,
rounded boxes, canvas textures). A few props use downloaded CC BY models; see [Credits](#credits).

## How it works

```mermaid
flowchart LR
    A[main.tsx] --> B{App: phone or touch?}
    B -->|no| C[Scene3DApp]
    B -->|yes| D[MobileApp]
    C --> E[LockScreen]
    C --> F["Experience (lazy-loaded chunk)"]
    F --> G[Room, desk, props, lighting]
    F --> H[CameraRig]
    F --> I["MainMonitor + drei Html (transform)"]
    I --> J[Desktop OS]
    D --> E
    D --> J
    J --> K[Windows → CV pages from content.ts]
```

- **One desktop, two hosts.** `src/os/Desktop.tsx` fills whatever container it is given. In 3D it is
  rendered through drei's `<Html transform>` and pinned to the monitor surface at 1240 × 720 CSS px; on
  phones it fills the viewport in a compact layout.
- **Pointer routing.** In the room view the HTML screen ignores the pointer, so hover and clicks reach the
  3D monitor underneath. Once seated, the desktop becomes a normal interactive web page.
- **Camera.** `CameraRig.tsx` wraps OrbitControls with limits and runs a GSAP tween to a seated pose
  computed from the monitor size, the field of view and the window's aspect ratio, so the screen always
  fits. It returns you to wherever you were standing.
- **Zoom gesture.** `useZoomGesture.ts` listens on the window: scrolling or pinching in sits you down;
  scrolling out stands you up, except over a window (`[data-scroll-region]`), where it scrolls the content.
- **Lighting moods.** `moods.ts` defines both palettes. A single GSAP-tweened blend value (0 → 1) is read
  every frame by the lights, wall glow and lamp, so everything cross-fades together.
- **Downloaded models.** `FittedModel.tsx` scales any glTF to a real-world size, centres and anchors it,
  and tames materials that would be costly or render black without an environment map. `ModelSlot.tsx`
  shows the code-built prop while a model loads, or if it ever fails, so the scene never breaks.

## Project structure

```
public/
  models/           glTF models (CC BY; see Credits)
  certificates/     certificate scans shown in the Certifications window
  poster.png, poster_2.png, profile.png, Reinhardt-Lubbe-CV.pdf, og-image.png, favicon.svg
src/
  App.tsx           picks the 3D experience or the mobile fallback
  Scene3DApp.tsx    lock screen → 3D room → seated desktop; loading progress
  MobileApp.tsx     lock screen → full-screen desktop
  data/
    content.ts      ALL CV content: profile, education, skills, projects, experience, certifications, credits
  hooks/            clock, mobile detection, reduced motion, zoom gesture
  ui/               lock screen, scene overlay (hint, back button), avatar
  os/               the desktop: menu bar, dock, windows, app list
    pages/          one component per CV section
    diagrams/       themed SVG diagrams used in project details
  scene/
    Experience.tsx  the <Canvas> and everything in it
    layout.ts       positions and sizes of every object (metres)
    CameraRig.tsx   orbit limits and the seated-view tween
    Lighting.tsx, WallGlow.tsx, moods.ts, Effects.tsx
    objects/        one component per code-built object (desk, monitors, lamp, clock, sign, …)
    models/         wrappers that place downloaded models, with code-built fallbacks
    textures/       procedural canvas textures (walnut, felt, wallpaper, animated terminal)
```

## Getting started

Requires **Node.js 20.19+** (22 recommended).

```bash
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # type-check, then production build into dist/
npm run preview    # serve the production build locally
```

## Updating the content

All CV text lives in **`src/data/content.ts`**, shared by the 3D desktop and the mobile version.

| To change | Edit |
|---|---|
| Name, title, summary, contact details, GitHub link | `profile` |
| Profile photo | replace `public/profile.png` (square, at least 400 × 400 px) |
| CV download | replace `public/Reinhardt-Lubbe-CV.pdf` (`profile.cvUrl`) |
| Education, skills, experience | `education`, `skills`, `experience` |
| Projects (overview, stats, bullets, details, diagrams, links) | `projects` |
| Certifications and their scans | `certifications`, plus images in `public/certificates/` |

Empty strings hide things: a project without a `url` shows no repository link, and so on.

> **Privacy:** referee contact details are intentionally kept off the site. The original CV (which
> includes references) and design references live in the git-ignored `refrences/` folder.

## Customising the scene

- **Positions and sizes:** `src/scene/layout.ts`. Every object reads from it; units are metres, with
  the origin at the centre of the desk top (+x right, +y up, +z toward the viewer).
- **Camera limits and timing:** constants at the top of `CameraRig.tsx` and `timing.ts`.
- **Colours and light strengths per mood:** `moods.ts`. Bloom and vignette: `Effects.tsx`.
- **Posters:** drop an image in `public/` and add an entry to `POSTERS` in `layout.ts`. Frames size
  themselves to the image.
- **Swapping in a 3D model:** save a `.glb` in `public/models/`, then add a wrapper in
  `src/scene/models/` that renders `<FittedModel url=… size=… />` inside a `<ModelSlot>` with the
  code-built prop as its fallback. Prefer **CC0 or CC BY** models and add CC BY credits to
  `modelCredits` in `content.ts`. Avoid licences that forbid redistributing the file (for example
  Sketchfab's Standard licence): this repository and the site serve model files publicly.

## Performance

- The 3D scene is **lazy-loaded** in its own chunk, so the first paint needs under 90 kB of gzipped
  JavaScript; phones never download three.js.
- **Few real-time lights** (four plus ambient) and **no shadows**. Most of the glow comes from additive
  wall sprites, emissive screens and bloom.
- Keyboards are drawn with **instanced meshes** (one draw call per keyboard).
- Downloaded models are kept small: textures resized to their on-screen size, unseen normal maps
  removed, and costly transmission (glass) materials replaced with plain transparency.

## Accessibility

- Fully usable from the keyboard: **Enter** unlocks, a *Use the computer* control appears in the room,
  focus moves to the dock when seated, new windows take focus, and **Esc** returns to the room.
- `prefers-reduced-motion` shortens camera and lighting transitions and turns off UI animation.
- The 3D canvas has a text description; windows, the dock and the lock screen use proper roles and labels.
- A `<noscript>` summary is included for browsers without JavaScript.

## Deployment

The site is hosted on **Vercel** and connected to this repository: every push to `main` builds and
deploys to production automatically (framework preset *Vite*, build command `npm run build`, output
directory `dist`).

SEO and sharing: page title and description, Open Graph and Twitter card tags with `og-image.png`,
JSON-LD `Person` data, `robots.txt`, `sitemap.xml` and a canonical URL. If the domain changes, update the
absolute URLs in `index.html`, `public/robots.txt` and `public/sitemap.xml`.

The site's earlier address, `cv-3d-desktop.vercel.app`, still works: `vercel.json` permanently redirects
(308) every request on that host to the same path on `3d-desk-portfolio.vercel.app`, so old links keep
working.

## Credits

3D models, all licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and resized and
scaled for this scene:

- [Headphones](https://sketchfab.com/3d-models/headphones-77cf27e3b72540929ad02cc44f4f806b) by
  [j](https://sketchfab.com/gmanfromhl2)
- [Magic Trackpad 2](https://sketchfab.com/3d-models/magic-trackpad-2-2757ac3ae4614f2cb9f4ff255c72a807) by
  [EwanLejkowski](https://sketchfab.com/EwanLejkowski)
- [Assignment 8: Plant](https://sketchfab.com/3d-models/assignment-8-plant-4e4e9400cb95484e874daf37fa1a3f18)
  by [Teague McGinn](https://sketchfab.com/mcginn3)
- [ps5 controller](https://sketchfab.com/3d-models/ps5-controller-f75caead1dc1474195eb32a7f4c71117) by
  [Fred Drabble](https://sketchfab.com/FredDrabble)
- [Wristwatch](https://sketchfab.com/3d-models/wristwatch-b2cebe689c7b4010b6f87c3ad3ceb1a5) by
  [SamRi](https://sketchfab.com/Samiri)

Fonts: [Inter](https://rsms.me/inter/) and [JetBrains Mono](https://www.jetbrains.com/lp/mono/), via
Google Fonts.

## Licence

No open-source licence has been chosen for this repository's code yet, so it is not licensed for reuse.
The CV content, photos and certificate scans are personal and may not be reused. Third-party 3D models
remain under their own licences, listed above.
