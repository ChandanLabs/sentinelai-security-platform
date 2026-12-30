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

## Free frontend publishing (Vercel)

The Next.js frontend can be published independently from the backend so the public overview and synthetic demo remain available without a running API. **Complete the frontend dependency security remediation in [issue #2](https://github.com/ChandanLabs/sentinelai-security-platform/issues/2) before making the site publicly accessible.** The current CI install reported 14 npm vulnerabilities and flagged the pinned Next.js version.

1. Sign in to Vercel with the GitHub account that owns the repository.
2. Import `ChandanLabs/sentinelai-security-platform`.
3. Set the project Root Directory to `frontend`.
4. Keep the framework preset as Next.js and use `npm run build` as the build command.
5. Do not add backend credentials or paid API keys. The public overview and `/demo` route do not require them.
6. Deploy and verify both the root page and `/demo` route on the generated HTTPS URL.

This deployment publishes only the frontend. The authenticated dashboard requires a reachable backend and is not expected to work against the local-only API URL in the public deployment. Do not configure a public backend URL until the backend has been independently verified and secured for internet exposure.

The Vercel account connection and deployment must be completed by the repository owner; no hosting account was accessed or provisioned as part of this code change.
