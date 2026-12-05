# STRUCTURE.md - every file and what it does

One line per file: ``- `path` — what it does``. `python3 brain/brain.py structure` fails if a file is missing here.
Rule: add/rename/move/delete a file => update this file in the same change. Do not read it whole: `brain.py map DIR`.

### Added 2026-12-05
- `.gitignore` — ignores the brain cache (brain/.cache/) and Python __pycache__/
- `README.md` — title only (Video-69); no project description yet
- `docs/AI_START_HERE.md` — short start-here note for AI sessions on Video-69
- `docs/PLAN_TEMPLATE.md` — template for work plans (copy to docs/<NAME>_PLAN.md)
- `assets/stage.js` — video canvas (16:9 or 9:16), backgrounds, captions, helpers (V69.stage/decor/caption/line)
- `assets/characters.js` — detailed animated SVG Indian boy and girl (V69.boy, V69.girl): pose, mood, look, say (lip-sync), walkTo, runTo, jump, blink, idle
- `assets/demo.html` — starter video page; copy it to begin every new video
