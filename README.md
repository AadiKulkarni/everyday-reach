# DES INV 15 Project Site: SpinShelf

Static multi-page site for UC Berkeley **DES INV 15** (Fall 2026). Live: https://everyday-reach.vercel.app

## Pages

1. `index.html` — Overview (hero, Drive video embed, problem, how it works, explore cards, team)
2. `research.html` — Persona, abstract laddering, creative matrix, value proposition, business model, competitor map
3. `design.html` — Sketches, storyboards, improved concept
4. `prototyping.html` — Prototyping timeline (incl. final photos), 3D model (click-to-interact), demo video
5. `testing.html` — Concept test plan + proxy seated-reach results
6. `video.html` — Team 15_SpinShelf video (Drive preview iframe + open link)
7. `team.html` — Team
8. `plan.html` — Project plan (footer / Archive link; not in primary nav)
9. `archive.html` — Earlier older-adult direction, Week 9 presentation, references

Shared: `styles.css`, `site.js` (mobile menu, model embed arming, old hash redirects), `vercel.json` (asset redirects).

## Assets

- `images/` — team photos, creative matrix, abstract ladder PDF, persona PDF
- `assets/wk10/` — sketches, presentation, review/test-plan/gantt PDFs
- `assets/wk11/` — VPC boards, project plan images/PDF, low-fi prototype photo
- `assets/wk12/` — business model, competitor map, CAD parts/ZIP, concept views & storyboard
- `assets/final/` — final prototype photos (servo/electronics + assembled 1:8 body)
- `spinshelf-3d.html` — interactive 3D concept model (click-to-interact; plain wheel scrolls the page)

## Preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.
