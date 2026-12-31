# Security Guidelines

## Security Requirements
At minimum, the platform will implement:
- Password hashing (bcrypt/Argon2)
- Authentication (JWT-based)
- Authorization & RBAC
- Input validation (at API boundary and Frontend)
- API security (Spring Security)
- Rate limiting
- CORS policy
- Audit logging of all critical actions
- Secret management (Environment Variables)
- HTTPS in production
- Secure error handling (no stack traces in API responses)
- Dependency management (vuln scanning)

## Phase 2 Implementation
- BCrypt password hashing (work factor 12)
- JWT access-token authentication
- Hashed, rotating refresh tokens with revocation and expiry
- Role-based authorization: ADMIN, ANALYST, VIEWER
- Request validation on authentication endpoints
- Centralized JSON authentication/authorization errors
- Authentication audit events for registration, login, refresh, and logout

## Implemented service-boundary hardening
- `/predict` and `/train` require a shared service credential checked with constant-time comparison; missing configuration fails closed.
- Docker Compose binds the AI service's diagnostic host port to `127.0.0.1`; backend-to-AI traffic uses the private Compose network.
- Azure Container Apps configuration keeps AI ingress internal and injects the service credential through managed secrets.
- FastAPI is upgraded from 0.111.0 to 0.170.9, moving the resolved Starlette dependency beyond the fixed version for CVE-2024-47874. The AI service currently accepts JSON requests rather than multipart forms, so the known CVE exploit path was not exposed by its present routes; the outdated dependency was still removed.
- scikit-learn is upgraded from 1.4.2 to 1.9.1 to move beyond the affected range reported for PYSEC-2024-110 / CVE-2024-5206.
- CI runs a Python dependency audit in addition to the existing frontend npm audit.

## Remaining Security Hardening
- API rate limiting and login brute-force controls.
- Production CORS allowlist validation and HTTPS enforcement at the deployment ingress.
- Maven dependency vulnerability scanning and broader audit-log coverage.
- A full production threat model, penetration test, and deployment review.

These are release gates for internet-facing deployment. A clean dependency scan does not by itself establish production security.


## Pre-Final Audit Update
The pre-final independent audit has been addressed. Corrective changes are tracked in `PRE_FINAL_AUDIT_FIXES.md`. Full runtime verification remains pending and must be performed before claiming production/demo readiness.
