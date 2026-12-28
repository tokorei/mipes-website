# MIPES website

[MIPES](https://tokorei.github.io/mipes-website/) stands for **Multi-unit Integrated Performance & Engagement System** (多单位综合对抗与效能评估系统). The bilingual website introduces collective training, shows equipment in a [field exercise](https://tokorei.github.io/mipes-website/catalogue.html#field) and provides product specifications.

The `main` branch contains the source in `dist/`. GitHub Pages serves a copy of that directory from the root of `gh-pages`.

Serve `dist/` with a local HTTP server to review motion and interactions. For example, run `python3 -m http.server 8863 --bind 127.0.0.1 --directory dist` from this directory, then open [the field exercise](http://127.0.0.1:8863/catalogue.html#field). The HTML pages can also be opened directly. Using a single local origin lets the browser remember language selection across pages.

## Current interaction

Select either highlighted soldier, the tank on the left, the armoured vehicle on the right, the instructor’s tablet or the simulated ordnance on the ground. Choose a marker or a row to inspect it. **Back to exercise** returns to the wide view. Escape closes a detail first and then returns to the wide view. Pause stops the camera and atmospheric motion. System preferences for reduced motion are respected.

See [the navigation guide](NAVIGATION.md) for the sections and entry points. The briefing form copies a request locally. The brochure questionnaire unlocks a local summary PDF for testing. Neither form sends an email.

## Logo status

The header and footer use the same round M badge and adjacent “MIPES” text. See [the logo audit](LOGO_AUDIT.md).
