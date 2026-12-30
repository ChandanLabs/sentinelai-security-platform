# Public showcase deployment

## Hosting model

The public portfolio experience is exported as static HTML, CSS, and JavaScript and hosted on GitHub Pages.

- Public overview: /
- Browser-only interactive walkthrough: /demo/
- Expected project URL: https://chandanlabs.github.io/sentinelai-security-platform/

## Build modes

The frontend supports two build modes:

- Local/full-stack mode (default): Next.js standalone output, used by Docker Compose and the authenticated local dashboard.
- GitHub Pages mode: set GITHUB_PAGES=true during npm run build to export the public routes to frontend/out with the repository base path.

The Pages workflow builds only the static frontend. It does not deploy Spring Boot, FastAPI, PostgreSQL, secrets, or production infrastructure.

## Demo data boundary

The public /demo/ route runs deterministic scenario examples in the browser. It uses fictional actors, documentation-reserved IP ranges, synthetic events, and illustrative risk scores. It does not call the Java API, Python model, database, or cloud services.

## Enable GitHub Pages

1. Open repository Settings → Pages.
2. Set the build and deployment source to GitHub Actions.
3. Merge the Pages workflow to main.
4. Verify the Deploy SentinelAI showcase to GitHub Pages workflow succeeds.
5. Visit the expected project URL above.

The repository owner must enable GitHub Pages once. The workflow cannot change repository settings automatically.

## Verify locally

From frontend/, run npm ci --legacy-peer-deps, then set GITHUB_PAGES=true and run npm run build. On PowerShell use $env:GITHUB_PAGES = "true". The static site should be generated in frontend/out.

For the normal Docker development workflow, unset GITHUB_PAGES and run the regular Next.js build or docker compose up --build.
