# MesoArc Web

Static marketing and legal website for **MesoArc** (`https://mesoarc.metehanariman.com`), built with **Astro** using the app's Dark-First Cast-Iron & Warm Chalk design system (`Figtree` self-hosted, zero tracking, zero external font requests).

## Commands

```bash
npm install
npm run dev      # Local dev server
npm run build    # Static build -> dist/
npm run preview  # Preview dist/ locally
```

## Output URLs

`astro.config.mjs` uses `build.format = "file"` so every in-app `LegalLinks` URL and App Store / Google Play URL resolves directly:

| Page | English (default) | Turkish |
|---|---|---|
| Landing | `/` (`dist/index.html`) | `/tr/` (`dist/tr/index.html`) |
| Privacy Policy | `/privacy.html` | `/tr/privacy.html` |
| Terms of Use | `/terms.html` | `/tr/terms.html` |
| Support | `/support.html` | `/tr/support.html` |

## Adding a new language

1. Add the locale code to `LocaleCode` in `src/i18n/types.ts`.
2. Create `src/i18n/locales/<code>.ts` exporting a `SiteCopy` object (TypeScript checks every field).
3. Register the locale in `SUPPORTED_LOCALES` and `DICTIONARIES` in `src/i18n/index.ts`.
4. Optionally add localized screenshots under `public/screens/<code>/` (otherwise English screens are used automatically as fallback).

## Going live on the App Store & Google Play

Set `APP_STORE_URL` and `PLAY_STORE_URL` in `src/consts.ts` and rebuild. All "Coming soon" badges across every language automatically switch to live store links.

## Legal & privacy parity

- Operator: Metehan Arıman (individual developer), `hello@metehanariman.com`
- Policy date: December 12, 2026 (`src/consts.ts`)
- Covers local-first storage, optional XChaCha20-Poly1305 cloud sync (iCloud / Google Drive `drive.appdata`), optional read-only Apple Health / Health Connect prefill, Apple Watch & Wear OS companion apps, EXIF-stripped local camera photos, AES-256-GCM backups, 16+ age threshold, GDPR & KVKK rights, and self-hosted fonts.
