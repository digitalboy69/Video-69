# STRUCTURE.md - every file and what it does

One line per file: ``- `path` — what it does``. `python3 brain/brain.py structure` fails if a file is missing here.
Rule: add/rename/move/delete a file => update this file in the same change. Do not read it whole: `brain.py map DIR`.

### Added 2026-12-05
- `.gitignore` — ignores the brain cache (brain/.cache/) and Python __pycache__/
- `README.md` — title only (Video-69); no project description yet
- `docs/AI_START_HERE.md` — short start-here note for AI sessions on Video-69
- `docs/PLAN_TEMPLATE.md` — template for work plans (copy to docs/<NAME>_PLAN.md)
