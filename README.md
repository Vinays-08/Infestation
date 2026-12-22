# Infestation 3.5

Open Infestation-Demo.html in Chrome and press Release a roach for an offline preview. No installation needed for the preview.

## Chrome extension

1. Extract the archive. Open chrome://extensions and turn on Developer mode.
2. Choose Load unpacked and select the inner Infestation folder containing manifest.json.
3. Pin Infestation and click its icon while viewing a regular website. Alt+Shift+I is a suggested shortcut if available. A ! badge indicates an error. Hover the icon for details.

## Controls

- Start with a single cockroach. Choose Ant trail, Beetles, Spiders, Caterpillars, Ecosystem or Invasion (28 animals). The +1 control adds up to 70.
- Move close to startle. Click to lure the group. Hunt changes clicks to catching. Switch it off to lure again.
- Auto quality switches to Lite for large crowds or slow frames; click the quality button to choose Full, Lite, or Auto. Tap 1× to cycle magnification. Sound is an optional quiet, rate-limited rustle.
- P pauses, H hides or restores the control strip, Esc exits. Reset starts the selected scene again. Switching tabs or resizing closes the scene.

## Scope

Each launch uses activeTab and scripting to inspect visible element bounds and display a temporary local snapshot of the viewport. It can contain private visible content. No network requests, screenshot files, analytics or persistent storage are used by the extension. Underlying sites can still update. Avoid sensitive tabs. Interact with the site after exiting. Internal Chrome pages and other restricted tabs are unsupported.

Procedural 2D rendering with original illustrated bodies and articulated limbs. Bite marks use nearby background colours. Textures, gradients, embedded frames, live video and very complex sites can show seams. This is an illusion. No actual page data is consumed. This is a stylized simulation with accelerated movement.

## Development

No build needed for the extension. From the extracted root, run python tests/build.py to regenerate the demo. For browser checks install playwright-core@1.49.1, set CHROMIUM to a Chromium executable, then run node tests/test.cjs. This checks the standalone scene and a local PNG overlay. Verify the toolbar launch manually in Chrome.

## 3.5

Insects can overlap anywhere. A small, bounded spacing force applies to roaming insects and never blocks work, letter carrying, landing, or feeding. Ants deliver to several points near the nest and keep moving when waiting for letters. Invasion starts with 28 insects. Auto quality reuses cached animation poses and caps overlay resolution in large scenes. Full retains live detailed animation. Use +1 to grow the swarm up to 70 if your device can handle it.

Run node tests/spacing.cjs to stress a deliberately clustered group of 70 insects and verify ant deliveries.

## 3.4.1

Fixed accumulated insect trails on transparent or partially transparent tab captures. Each animation frame clears the complete overlay before rendering the edited snapshot and insects. Reset clears the snapshot buffer too. Run node tests/trails.cjs for transparency and high-DPI regression checks.

## 3.4

Choose Speed to run at 0.25×, 0.5×, 1×, 1.5× or 2×. The separate size button controls magnification. Try Spiders on a page with visible text. Wait for the first letter to hang. The spider leaves the landing path clear, reacts to the vibrating silk and wraps the fly before feeding. The status shows the hunt stage on wider screens. Hunt mode lets you catch insects manually and disables automatic fly replacement.

Run node tests/hunt.cjs with the same Chromium setup to check slow motion and consecutive captures at high magnification.

## 3.3

This older release separated insects strictly. Version 3.5 replaces strict placement with permissive spacing. Crowded scenes still limit magnification automatically and the size button shows the effective magnification.

## 3.2

Ants carry visible letters to the nest. Beetles nibble one edge and move on. Spiders collect letters and hang them on silk. A fly must land on a suspended letter before the spider catches and feeds on it. Seeds have been removed. Try Spiders on a text-rich page.

Web structure reference: https://australian.museum/learn/animals/spiders/silk-the-spiders-success-story/
Visible text is measured locally. Text in pictures and protected frames is not separated. Font rendering and uneven backgrounds may leave seams. The overlay does not change the site's stored content.

### 3.1 · Freeze fixes
Lite rendering is available for high-density displays or large groups. This simplifies the shadows, legs and antennae and caps the overlay resolution at 1x. Switching rendering modes resumes playback. Reset starts a new scene. If repeated rendering errors occur, use Restart scene or Esc.

Run node tests/controls.cjs with the same Chromium setup as tests/test.cjs to test repeated changes with mocked Chrome tab APIs. Chrome toolbar activation needs separate manual verification.
