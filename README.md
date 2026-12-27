# Mahmood Hammood — AI & Automation Portfolio

A static React/Vite technical portfolio with twelve project pages, interactive conceptual system/data-flow diagrams and 28 predefined sample scenarios. No backend, API keys, paid model usage, database, external fonts, analytics or remote API calls. The interface supports English and German; technical sample payloads remain in English intentionally.

## Run locally (Windows / macOS / Linux)

Install Node.js 20.19+ or a recent compatible LTS release. Open a terminal in the folder containing package.json:

```bash
npm ci
npm run dev
```

Open the localhost URL printed by Vite.

Production build:

```bash
npm run build
npm run preview
```

## Publish yourself

1. Extract the archive and upload the **contents** of this folder (including package.json, package-lock.json and vercel.json) to your GitHub repository. Do not upload node_modules or dist.
2. In Vercel, import your repository as a Vite project. If the project is in a nested folder, set Root Directory accordingly.
3. Build command: `npm run build`; output directory: `dist`; install command: `npm ci`.
4. No environment variables are required. The site uses hash-based routes, so direct project links work on static hosting without server rewrites.

## Edit content before going public

- **src/data.js**: all project descriptions, technologies, diagram steps, simulated inputs/outputs and translations. Add a verified public project URL as `repository: "https://github.com/..."` to any project object.
- **profile** at the top of src/data.js: add your verified public LinkedIn URL, public email and CV link. For a PDF, place the reviewed PDF at public/documents/cv.pdf and set `cv: "/documents/cv.pdf"`. Without it, the site provides a printable professional profile rather than advertising a missing CV.
- Actual workflow screenshots and private repository material were not supplied/inspected. The diagrams and project thumbnail graphics are original illustrative visuals. Replace or augment the covers with verified, authorized screenshots when available.
- Review every project description and architecture against its actual implementation. Add only documented benchmark results; sample metrics are not measured results.
- The provided GitHub profile URL comes from the earlier project context, not a live check. Verify it and all other professional details before public deployment.
- No repository, domain or Vercel project was created or connected.

## Tests

```bash
npm run test:unit
npm run test:render
npm run build
```

Browser acceptance suite (optional Python dependency), in two terminals:

```bash
npm run preview -- --port 4173
```

```bash
python -m pip install playwright
python -m playwright install chromium
npm test
```

Set `SCREENSHOTS=1` in your shell if you wish to capture screenshots during tests. By default no screenshots are generated. If you have Chromium installed, set CHROMIUM_PATH to its executable as needed. The test suite checks all scenarios, every diagram node, filters, language/theme persistence, mobile navigation, responsive page widths, no console runtime errors and no external network requests.

See TEST-REPORT.md for actual validation results and limitations. The browser test is supplied but has not successfully executed in the authoring environment.

## Structure

- src/main.jsx — application, navigation, project components and demo UI
- src/data.js — bilingual content, project flows and scenarios
- src/simulation.js — pure simulation state reducer
- src/style.css — responsive styling and color themes
- public — static assets
- tests — unit, initial React render and Playwright acceptance suites
- vercel.json — static deployment configuration

The simulations do not run the underlying AI projects. All sample documents, classifications, answers and scheduling outcomes are synthetic.

## Project inventory
12 projects: five n8n workflows and three Make.com workflows, plus four AI and research projects. Workflow canvas uses original n8n coordinates and typed connections, and reconstructed Make.com layouts. Scroll horizontally to explore. Demo highlights selected scenario nodes. Review the exact project stack before publishing. No raw workflow export or credentials included. See TEST-REPORT.md for test limitations.

## WatchDog showcase

The enhanced WatchDog page illustrates the eight-stage architecture, sample trip records and vector index, OCR/JSON, base checks, candidate matching, amount scoring and a separate anomaly analysis. It includes four synthetic scenarios with REAL, UNSURE, FAKE and STOP outcomes. The scoring implementation is illustrative, not the full thesis algorithm. No original architecture file, real employee records, database connection or live model is included.
