# Project: Interactive 3D Desk Portfolio (Reinhardt Lubbe)

## Goal
A personal portfolio website for a junior software engineer, to be linked from his CV. The visitor lands in a 3D desk scene, can look around a limited angle, clicks the monitor to zoom in to a seated point of view, and then uses a modern desktop OS UI inside the monitor to browse CV content. Inspired by Henry Heffernan's portfolio (retro CRT desk), but with a modern, dark, ambient-lit theme instead.

Reference files (add to `/reference` in the project root):
- `desk-reference.jpg`: the target aesthetic (dark room, blue/purple wall glow, warm orange accent lamps, dual monitors on a walnut shelf, mechanical keyboard on a felt desk mat, digital clock, green neon sign, printer and Switch on the right).
- `cv.png`: the CV screenshot (content transcribed below).

## Tech stack
- Vite + React (JavaScript or TypeScript, TypeScript preferred)
- three, @react-three/fiber, @react-three/drei, @react-three/postprocessing
- gsap for camera transitions
- Deploy on Vercel (free) via a GitHub repo
- Run `npm run dev` and `npm run build` yourself to verify; fix errors before reporting back.

## Scene rules
- **Assets:** build everything from code primitives (boxes, cylinders, rounded boxes) with emissive materials. No external 3D models for now. Structure each object as its own component so models can be swapped for GLB files later.
- **Layout:** the desk is against a wall, so only the front is visible. Orbit is limited to roughly 180 degrees in front of the desk: restrict azimuth and polar angles, disable panning, limit zoom, enable damping.
- **Objects in the scene:** wall, walnut shelf, dual monitors (main landscape monitor centered, second smaller vertical monitor on the left), keyboard on the shelf and a mechanical keyboard on the desk, felt desk mat, mouse, controller, watch, tray with phone and glasses, warm lamp(s), a digital wall/desk clock, a green neon-style sign, printer on the right.
- **Lighting:** dark room, blue/purple ambient wall glow, orange and warm accent lights, bloom post-processing. Keep performance reasonable (limit the number of real-time lights, avoid heavy shadows).
- **Interactivity (strictly limited):**
  - The main monitor is interactive: hover shows a pointer cursor and a subtle highlight, click zooms the camera to a seated POV in front of the screen.
  - The lamp is interactive: click toggles a lighting mood (for example the blue/purple "night" mode and a warmer mode).
  - Nothing else in the scene is clickable.
