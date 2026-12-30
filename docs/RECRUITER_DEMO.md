# Recruiter demo experience

## Purpose
The public landing page and interactive demo explain SentinelAI without requiring a recruiter to install the full stack or create an account.

## Routes
- `/` — project overview, problem framing, architecture, and engineering decisions.
- `/demo` — interactive walkthrough with synthetic event records, severity filters, risk explanations, and sample scenario insertion.
- `/login` and `/dashboard` — existing authenticated application routes retained for local full-stack operation.

## Demo data boundary
The demo route is client-side only. Its records, severity labels, risk values, rule explanations, and scenario actions are synthetic. They are not sent to Spring Boot, FastAPI, PostgreSQL, or any external system. Sample risk values are illustrative and are not output from the Isolation Forest model or production risk-scoring service.

Do not describe the demo as live monitoring, a deployed SOC, or a validated ML evaluation.

## Intended full-stack workflow
1. PostgreSQL stores application data.
2. Spring Boot handles authentication, ingestion, rules, risk, alerts, and incidents.
3. FastAPI provides the anomaly-scoring service.
4. Next.js provides the authenticated analyst dashboard.

## Local preview
From `frontend/`:
```bash
npm ci
npm run build
npm run dev
```
Open `http://localhost:3000`.

For the full application, follow the root README and run Docker Compose with a local `.env`.

## Hosting approach
The public landing/demo can be hosted on a free Next.js-compatible frontend platform. The backend remains local/self-hosted until end-to-end verification and a suitable no-cost hosting option are established. No paid cloud resources or API services are required for the synthetic demo.
