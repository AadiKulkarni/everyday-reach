# DES INV 15 Project Site: SpinShelf

Static multi-page site for UC Berkeley **DES INV 15** (Fall 2026).

## Pages

1. `index.html` — Overview (hero, Week 12 latest card, team, topic, problem, HMW, persona)
2. `research.html` — Abstract laddering, creative matrix, value proposition, competitor map, business model
3. `design.html` — Prototyping timeline, improved concept & 3D model, sketches & storyboards
4. `testing.html` — Concept test plan (and results when available)
5. `plan.html` — Current project plan + weekly updates (12 → 11 → 10 → Week 7 archive plan)
6. `archive.html` — Week 9 presentation + earlier older-adult references

Shared: `styles.css`, `site.js` (mobile menu + old hash redirects).

## Assets

- `images/` — team photos, creative matrix, abstract ladder PDF
- `assets/wk10/` — sketches, presentation, review/test-plan/gantt PDFs
- `assets/wk11/` — VPC boards, project plan images/PDF, low-fi prototype photo
- `assets/wk12/` — business model canvas PNG, competitor map PNG/PDF, CAD parts image/ZIP, concept views & storyboard PNGs
- `spinshelf-3d.html` — interactive 3D concept model
- `screenshot-model-demo.png` — model demo screenshot (repo root)

Missing optional files are omitted from the page (no broken placeholders): `business-model-canvas.pdf`, `3d-print.jpg`, `servo-test.jpg`.

## Preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.
