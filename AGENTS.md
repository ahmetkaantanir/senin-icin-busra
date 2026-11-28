# AGENTS.md

## 1. Project identity

Project name: Senin İçin, Büşra

This project is a romantic, cinematic, interactive
web experience prepared specifically for Büşra.

The application must feel like a personal digital
fairytale rather than an ordinary website.

The primary language of the interface is Turkish.

## 2. Mandatory technology constraints

Use only:

- HTML5
- CSS3
- Vanilla JavaScript
- Native ES Modules
- Canvas 2D
- SVG
- Native browser APIs

Do not introduce:

- React
- Vue
- Angular
- Backend services
- Databases
- Authentication services
- Paid APIs
- Paid hosting
- Custom domain requirements
- Analytics or tracking services
- Unnecessary third-party libraries
- Mandatory build tools

The website must run on GitHub Pages.

All production assets should be local and
referenced through relative paths.

Development-only testing tools may be used when
necessary, but must not become runtime dependencies.

## 3. Core experience

Implement seven complete scenes:

1. Cinematic introduction.
2. Interactive animated love letter.
3. Interactive tulip garden.
4. Interactive star discovery.
5. BÜŞRA acrostic poem.
6. Mathematical particle heart.
7. Romantic finale and hidden surprise.

All scenes must be connected through a
centralized scene management system.

Do not leave incomplete scenes, dead buttons,
placeholder functionality or unfinished TODOs.

## 4. Design requirements

The visual direction must be:

- Romantic
- Cinematic
- Elegant
- Dreamlike
- Magical
- Personal
- Mobile-first

Use dark purple backgrounds, soft pink accents,
lavender stars and warm golden fireflies.

Avoid excessive neon effects, generic templates,
corporate dashboards and unrelated UI elements.

Use the approved design tokens in variables.css.

## 5. Content requirements

All romantic texts must be centralized in:

js/data/content.js

Do not invent personal memories, relationship dates
or other unknown facts about the couple.

Preserve Turkish characters correctly.

Use UTF-8 encoding in all source files.

The recipient's name must be spelled Büşra.

## 6. Architecture

Keep modules small and focused.

Use the following directories:

- css/
- js/core/
- js/scenes/
- js/effects/
- js/data/
- js/utils/
- assets/
- tests/
- docs/

Each scene should support an appropriate lifecycle:

- init()
- enter()
- exit()
- reset()

Initialize permanent listeners only once.

Release temporary resources when leaving scenes.

## 7. Animation requirements

Use requestAnimationFrame for continuous motion.

Use delta-time calculations.

Prefer transform and opacity for DOM animations.

Use Canvas for high-density decorative particles.

Use SVG for scalable decorative shapes.

Avoid creating excessive DOM nodes.

Support reduced-motion preferences.

Pause unnecessary animation when the page is hidden.

Avoid uncontrolled animation loops.

## 8. Interactive garden

Create nine interactive tulips.

Each tulip must reveal a unique romantic message.

Use a Set to track discovered flowers.

Repeated interaction must not increase progress.

Include butterflies and golden fireflies.

All flowers must be accessible using touch,
mouse and keyboard input.

Unlock the garden surprise after all nine
flowers have been discovered.

## 9. Interactive stars

Create eight discoverable stars.

Each star must contain a meaningful message.

Track discoveries using a Set.

Connect the stars into a heart constellation
after all eight stars have been discovered.

The interactive stars must be accessible buttons.

## 10. Acrostic poem

The acrostic must spell BÜŞRA.

Reveal each line with a gentle animation.

Preserve the poem in the central content file.

Make the poem readable without animations.

## 11. Particle heart

Use mathematical parametric heart equations.

Do not replace the particle animation with
a static heart image on supported devices.

Particles must smoothly converge to target points.

Provide touch or click interaction to disperse
and reassemble the heart.

Adjust particle counts according to performance.

Use an accessible static alternative when needed.

## 12. Audio

Audio must be optional.

Never rely on autoplay.

Start music only after a user interaction.

Handle rejected play() promises.

Provide mute and unmute controls.

Use only properly licensed or original audio.

Do not download copyrighted music without permission.

If audio assets are unavailable, keep the
experience functional in silent mode.

## 13. Mobile and accessibility

Support viewport widths starting at 320px.

Avoid horizontal overflow.

Make interactive controls at least 44px by 44px.

Respect device safe-area insets.

Support keyboard navigation and visible focus.

Use semantic HTML and accessible names.

Do not disable browser zoom.

Respect prefers-reduced-motion.

Do not make hover the only interaction method.

## 14. Performance

Target good performance on mid-range mobile phones.

Keep initial resources lightweight.

Use optimized SVG, WebP and WOFF2 assets.

Do not load audio before it is requested.

Limit Canvas device pixel ratio when appropriate.

Pause inactive scene animations.

Avoid duplicated event listeners and memory leaks.

Performance targets must be measured, not invented.

## 15. Privacy and security

Do not collect personal information.

Do not request location, microphone or camera access.

Do not add analytics or tracking.

Do not include secrets, tokens or private credentials.

Avoid unsafe HTML insertion.

Do not use eval or new Function.

Use textContent for plain text rendering.

Do not claim that a public static site is private.

LocalStorage is optional and must fail gracefully.

## 16. GitHub Pages compatibility

Use relative paths for all project assets.

Do not assume deployment at the domain root.

Do not require server-side routing.

The project must work at:

https://USERNAME.github.io/senin-icin-busra/

Include a .nojekyll file.

Document deployment instructions in README.md.

Do not publish sensitive personal material.

## 17. Testing

Test the following:

- All seven scenes.
- Forward and backward navigation.
- Repeated rapid clicks.
- Letter opening.
- All nine flower discoveries.
- All eight star discoveries.
- Acrostic spelling.
- Particle heart interactions.
- Restart functionality.
- Audio failure handling.
- Storage failure handling.
- Reduced motion.
- Keyboard interaction.
- Mobile layouts.
- GitHub Pages relative paths.

Test actual behavior before reporting success.

Do not claim that tests passed if they were not run.

## 18. Working procedure

Before editing:

1. Inspect the existing repository.
2. Read AGENTS.md and project documentation.
3. Understand current files and working features.
4. Identify missing assets and requirements.

During implementation:

1. Preserve working functionality.
2. Use modular, readable code.
3. Implement complete interactions.
4. Keep paths and imports consistent.
5. Handle errors gracefully.
6. Avoid unnecessary dependencies.

After implementation:

1. Review the repository changes.
2. Run available tests.
3. Check for console errors.
4. Verify mobile layouts.
5. Verify deployment compatibility.
6. Update README.md.
7. Report completed and unverified requirements.

Do not silently remove requirements.

Do not silently replace real features with mocks.

Do not delete unrelated user files.

## 19. Definition of done

The project is complete only when all seven
scenes are implemented and interconnected.

Every visible interactive control must work.

The experience must remain usable without sound.

The content must be easy to personalize.

No backend, database or paid service may be required.

Known issues and missing assets must be reported.

The final repository must be ready for
GitHub Pages deployment.
