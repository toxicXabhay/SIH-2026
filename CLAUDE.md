# CLAUDE.md

## Project overview

This repository is a prototype for an AI-powered geological, mining, and operational reporting platform for CMPDI and CIL subsidiaries.

It includes:
- A Next.js frontend for operational dashboards and analytics
- A FastAPI backend that serves project data and summary endpoints
- A UI focused on coal output, quality, safety, environment, and mine-level reporting

## Stack

- Frontend: Next.js 16, React, TypeScript, Tailwind CSS, ECharts
- Backend: FastAPI, Uvicorn
- API style: REST endpoints for dashboard and reporting summaries

## Repository structure

- `../README.md` — project overview and startup instructions
- `./src/app/page.tsx` — main dashboard UI
- `./src/app/globals.css` — app-wide theme and styling
- `../backend/app/main.py` — FastAPI server and KPI dataset
- `../backend/requirements.txt` — backend dependencies

## Working conventions

- Keep frontend logic simple and dashboard-oriented.
- Prefer static/demo data in the API layer unless the user asks for a real database or authentication flow.
- Use Tailwind utility classes for layout and styling.
- Prefer ECharts for analytical charts and dashboard widgets.
- Keep the design government-friendly, data-first, and operationally readable.
- Do not introduce unnecessary frameworks or heavy dependencies for a prototype.

## Run instructions

Frontend:
```bash
cd frontend
npm install
npm run dev
```

Backend:
```bash
cd backend
../.venv/Scripts/python.exe -m pip install -r requirements.txt
../.venv/Scripts/python.exe -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## API endpoints

- `GET /health` — backend availability check
- `GET /api/dashboard` — KPI and chart payload
- `GET /api/report` — summary and recommendations
- `GET /api/report/{mine_name}` — mine-specific report stub

## Notes for future work

This is a prototype meant for UX validation and system demonstration. When extending it, prioritize these features in order:
1. Role-based access and secure login
2. PDF/Excel report export
3. AI-generated narrative summaries
4. GIS/map-based mine visibility
5. Database integration with MongoDB/PostgreSQL
6. Real alerting and anomaly detection

## Do not do

- Do not replace the dashboard with a generic template.
- Do not add unrelated features beyond the CMPDI/CIL reporting context.
- Do not remove the generated Next.js AGENTS block in the project root unless intentionally updating project guidance.
- Do not commit heavy vendor code or generated artifacts without need.

## Success criteria for changes

Any code change should maintain:
- a clean, professional dashboard layout
- a working frontend/backend connection
- responsive charts and KPI cards
- realistic mining/geology operational messaging
- a prototype suitable for SIH-style demonstration

## Source of truth

The implementation is driven by the actual project files in this repository. Prefer reading live files before making changes.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
