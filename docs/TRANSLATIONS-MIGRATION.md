# BSU translations phase 1

## What's implemented
- PostgreSQL table `site_translations` (migration 0012)
- Protected CCR-only translation CRUD and preview translation endpoint
- Public read-only `GET /api/v1/translations/public?namespace=menu&locale=ky` (approved text only)
- Admin screen `/admin/translations` and same-origin session BFF
- LibreTranslate-compatible external/loopback provider, off by default

## Important limitations
This is **phase 1**, not the complete migration. Existing TypeScript/JSON text is **not deleted or replaced**. Public pages still use legacy loaders until the migration and QA are complete. News editor translation fields are not yet wired to `EditorialItem` or to public news API; the catalog supports namespaced news keys. We deliberately preserve all current published content.

## Translation service
Set `BSU_TRANSLATE_API_URL=https://your-secured-translator.example/translate` on the **backend**, and `BSU_TRANSLATE_API_KEY` if needed. A local LibreTranslate-compatible endpoint such as `http://127.0.0.1:5000/translate` is accepted, but make sure that address is reachable **from the backend runtime/container**, not merely from the host PC. Do not expose an unauthenticated translate endpoint to the internet. Check available Kyrgyz/Chinese models first; unsupported languages return errors rather than fabricating translations.

## Run
From backend directory: `alembic upgrade head`, then restart backend and Next.js. Next.js route at `/admin/translations` requires CCR account.

## Next stages
1. Migration/export of hard-coded UI dictionaries and 1000 archive records with locale audit.
2. Public server-side catalog loader with versioned caching, missing-key warnings and fallback.
3. Editorial item per-locale fields and approval workflow, plus translation history.
4. Verify 4 languages on every route before deleting hardcoded translations.
