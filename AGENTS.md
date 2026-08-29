# AGENTS.md

## Mission

Build and maintain the CMPDI / CIL AI-powered reporting prototype as a clean, demo-ready mining analytics application.

## Scope

- Frontend: Next.js + React + TypeScript + Tailwind CSS + ECharts
- Backend: FastAPI REST API
- Domain: geological, mining, environment, safety, and operational reporting

## Working rules

- Keep the app professional, data-first, and relevant to coal mining operations.
- Prefer simple, maintainable code and realistic mining-domain terminology.
- Use the FastAPI backend as the source of operational data for charts and KPI cards.
- Keep the dashboard readable for government/industrial reporting users.
- Do not add unrelated features, generic templates, or unnecessary libraries.

## File guidance

- Main dashboard: `src/app/page.tsx`
- Global styling: `src/app/globals.css`
- API server: `../backend/app/main.py`
- README: `../README.md`

## Validation

Before claiming a change is complete:
- run the relevant build or script
- verify the API is serving expected data if backend changes are involved
- confirm the dashboard still renders without breaking layout or charts

## Preferred future extensions

1. Secure authentication and roles
2. PDF/Excel export
3. AI narrative summary generation
4. Map/GIS integration
5. Database-backed analytics
6. Anomaly detection and alerts

## Do not do

- Do not remove required project docs without reason.
- Do not reintroduce generated build folders or temporary artifacts.
- Do not use unrelated app templates or UI patterns.
- Do not commit oversized generated files.