- **Decorative but live:** the clock shows real current time (the user is in South Africa, UTC+2, but use the visitor's local time). The neon sign reads "OPEN TO WORK".

## Flow
1. **Loading, then a minimal lock screen** (modern, not retro terminal). Shows name, title, a subtle clock, and a "Click to enter" or "Unlock" interaction. A note that it is best on desktop.
2. **3D scene** with limited orbit and a short hint ("Click the monitor").
3. **Zoom transition** (GSAP camera tween of position and look-at) to a seated POV. A visible Back/Exit control returns to the room view. Escape key also exits.
4. **Screen UI**, rendered with drei `<Html transform>` (or CSS3DRenderer) pinned to the monitor so it is real, interactive React. Modern macOS-style desktop: gradient wallpaper, menu bar with live clock, a dock. **Every CV page is opened from the dock** as a window (draggable and closable if practical): About, Education, Skills, Experience, Projects, Certifications, Contact.
5. The second vertical monitor is decorative: for example a terminal-style panel with a typing animation ("currently learning", or a mock git log).
6. **Mobile fallback:** on small screens or touch devices, skip the 3D scene and show a simplified 2D version of the same OS UI (the original also warns that it is best on desktop).

## Build phases (stop and let the user test after each)
1. Project setup, lock screen, basic scene (wall, shelf, monitors, desk mat, keyboard), glow lighting, limited orbit.
2. Zoom-in transition, screen embedding, back/exit control.
3. The OS UI and all CV content pages from the dock.
4. Remaining props, lamp toggle, clock, neon sign, bloom tuning.
5. Polish: loading screen, mobile fallback, accessibility basics, SEO meta tags, deploy to Vercel.

Commit to Git after each working phase.

## Content (from the CV)

**Name:** Reinhardt Lubbe
**Title:** Software Engineer
**Phone:** 0721882218
**Email:** reinhardt.lubbe@gmail.com
**GitHub:** (add profile URL here)
**CV download:** (optional, add PDF to /public and link it from About/Contact)

**Professional profile:**
Motivated BSc Information Technology (Software Engineering) student with hands-on experience in software development, relational database design, SQL and backend systems. Experienced in developing data-driven applications, implementing database schemas and migrations, and building data processing and analytics solutions. Practical industry exposure through Swordfish Software, complemented by academic projects involving mobile application development, data normalisation and budget forecasting. Passionate about solving real-world problems through efficient, scalable and reliable software solutions.

**Education:**
- 2023-2026: Eduvos, Bachelor of Science in Information Technology. Relevant areas: Software Engineering, Database Systems, Web Development, Network Security, Mobile Application Development, Systems Analysis and Design.
- 2017-2021: Die Hoërskool Menlopark, matriculated with 3 distinctions.

**Skills:**
- Programming languages: Python, JavaScript, PHP, HTML5, CSS3
- Databases: PostgreSQL, MySQL, SQLite
- Frameworks and technologies: React Native, Expo, REST APIs
- Software and tools: GitHub, Git, Visual Studio Code, IntelliJ, Android Studio

**Projects:**
1. **PIM Analytics: Data Analytics and Budget Forecasting Application** (Final-year group project, Eduvos, 2026, GitHub repository link to be added)
   - Mobile-first analytics app for Planit Media that standardises advertising data from multiple platforms, generates campaign performance dashboards and supports data-driven budget forecasting.
   - Designed and implemented the SQLite relational database schema and versioned database migrations.
   - Developed backend services supporting data ingestion, validation, normalisation and storage.
   - Implemented data processing logic to identify duplicates, manage invalid records and maintain data integrity.
   - Contributed to SQL-based data aggregation and analytics functionality supporting KPI dashboards and budget forecasting.
   - Collaborated with a three-member development team to integrate backend services with the mobile application.
   - Tech stack: TypeScript, React Native, Expo, SQLite, SQL.
2. **FluxConnect: Customer-to-Customer Marketplace** (Software development project)
   - Designed and developed a database-driven web application enabling users to buy and sell products directly through an online marketplace.
   - Implemented user account management, product listings and search functionality.
   - Developed shopping cart and order management features.
   - Integrated relational database functionality to manage application data.
   - Built a responsive user interface for an accessible shopping experience.
   - Technologies: PHP, MySQL, JavaScript, HTML5, CSS3.

**Experience:**
- **Swordfish Software**: Software Development and Business Systems Exposure (2023-Present, results link to be added)
  - Gained practical exposure to enterprise software development and business systems within a company providing technology solutions to the financial services and collections industries.
  - Observed enterprise software development workflows, including system implementation, testing and client solution delivery.
  - Gained insight into the software development lifecycle, requirements analysis and the operation of large-scale business applications.
  - Worked alongside technical and business teams to understand how software solutions address operational challenges.
  - Developed an understanding of enterprise applications, data management and software integration in a commercial environment.

**Certifications:**
- Udemy: Python Zero to Hero
- LearnFast: Assessor Certification
- Eduvos: Top Achiever Certificate

**References:** available on request. Do NOT publish the referee's phone number or email on the public site.

## Code conventions
- Functional React components and hooks, one component per file, sensible folder structure (`src/scene`, `src/os`, `src/ui`, `src/data`).
- Keep all CV content in a single data file (`src/data/content.js` or `.ts`) so the pages and the mobile fallback share it.
- Comment non-obvious 3D math (camera positions, angle limits) so values are easy to tweak.
- Expose key tweakable constants (orbit limits, camera positions, colours, light intensities) at the top of their files.
