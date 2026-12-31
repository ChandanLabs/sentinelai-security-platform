# SentinelAI

**Defensive Security Monitoring & Anomaly Detection Platform**

SentinelAI demonstrates a security-event workflow: event intake, deterministic rule evaluation, anomaly signals, explainable risk prioritization, alerts, and analyst-led incident investigation.

## Public demo

Open the [SentinelAI interactive showcase](https://chandanlabs.github.io/sentinelai-security-platform/).

The demo is browser-local and uses synthetic data. Choose Banking Security, Cloud Infrastructure, or Enterprise Access, then perform one of the offered activities to generate an event. Inspect the event stream, risk distribution, processing pipeline, investigation workflow, and diagram view.

Demo events, notes, and analyst actions are stored in the current browser tab's `sessionStorage`. They are not sent to a server. They survive a page reload in the same tab and are cleared when that tab's browsing session ends. The demo does not monitor activity outside the SentinelAI page.

## Architecture

| Component | Technology | Responsibility |
|---|---|---|
| Web application | Next.js, React, TypeScript, Tailwind CSS | Public showcase and analyst interface |
| Core API | Java 21, Spring Boot 3 | Authentication, event processing, rules, risk, alerts, incidents |
| Anomaly service | Python, FastAPI, scikit-learn | Anomaly scoring |
| Persistence | PostgreSQL | Application records |
| Local infrastructure | Docker Compose | Reproducible multi-service environment |
| CI | GitHub Actions | Automated tests, lint, builds, and integration checks |

## Run locally

Prerequisites: Docker Desktop with Docker Compose and Git.

```bash
cp .env.example .env
docker compose up --build -d
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
docker compose up --build -d
```

Set strong local values for `DB_PASSWORD`, `JWT_SECRET`, and `AI_SERVICE_API_KEY` in `.env`. Never commit that file.

- Frontend: http://localhost:3000
- Backend health: http://localhost:8080/api/v1/health
- AI service health: http://localhost:8000/health

Stop the stack with `docker compose down`. To remove local volumes as well, use `docker compose down -v`.

## Verification and scope

The public showcase is a synthetic, browser-side product demonstration. It does not connect to live telemetry, customer systems, or the backend ML model. The separate full-stack implementation can be run locally with Docker Compose and is covered by GitHub Actions.

This is a project prototype, not a production SOC deployment. Use synthetic data only.
