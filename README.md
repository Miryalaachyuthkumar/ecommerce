# AURA — Premium Curated E-Commerce

This repository contains a Spring Boot e-commerce demo with a modern frontend (static assets) and a H2/Postgres-ready backend.

This README includes instructions to:
- Push the repository to GitHub
- Deploy to Render (using the `Dockerfile` / `render.yaml`)
- Create a managed Postgres database in Railway and wire it to the app

Prerequisites
- Git & an authenticated GitHub account (or `gh` CLI configured)
- Docker (for local builds and Render Docker deploys)
- Render account (https://render.com)
- Railway account (https://railway.app)

1) Initialize git and push to GitHub

Replace `YOUR_REPO` with your desired repo name and `your-github-username`.

```bash
cd "full stack frnd project"
git init
git add .
git commit -m "Initial commit — AURA e-commerce"
# Create GitHub repo using gh CLI (optional)
# gh repo create your-github-username/YOUR_REPO --public --source=. --remote=origin
# Or create via GitHub UI, then add remote:
git remote add origin https://github.com/your-github-username/YOUR_REPO.git
git branch -M main
git push -u origin main
```

2) Deploy to Render

Option A — Deploy via GitHub (recommended):
- Connect your GitHub repository to Render via the Render dashboard.
- Create a new **Web Service** and select **Docker** environment.
- Set auto deploy to true and ensure `render.yaml` is present in the repo.
- Add the following Environment Variables in Render (Settings → Environment):
  - `JDBC_DATABASE_URL` — provided by Railway (JDBC URL)
  - `JDBC_DATABASE_USERNAME`
  - `JDBC_DATABASE_PASSWORD`
  - `JPA_DATABASE_PLATFORM` — set to `org.hibernate.dialect.PostgreSQLDialect`
  - `JPA_HBM2DDL` — set to `update`

Option B — Deploy with `render` CLI and Docker (advanced):

```bash
# After connecting repo and setting env vars in Render, push a commit to trigger deploy
git push origin main
```

3) Create a Postgres Database in Railway

You can provision a Postgres DB on Railway and obtain credentials to wire to Render.

Option A — Railway Web UI (easiest):
- Visit https://railway.app and create a new project → Add Plugin → Postgres.
- After provisioning, copy the `PG` connection URL or credentials.
- Set Render environment variables:
  - `JDBC_DATABASE_URL` = `jdbc:postgresql://HOST:PORT/DATABASE`
  - `JDBC_DATABASE_USERNAME` = `USERNAME`
  - `JDBC_DATABASE_PASSWORD` = `PASSWORD`
  - Ensure `JPA_DATABASE_PLATFORM` is `org.hibernate.dialect.PostgreSQLDialect`

Option B — Railway CLI (if installed):

```bash
# Create a project and add Postgres plugin
railway init
railway add
# Follow interactive prompts — then get variables
railway variables
```

4) Local Docker run (for testing)

```bash
docker build -t aura-ecommerce .
docker run -p 8080:8080 -e PORT=8080 -e JDBC_DATABASE_URL="jdbc:h2:mem:testdb" -e JPA_HBM2DDL=update aura-ecommerce
```

5) GitHub Actions CI (already included):
- A workflow is included to build and test on push to `main`.

Notes
- `application.properties` is configured to prefer environment variables (suitable for Render + Railway). If no JDBC vars provided, the app uses embedded H2 for convenience.
- For production, use a managed Postgres (Railway) and set `JDBC_DATABASE_URL` using the Railway-provided connection string.

If you want, I can:
- Create the GitHub repository for you (requires a personal access token/`gh` CLI authorization),
- Trigger a Render deployment (requires Render API key),
- Provision the Railway Postgres DB using the Railway CLI (requires Railway auth).

Tell me which of those I should do and provide the necessary credentials or confirm you want step-by-step local CLI commands.
