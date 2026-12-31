# Recruiter demo experience

## Purpose
The public landing page and interactive demo explain SentinelAI without requiring a reviewer to install the full stack or create an account.

## Routes
- `/` — project overview, problem framing, architecture, and engineering decisions.
- `/demo` — interactive walkthrough with synthetic event records, severity filters, risk explanations, and sample scenario insertion.
- `/login` and `/dashboard` — authenticated application routes retained for local full-stack operation.

## Animated product walkthrough

The landing page includes a guided, autoplaying product walkthrough with pause, resume, replay, and direct step selection. An animated cursor moves through four illustrative analyst actions: event ingestion, deterministic rule detection, risk analysis, and incident response. The walkthrough is a UI animation, not a screen recording or live session.

In `/demo`, generating a synthetic event advances through the five visual pipeline stages before adding the sample record to the browser-local event stream. Scenario changes and reset cancel any in-progress animation. This remains a client-side simulation and does not invoke backend processing.

## Demo data boundary
The demo route is client-side only. Its records, severity labels, risk values, rule explanations, and scenario actions are synthetic. They are not sent to Spring Boot, FastAPI, PostgreSQL, or any external system. Sample risk values are illustrative and are not output from the Isolation Forest model or production risk-scoring service.

Do not describe the browser demo as live monitoring, a deployed SOC, or a validated ML evaluation.

## Intended full-stack workflow
1. PostgreSQL stores application data.
2. Spring Boot handles authentication, ingestion, deterministic rules, risk scoring, alerts, and incidents.
3. FastAPI provides the anomaly-scoring service.
4. Next.js provides the public project overview, browser-only demo, and authenticated analyst dashboard.

The local synthetic full-stack walkthrough is different from the browser-only showcase. The full-stack walkthrough uses the real Java API and Python inference service with synthetic records.

## Local preview

Node.js 20.9 or later is required. From `frontend/`:
```bash
npm ci --legacy-peer-deps
npm run lint
npm run build
npm run dev
```

Open `http://localhost:3000`.

## Full-stack verification

Follow [DEMO_RUNBOOK.md](../DEMO_RUNBOOK.md). The PowerShell helper `scripts/demo-seed.ps1` creates synthetic baseline events, trains the local anomaly model, submits suspicious events, and asserts that rule detections, AI scoring, a critical risk score, an alert, and an incident are produced.

The script requires a local synthetic ADMIN account. Registration creates a VIEWER account by design; use `scripts/demo-promote-user.sql` only for a local demo account. Never use this helper in a production environment.

## Hosting approach

The public overview and browser-only demo can be hosted independently on a free Next.js-compatible frontend platform. The backend remains local until full-stack verification and a suitable secure no-cost hosting option are established. No paid cloud resources or API services are required for the synthetic browser demo.

The frontend has been upgraded to Next.js 16.5.3 and React 19.3.1. The latest dependency audit reported zero vulnerabilities, and the frontend lint/build checks passed. Do not publish until the latest full-stack CI run and browser review also pass.

## Free frontend publishing (Vercel)

1. Sign in to Vercel with the GitHub account that owns the repository.
2. Import `ChandanLabs/sentinelai-security-platform`.
3. Set the project Root Directory to `frontend`.
4. Keep the framework preset as Next.js and use `npm run build` as the build command.
5. Do not add backend credentials or paid API keys. The public overview and `/demo` route do not require them.
6. After the release gates above pass, deploy and verify both the root page and `/demo` route on the generated HTTPS URL.

This deployment publishes only the frontend. The authenticated dashboard requires a reachable backend and is not expected to work against the local-only API URL in the public deployment. Do not configure a public backend URL until the backend has been independently verified and secured for internet exposure.

The repository owner must connect the Vercel account and approve the deployment; no hosting account has been accessed or provisioned as part of these code changes.
