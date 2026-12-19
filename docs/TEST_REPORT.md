# ILAE v0.1.0 · private candidate verification
19 December 2026 · Debian 13 x64, Node 24.24.0, npm 11.21.3, Astro 7.5.2, TypeScript 5.9.3. Baseline empty. Source identifiers are in docs/evidence/review.json. Full package digests and post-packaging results are external to avoid hashing the receipt into itself.

## Executed checks

| Run | Expected and observed | Evidence |
|---|---|---|
| npm run build | Custom safety lint and JS syntax checks, Astro strict diagnostics 0 errors/warnings, Vitest 14/14 in 773 ms. Public build 6 pages in 1.32 s, 72 internal references and 78 files. Unsigned learning paths absent. | tests/core.test.ts, docs/evidence/dist.json |
| npm run review | 16 pages in 1.58 s, 299 internal references, 88 files. All local links, fragment targets, CSS resource URLs and emitted IDs checked. All 296 concept leaves matched, one chapter. | docs/evidence/review.json |
| npm run fixture | Disposable approved build 16 pages, syllabus alone 15, withdrawal 6. No production file or Git authorization modified. Each stage rebuilt and rechecked. | scripts/fixture.mjs |
| npm run browser | Chromium 158.0.8127.0 (10.53 s), Firefox 162.0.1 (8.53 s), WebKit 27.2 (10.61 s) passed. | docs/evidence/browser.json |
| node scripts/preview.mjs and node scripts/local-check.mjs | Local reviewer opened, syllabus → chapter, level, 13 MathML expressions, figure and disclosure worked without external requests. | scripts/local-check.mjs |
| npm audit | Initial six moderate reports via css-what. Locked patched 8.1.0 and rebuilt. Repeat reported 0. | package-lock.json, docs/SECURITY.md |

Review builds use a local gzip HTTP server and the Pages header rules. T-001 anonymous navigation, T-003 equations (12 displays plus inline), T-006 stale signatures, T-022 malformed cases, T-024 denied storage, T-025 to T-027 mobile, keyboard and preferences covered within implemented scope. T-005 and T-023 have local fixtures only. Cases include duplicate IDs, wrong year, invalid topic status, parent/self reference, bad category, missing mapping, unsafe URL, SVG markup, invalid TeX, unknown option, reversed range and skipped unavailable neighbours. No privileged endpoint exists to test for authentication, revocation or service origins.

Six emulated widths 320/360/390/768/1280/1440, landscape 844×390, 200% root text stress at 320, reduced motion, touch, keyboard, Escape focus, six levels, all nine disclosures, mode persistence/reset, 404, denied storage and already-loaded page while disconnected. No offline reload support. Axe 4.14.1 WCAG A/AA tags on Chromium home, expanded tree and chapter in each theme returned zero violations after fixing accessible names. Fixed level selector width and test-lint self-match. Review screenshot captures in docs/evidence are Chromium 1440×960 (home, syllabus, chapter) and 390×844 Reading (mobile). Visually reviewed captures and the nine-page A4 print layout after eliminating a blank page. No automated result establishes WCAG conformance.

Cold Chromium lab sample 1280×860 local gzip, 118,561 bytes overall, including 42,785 Noto font bytes and 48,899 KaTeX font bytes plus math stylesheet. LCP 180 ms, CLS 0.0553, click to two animation frames 97.6 ms. One run on a cloud machine. Neither INP nor field percentiles were measured. Compare the raw resource entries before interpreting variation.

## Scientific checks

Sources are master §3 rounded targets, [MIT Fluids 3](https://web.mit.edu/16.unified/www/SPRING/fluids/Spring2008/LectureNotes/f03.pdf) for the angular relation and [Fluids 4](https://web.mit.edu/16.unified/www/SPRING/fluids/Spring2005/Lecture_Notes/f04.pdf) for parabolic geometry. Compute 2π times the angle difference after conversion to radians. The first comparison uses absolute tolerance 0.00001. Residual is calculated minus reference. Units are degrees at input and dimensionless at output.

| α | αL0 | Reference | Computed | Residual |
|---:|---:|---:|---:|---:|
|-5|0|-0.54831|-0.548311356|-1.36e-6|
|0|0|0|0|0|
|2|0|0.21932|0.219324542|4.54e-6|
|5|0|0.54831|0.548311356|1.36e-6|
|8|0|0.87730|0.877298169|-1.83e-6|
|3|-2|0.54831|0.548311356|1.36e-6|
|-2|-2|0|0|0|

The independent degree expression uses π²/90, with a maximum difference of 3.33e-16 across 1,001 noninteger inputs against a 1e-14 tolerance. A 4,096-point midpoint integral returned −0.040000000000000015 rad for two percent parabolic camber, residual below 1e-13 against −0.04. Dynamic pressure times chord has N/m units. Multiplication by 0.219324542 yields 59.22 N/m at 540 Pa and 0.5 m. Inverting 0.40 at 1° gives −2.648°. Checks give B, A+C and 0.328986813. Examples tested to their displayed decimal places. See docs/evidence/science.json and lesson explanations. These are arithmetic and ideal model checks. They do not predict experimental error, separation or flight safety.

## Pending
Hosted Actions and Pages results, folder permission prompt on the owner's device, sign-off, real HTTPS/CSP and live rollback require account access and separate publication permission. No external changes made. Physical mobile, low-power hardware, actual Safari/Edge/Chrome, prior major versions, manual assistive technology, full network throttling and side-by-side SEBI visual comparison remain unverified. Chromium used a separately supplied Linux headless binary because the standard browser download was blocked. Firefox and WebKit ran through Playwright, with missing system libraries supplied in temporary scratch. Hosted CI uses the standard browser installer. External source pages were reviewed separately, not crawled on every build.
