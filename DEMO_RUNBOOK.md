# SentinelAI — Full-Stack Demo Runbook

## Purpose

Demonstrate the real defensive event pipeline using synthetic records. No real customer logs, credentials, personal data, or offensive tooling are used.

## Start the application

From the repository root, create a local environment file and set local-only secrets:

```powershell
Copy-Item .env.example .env
```

Edit `.env` and replace `DB_PASSWORD`, `JWT_SECRET`, and `AI_SERVICE_API_KEY` with strong local-only values. Use at least 32 random characters for `AI_SERVICE_API_KEY`. Do not commit `.env`.

Start the complete stack:

```powershell
docker compose up --build -d
docker compose ps
```

Wait until PostgreSQL, backend, AI service, and frontend are healthy. Open:
- Frontend: http://localhost:3000
- Login: http://localhost:3000/login
- Backend health: http://localhost:8080/api/v1/health
- AI service health: http://localhost:8000/health

## Create a local demo ADMIN account

1. Open http://localhost:3000/login.
2. Switch to **Create account** and register a synthetic email/password. New accounts are intentionally assigned the VIEWER role.
3. Promote only this local demo account to ADMIN using the local database:

```powershell
docker compose exec -T postgres psql -U postgres -d sentinel -c "UPDATE users SET role = 'ADMIN' WHERE lower(email) = lower('demo-admin@example.com');"
```

Replace `demo-admin@example.com` with the email you registered. Do not use this database promotion technique in production.

## Seed and verify the full pipeline

From the repository root, run:

```powershell
.\scripts\demo-seed.ps1 -BaseUrl "http://localhost:8080" -AdminEmail "demo-admin@example.com"
```

The script prompts for the password using a secure input prompt. It then:

1. Creates a synthetic asset, application, and event source.
2. Ingests 25 normal baseline events.
3. Trains the local Isolation Forest model on those 25 samples.
4. Ingests five failed-login events from a synthetic source.
5. Ingests one critical privilege-escalation event.
6. Asserts that a deterministic rule match exists.
7. Asserts that the AI service returned a scored anomaly result.
8. Asserts that the risk score is CRITICAL and at least 75/100.
9. Asserts that an OPEN alert and linked incident were created.

If an assertion fails, the script stops with an error instead of reporting a successful demo.

## Demo story in the dashboard

1. Sign in at http://localhost:3000/login.
2. Show the overview and the latest successful refresh.
3. Open Events and inspect the critical privilege-escalation event.
4. Show the deterministic rule detection.
5. Show the AI anomaly result and model version.
6. Show the explainable risk score and rule/AI components.
7. Open Alerts and show the OPEN CRITICAL alert.
8. Open Incidents and show the linked incident.
9. Explain that the alert and incident are analyst workflow records; SentinelAI does not autonomously block systems.

## CI verification evidence

The successful GitHub Actions integration run used synthetic data and verified:
- 25 baseline events and 5 failed-login events.
- Model version `isolation-forest-v1`, trained with 25 samples.
- One deterministic rule match for the critical event.
- AI inference status `SCORED`.
- CRITICAL risk score of 95/100 with AI available.
- OPEN alert and automatically linked incident.

The single-event anomaly score is not an accuracy metric. This integration scenario verifies connectivity and workflow execution, not model quality or real-world security efficacy.

## Evidence to capture

- Login and dashboard overview
- Critical event record
- Deterministic rule detection
- AI detection with model version
- Risk score and explanation
- Alert status/risk
- Linked incident and lifecycle
- Docker service status
- Green GitHub Actions workflow

## Stop and clean up

Stop containers:

```powershell
docker compose down
```

Remove containers and local database/model volumes (destructive; removes demo data):

```powershell
docker compose down -v
```

## Failure-safe explanation

If the AI service is unavailable, the backend is designed to fall back to deterministic rule-based risk scoring. Explain this as a resilience path; do not claim an AI score was produced unless the API response shows a completed AI result.
