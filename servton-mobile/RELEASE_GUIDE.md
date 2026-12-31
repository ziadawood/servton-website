# Servton Mobile App (iPhone, iPad & Android) — Developer Accounts & Release Guide

**Legal Entity:** Lucid Dynamics Inc (Delaware corporation)  
**Product:** Servton (`com.luciddynamics.servton`)  
**Address:** 15950 N Dallas Pkwy, Ste 401, Dallas, TX 75248  
**Support / Privacy:** `support@servton.com` · `privacy@servton.com`  
**Stack:** Expo (React Native + TypeScript), adaptive Phone + iPad/Tablet UI, Supabase Auth/DB, EAS Cloud Build & Submit.

---

## 1. Prerequisites to Open Developer Accounts

Enroll **both** stores as an **Organization** under `Lucid Dynamics Inc` (do **not** use an Individual/Personal account — Personal Google Play accounts face a 14-day / 12-tester closed-testing lock, and Apple Individual accounts show a personal name instead of `Lucid Dynamics Inc`).

### Shared Prerequisites (Need Once for Both Apple & Google)
1. **D-U-N-S Number (Free):** Look up or request for `Lucid Dynamics Inc` at https://developer.apple.com/enroll/duns-lookup/ (takes 1–5 business days; exact legal name & Dallas address must match).
2. **Company Formation Documents:** Delaware Certificate of Incorporation + IRS EIN letter (`CP-575`).
3. **Dedicated Company Developer Email:** Create `developer@servton.com` (or `admin@servton.com`) on your GoDaddy / Google Workspace email so store ownership never ties to a personal Gmail.
4. **Live Public URLs (Already Live on servton.com):**
   - Website: `https://www.servton.com`
   - Privacy Policy: `https://www.servton.com/privacy`
   - Terms and Conditions: `https://www.servton.com/terms`
   - SMS Terms: `https://www.servton.com/sms-terms`
   - Acceptable Use Policy: `https://www.servton.com/acceptable-use`
5. **Expo Account (Free to start):** Sign up at https://expo.dev so EAS Cloud builds signed iOS `.ipa` and Android `.aab` packages directly from Windows without needing a Mac.

### A. Apple Developer Program (iOS & iPadOS)
- **URL:** https://developer.apple.com/programs/enroll/
- **Fee:** `$99 USD / year`
- **Requirements:**
  - Company Apple Account (`developer@servton.com`) with Two-Factor Authentication enabled on an iPhone, iPad, or Mac.
  - D-U-N-S Number for `Lucid Dynamics Inc`.
  - Legal binding authority (officer/founder who can confirm enrollment by phone call from Apple verification).
  - App Store Connect app created with Bundle ID `com.luciddynamics.servton`.

### B. Google Play Console (Android Phones & Tablets)
- **URL:** https://play.google.com/console/signup
- **Fee:** `$25 USD` one-time
- **Requirements:**
  - Google account (`developer@servton.com`) with 2-Step Verification.
  - D-U-N-S Number for `Lucid Dynamics Inc` (same number as Apple).
  - Government-issued photo ID of the account representative + business verification documents.
  - Google Payments Merchant Profile for `Lucid Dynamics Inc` (required if you enable in-app billing later).
  - Google Cloud Service Account JSON key (granted `Release Manager` permission in Play Console) for automated CI/CD uploads.

---

## 2. Local Development & Device Testing (iPhone, iPad & Android)

```powershell
cd servton-mobile
copy .env.example .env
# Fill in EXPO_PUBLIC_SUPABASE_ANON_KEY in .env
npm install
npm run typecheck
npx expo start
```

- Install **Expo Go** from the Apple App Store (iPhone / iPad) or Google Play Store (Android).
- Scan the QR code shown in the terminal to test both **Business Owner** and **Admin Operator** portals live on your phone and iPad.

---

## 3. Step-by-Step Final Product Release Pipeline

### Step 1: Link Expo EAS & Create App Icons
1. Add 1024×1024 PNG icon (`assets/icon.png`) and adaptive foreground (`assets/adaptive-icon.png`) exported from Servton's vector mark, then reference them in `app.json`.
2. Run `npx eas-cli login` and `npx eas-cli init` inside `servton-mobile/` — paste the generated `projectId` into `app.json` (`expo.extra.eas.projectId`).
3. Fill in `appleId`, `ascAppId`, and `appleTeamId` inside `eas.json` (and place your Google Play service account JSON locally or in GitHub Secrets).

### Step 2: Internal Beta (TestFlight + Google Play Internal Testing)
```powershell
cd servton-mobile
# Build signed iOS binary for TestFlight
npm run eas:preview:ios
# Build installable Android APK for direct phone testing
npm run eas:preview:android
```
Test on at least one iPhone, one iPad (checking left sidebar rail & landscape rotation), and one Android phone.

### Step 3: Store Compliance Checklist (Prevents Rejection)
- **App Store Review Demo Account:** Provide a test business-owner login in App Store Connect & Play Console review notes (never give reviewers an admin operator password!).
- **Account Deletion (Mandatory for Apple 5.1.1(v) & Google Play):** Already built into `Settings → Request Account Deletion`.
- **B2B SaaS Billing Rule:** Servton subscriptions (`Starter $45/mo`, `Pro $119/mo`) are purchased and managed on `https://www.servton.com`. Keep external checkout links out of the iOS app unless using Apple In-App Purchase (or Apple's External Link Account Entitlement).
- **App Privacy / Data Safety Form:** Declare account info, phone/call logs, photos, optional approximate/precise location, and diagnostics matching `https://www.servton.com/privacy`.

### Step 4: Automated CI/CD Release to Both Stores
1. Create an Expo Access Token at https://expo.dev/settings/access-tokens and add it to GitHub Repository Secrets as `EXPO_TOKEN`.
2. Create a protected GitHub Environment named `production-app-stores` with yourself (`ziadawood`) as required reviewer.
3. Every push to `servton-mobile/**` automatically runs `.github/workflows/mobile-eas-release.yml`:
   - **Stage 1:** TypeScript verification (`npm run typecheck`).
   - **Stage 2:** EAS Preview Build (staging/internal testing).
   - **Stage 3 (Manual Approval Gate):** Click **Approve and deploy** to run `eas build --platform all --profile production --auto-submit`, uploading signed `.ipa` to **App Store Connect** and `.aab` to **Google Play Console** for final release!
