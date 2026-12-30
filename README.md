# SentinelAI

**Defensive Security Monitoring & Anomaly Detection Platform**

SentinelAI explores how application and security events can be collected, evaluated with deterministic rules, enriched with anomaly signals, and organized into explainable risk scores, alerts, and incidents.

> **Project status:** Implementation is present; full-stack runtime, integration, security, and end-to-end verification is still in progress. Do not interpret the feature list as a production-readiness claim. See [PROJECT_STATUS.md](PROJECT_STATUS.md).

## Explore the project

- **Project overview:** Open the frontend at `/` after starting the application.
- **Interactive walkthrough:** Open `/demo`. It uses synthetic records and runs entirely in the browser; it does not call the backend or ML model.
- **Architecture and data boundaries:** [Recruiter demo notes](docs/RECRUITER_DEMO.md).
- **Full-stack walkthrough:** [Demo runbook](DEMO_RUNBOOK.md).

The interactive demo is designed to let a reviewer understand the product workflow without installing the stack. Its example events, rule matches, and risk values are illustrative. They are not live monitoring results or measured ML output.

## Problem and approach

Security teams receive events from multiple sources and need a way to prioritize suspicious activity. SentinelAI's intended workflow is:

`Event ingestion → Deterministic rule detection → AI anomaly scoring → Explainable risk scoring → Alerts → Incidents`

The platform is designed as analyst decision support. It does not autonomously block activity or make final security decisions.

## Architecture

| Component | Technology | Responsibility |
|---|---|---|
| Web application | Next.js 16.5.3, React 19.3.1, TypeScript, Tailwind CSS | Project overview, demo, authenticated analyst dashboard |
| Core API | Java 21, Spring Boot 3, Spring Security, Spring Data JPA | Authentication, event processing, rule evaluation, risk, alerts, incidents |
| AI service | Python, FastAPI, scikit-learn, Isolation Forest | Anomaly scoring service |
| Persistence | PostgreSQL 15 | Structured application data |
| Local infrastructure | Docker Compose | Reproducible multi-service development environment |
| CI | GitHub Actions | Backend tests, Python source compilation, frontend lint/build, Compose validation and image builds |

## Key engineering concepts

- **Layered backend:** Spring Boot services coordinate ingestion, rule evaluation, AI service calls, risk scoring, and alert/incident workflows.
- **Explainable risk model:** Deterministic rule/severity signals remain a floor; an AI anomaly signal contributes when available.
- **Resilience boundary:** The backend AI client has connection/read timeouts and deterministic fallback behaviour when the inference service is unavailable.
- **Role-based access:** JWT authentication and ADMIN, ANALYST, and VIEWER roles are part of the API design.
- **Synthetic demo data:** The public walkthrough is isolated from the real API and does not require cloud infrastructure.

## Run locally

### Prerequisites
- Docker Desktop with Docker Compose
- Git

### Start the complete stack

1. Clone the repository.
2. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
   On Windows PowerShell:
   ```powershell
   Copy-Item .env.example .env
   ```
3. Replace the example `DB_PASSWORD` and `JWT_SECRET` with local-only values. Never commit `.env`.
4. Build and start the services:
   ```bash
   docker compose up --build -d
   ```
5. Check service health:
   - Frontend: http://localhost:3000
   - Backend: http://localhost:8080/api/v1/health
   - AI service: http://localhost:8000/health

To stop the stack:
```bash
docker compose down
```

To remove local database/model volumes as well (destructive):
```bash
docker compose down -v
```

### Frontend-only development

Node.js 20.9 or later is required. From `frontend/`:
```bash
npm ci --legacy-peer-deps
npm run lint
npm run build
npm run dev
```

Open http://localhost:3000. The public overview and synthetic demo can be explored without a backend. The authenticated dashboard requires the backend and a configured account.

## Repository layout

- `frontend/` — Next.js application, public overview, synthetic demo, and authenticated dashboard
- `backend/` — Spring Boot API and domain services
- `ai-service/` — FastAPI anomaly-scoring service
- `docs/` — architecture and project notes
- `scripts/` — local demo helpers
- `infrastructure/` — deployment assets

## Verification and limitations

- Automated checks are defined in [GitHub Actions](.github/workflows/ci.yml).
- Full runtime and end-to-end verification must be judged from actual CI/local execution results, not from the existence of workflow files.
- Azure infrastructure files are deployment assets only. No Azure resources are provisioned by this project setup.
- The public demo uses synthetic browser-side data. It is not connected to real telemetry, customer systems, or the production anomaly model.
- No performance, accuracy, false-positive, or production monitoring claims are made.

## Security

This is a defensive learning/project platform. Use synthetic data only. Do not ingest real customer logs, credentials, personal data, or production security events into an unverified deployment. Configure strong local secrets and restrict network exposure when running the full stack.

## Further documentation

- [Current implementation status](PROJECT_STATUS.md)
- [Pre-final audit notes](PRE_FINAL_AUDIT_FIXES.md)
- [Synthetic full-stack demo runbook](DEMO_RUNBOOK.md)
- [Recruiter demo scope and data boundary](docs/RECRUITER_DEMO.md)
- [Security requirements](06_SECURITY.md)
