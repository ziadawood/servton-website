# Servton Two-Stage Release Pipeline (Vercel Review → GoDaddy `servton.com`)

This repository uses a two-stage workflow so every change is checked on **Vercel** first before releasing to your GoDaddy domain **`servton.com`**.

---

## Stage 1: Automatic Build & Review on Vercel
1. Commit and push changes to `main` (or open a Pull Request).
2. **GitHub Actions** (`.github/workflows/ci.yml`) automatically runs `npm ci` + `tsc -b && vite build`.
3. **Vercel** automatically builds and updates the review site at:
   - https://servton-website.vercel.app

---

## Stage 2: Controlled Release to `servton.com` (GoDaddy)
Once you have verified the changes on Vercel, open **GitHub → Actions → `Release to servton.com (GoDaddy)` → Run workflow** and choose your GoDaddy hosting mode:

### Mode A: `vercel-godaddy-dns` *(Recommended — Free SSL + Global CDN)*
Your GoDaddy domain `servton.com` points to Vercel via DNS.

**One-time GoDaddy DNS setup** (at `dashboard.godaddy.com → servton.com → DNS`):
| Type | Name | Value | TTL |
| :--- | :--- | :--- | :--- |
| `A` | `@` | `216.198.79.1` | Default |
| `A` | `@` | `64.29.17.1` | Default |
| `CNAME` | `www` | `8d99c391c449b36b.vercel-dns-017.com` | Default |

*(Remove GoDaddy's default parked `A` records `3.33.130.190` / `15.197.148.33` and disable GoDaddy Domain Forwarding. Leave MX/email TXT records untouched.)*

**Optional GitHub Secrets for 1-click CLI promotion & GoDaddy API DNS sync** (`GitHub → Settings → Secrets and variables → Actions`):
- `VERCEL_TOKEN` — Vercel personal token (from `vercel.com/account/tokens`)
- `VERCEL_ORG_ID` — Found in `.vercel/project.json`
- `VERCEL_PROJECT_ID` — Found in `.vercel/project.json`
- `GODADDY_API_KEY` & `GODADDY_API_SECRET` *(optional — only if your GoDaddy account has Production DNS API access)*

---

### Mode B: `godaddy-cpanel-ftps` *(Only if Hosting Static Files Directly on GoDaddy cPanel)*
If you purchased a GoDaddy Linux cPanel Web Hosting plan and want GitHub Actions to upload `dist/` straight to `/public_html/`:

Add these **4 GitHub Repository Secrets** (`GitHub → Settings → Secrets and variables → Actions`):
- `GODADDY_FTP_HOST` — Your cPanel IP or `ftp.servton.com`
- `GODADDY_FTP_USER` — GoDaddy cPanel FTP/SFTP username
- `GODADDY_FTP_PASSWORD` — GoDaddy cPanel FTP/SFTP password
- `GODADDY_REMOTE_DIR` — Target folder (default: `/public_html/`)

Then run **GitHub → Actions → `Release to servton.com (GoDaddy)`** with `release_mode = godaddy-cpanel-ftps`.
