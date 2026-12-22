# Servton Automated CI/CD Pipeline (`GitHub → Vercel Staging → Approval → servton.com`)

## Architecture Overview

```mermaid
flowchart LR
    A["git push main"] --> B["Stage 1: CI Build & TypeCheck"]
    B --> C["Stage 2: Vercel Staging Preview URL"]
    C --> D{"Review & Click Approve in GitHub"}
    D -->|Approved by ziadawood| E["Stage 3: Live Release to https://servton.com"]
```

## What Is Already Configured Automatically
- **Workflow File:** `.github/workflows/servton-cicd.yml`
- **GitHub Environment `vercel-staging`:** Automatic preview deployments for visual review.
- **GitHub Environment `production-servton-com`:** Protected with Required Reviewer **`ziadawood`** — production releases pause automatically until you click **Approve and deploy**.
- **GitHub Secrets Already Set:**
  - `VERCEL_ORG_ID` (`team_tZnbsjpaWK8zH5gWP45sQnAF`)
  - `VERCEL_PROJECT_ID` (`prj_l3j9a4FZ26tZJrJXssorjF2TVvcn`)
- **Un-gated Auto-Prod Disabled:** `vercel.json` sets `"git.deploymentEnabled.main": false` so pushing to `main` NEVER bypasses your approval gate.
- **Vercel Domain Alias:** `servton.com` and `www.servton.com` are already attached to `servton-website`.

---

## Two One-Time Items Needed to Activate End-to-End

### 1. Add `VERCEL_TOKEN` to GitHub Secrets (30 seconds)
1. Open https://vercel.com/account/tokens → click **Create Token** (name: `github-servton-cicd`, scope: `ziadawoods-projects`).
2. Add it to GitHub Secrets via browser:
   - https://github.com/ziadawood/servton-website/settings/secrets/actions → **New repository secret** → Name: `VERCEL_TOKEN` → paste token.
   - *(Or run locally: `gh secret set VERCEL_TOKEN --repo ziadawood/servton-website`)*

### 2. Point GoDaddy Domain `servton.com` to Vercel Once (2 minutes)
In GoDaddy → **`servton.com` → Manage DNS**:
1. Remove GoDaddy's default parked `A` record (`@` → `3.33.130.190`) and turn off Domain Forwarding. *(Leave MX / email TXT records untouched.)*
2. Save these 3 records:
   - **`A`** | **`@`** | **`216.198.79.1`**
   - **`A`** | **`@`** | **`64.29.17.1`**
   - **`CNAME`** | **`www`** | **`8d99c391c449b36b.vercel-dns-017.com`**

---

## Everyday Release Flow (After One-Time Setup)
1. Push your change: `git push origin main`
2. Open **GitHub → Actions** — **Stage 1 (Build)** and **Stage 2 (Vercel Staging)** run automatically and give you a **Vercel Staging Review URL**.
3. Open the Staging URL and review the website.
4. Click **Review deployments → `production-servton-com` → Approve and deploy**.
5. **Stage 3** promotes the exact approved build live to **`https://servton.com`** and verifies `HTTP 200`!
