# Deployment Guide

One source repo. Two static sites. Two custom domains.

```
github-pages-playground  (source)
        ↓ manual CI trigger
apps/docs/out/  →  azziti/docs-pages  →  docs.lumio.dev
apps/api/out/   →  azziti/api-pages   →  api.lumio.dev
```

---

## Step 1 — Create the two Pages repos

Create two empty **public** repos under your GitHub account:
- `azziti/docs-pages`
- `azziti/api-pages`

Leave them completely empty — the CI will populate them on first run.

---

## Step 2 — Create a PAT

1. GitHub → **Settings → Developer settings → Personal access tokens → Tokens (classic)**
2. Generate a new token with the **`repo`** scope
3. Copy the token

---

## Step 3 — Add the secret to the source repo

1. `github-pages-playground` → **Settings → Secrets and variables → Actions**
2. Click **New repository secret**
3. Name: `DEPLOY_TOKEN` — Value: your PAT
4. Click **Add secret**

---

## Step 4 — Push the source code

```bash
git init
git branch -M main
git add .
git commit -m "chore: initial setup"
git remote add origin https://github.com/azziti/github-pages-playground.git
git push -u origin main
```

---

## Step 5 — Enable GitHub Pages on both Pages repos

Do this for **both** `docs-pages` and `api-pages`:

1. Repo → **Settings → Pages**
2. Source: **Deploy from a branch**
3. Branch: `main` / folder: `/ (root)`
4. Click **Save**

---

## Step 6 — Add custom domains

Do this for **both** repos:

1. Repo → **Settings → Pages → Custom domain**
2. Enter the domain (`docs.lumio.dev` or `api.lumio.dev`)
3. Click **Save**

Then add two `CNAME` records in your DNS provider:

| Subdomain | Type | Points to |
|---|---|---|
| `docs` | CNAME | `azziti.github.io` |
| `api` | CNAME | `azziti.github.io` |

GitHub matches the incoming domain to the correct repo via the `CNAME` file it creates automatically in each repo.

---

## Step 7 — Run the pipeline

1. `github-pages-playground` → **Actions** tab
2. Click **CI — Build & Deploy** in the left sidebar
3. Click **Run workflow → Run workflow**

What happens:
1. Installs dependencies (npm workspaces — one install for both apps)
2. Builds `apps/docs` → uploads as `docs-out` artifact
3. Builds `apps/api` → uploads as `api-out` artifact
4. Deploys `docs-out` to `azziti/docs-pages` ← runs in parallel
5. Deploys `api-out` to `azziti/api-pages`  ← runs in parallel

Takes about 3–4 minutes.

---

## Step 8 — Verify

Once the run is green, your sites are live at:

```
https://docs.lumio.dev
https://api.lumio.dev
```

DNS propagation can take a few minutes. GitHub also issues an SSL certificate automatically — check **Settings → Pages** on each repo for the status.

---

## Troubleshooting

**Deploy step fails with 403**
The PAT expired or lacks `repo` scope. Regenerate it and update the `DEPLOY_TOKEN` secret.

**Custom domain shows a 404**
DNS has not propagated yet, or the `CNAME` record is wrong. It must point to `azziti.github.io`, not a specific repo URL.

**SSL certificate pending**
GitHub issues the cert automatically after DNS is verified. Can take up to 24 hours. Check **Settings → Pages → Custom domain** for the status.
