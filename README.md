# SentinelAI

**Defensive Security Monitoring · Explainable Risk Analysis · Analyst-led Response**

SentinelAI is a security-monitoring project that demonstrates how application and infrastructure events can be collected, evaluated, prioritized, and investigated. The platform combines deterministic detection rules with an anomaly-scoring service and keeps the analyst responsible for response decisions.

<p align="center">
  <a href="https://chandanlabs.github.io/sentinelai-security-platform/"><strong>Open the live interactive showcase →</strong></a>
  &nbsp; · &nbsp;
  <a href="https://github.com/ChandanLabs/sentinelai-security-platform">Source repository</a>
</p>

## Try the interactive security lab

The public showcase lets you explore three synthetic environments:

- **Banking Security** — trusted sign-ins, invalid credentials, and repeated authentication failures.
- **Cloud Infrastructure** — service health checks, API request bursts, and privileged API activity.
- **Enterprise Access** — known-device sign-ins, restricted-resource access, and administrator-role changes.

Choose an environment, then perform an action yourself. Each action creates a synthetic event that moves through the demo processing pipeline and updates the event stream, severity distribution, risk metrics, and investigation context. Use **Analytics** and **Diagram mode** to inspect the signal and its path from identity and activity through detection, risk, and response. You can also acknowledge an alert, start an investigation, add analyst notes, and resolve a case.

**Privacy boundary:** the showcase uses synthetic activity only. Generated events, notes, and analyst actions are stored in the current browser tab's `sessionStorage`; they are not sent to SentinelAI servers. They survive a reload in the same tab and are cleared when that tab's browsing session ends. The demo does not inspect Chrome tabs, device activity, files, accounts, or external systems.

> The public showcase is a frontend simulation. It is not connected to live telemetry or the backend detection services. Scores and event outcomes are illustrative, not security assessments.

## Product workflow

```text
Event intake → Rule evaluation → Anomaly signal → Risk prioritization
     → Alert creation → Analyst investigation → Resolution
```

- **Event context:** actor, source, timestamp, action, and severity.
- **Explainable detection:** visible rule matches and human-readable reasons.
- **Risk prioritization:** an illustrative score to help order investigation work.
- **Analyst workflow:** acknowledge, investigate, document, and resolve.
- **Visual analysis:** event distribution, risk metrics, and an event relationship diagram.

## Technology

| Area | Stack | Responsibility |
|---|---|---|
| Frontend | Next.js, React, TypeScript, Tailwind CSS | Public showcase and analyst interface |
| Backend API | Java 21, Spring Boot 3 | Authentication, event processing, rules, risk, alerts, incidents |
| Anomaly service | Python, FastAPI, scikit-learn | Anomaly-scoring endpoint |
| Persistence | PostgreSQL | Application records |
| Local environment | Docker Compose | Multi-service development setup |
| Quality checks | GitHub Actions | Backend tests, frontend lint/build, AI-service checks |

## Frontend contribution

The frontend is maintained in `frontend/`. The main areas are:

- `frontend/src/app/page.tsx` — project landing page and showcase entry point.
- `frontend/src/app/demo/page.tsx` — interactive scenario lab, event stream, analytics, diagram view, and analyst workflow.
- `frontend/src/components/` — reusable interface components and walkthrough.
- `frontend/src/lib/` — API integration helpers.

The interface is designed around a dark SOC-style workspace with readable event evidence, restrained motion, responsive layouts, and explicit separation between simulated browser-only behavior and backend capabilities.

## Run locally

**Prerequisites:** Git, Docker Desktop, and Docker Compose.

1. Clone the repository:

   ```bash
   git clone https://github.com/ChandanLabs/sentinelai-security-platform.git
   cd sentinelai-security-platform
   ```

2. Create your private local environment file from the template:

   **macOS / Linux**
   ```bash
   cp .env.example .env
   ```

   **Windows PowerShell**
   ```powershell
   Copy-Item .env.example .env
   ```

3. Edit `.env` and replace the placeholder values with strong local secrets. Never commit or share this file.

4. Start the services:

   ```bash
   docker compose up --build -d
   ```

Local endpoints:

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend health | http://localhost:8080/api/v1/health |
| AI service health | http://localhost:8000/health |

Stop the services with `docker compose down`. To remove local database volumes as well, run `docker compose down -v`.

## Environment-variable security

- `.env` and local environment variants are ignored by Git.
- `.env.example` contains variable names and safe placeholders only; it is intentionally committed so contributors know how to configure the project.
- Never place passwords, API keys, JWT signing secrets, tokens, or production credentials in source files, README content, screenshots, or commits.
- If a real secret was ever pushed to GitHub, rotate/revoke it. Deleting the file or adding it to `.gitignore` does not invalidate a leaked credential.

## Repository contribution

Contributions are welcome through focused issues and pull requests. Before submitting changes, run the relevant backend, frontend, or AI-service checks and avoid committing generated files, local databases, build output, or secrets.

## Project status and limitations

SentinelAI is a learning and portfolio prototype. The public Pages showcase is a browser-side simulation using synthetic data; the full-stack services are a separate local implementation. It is not a production SOC, does not monitor real customer infrastructure, and should only be tested with synthetic or otherwise authorized data.
