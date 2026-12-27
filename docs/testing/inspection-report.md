# Testing Inspection Report — CSPC Events Desk

- **Name:** 1. Vic Anthony Tomas 2. Karl Barra 3. Gabriel Estadilla
- **Section:** BSIT-3A
- **Date:** December 27, 2026

# Testing Inspection Report — CSPC Events Desk

## 1. Test Environment
- **Framework:** Vitest, Supertest
- **Database:** MySQL (`event_management_test`), reset via `tests/setup/reset-test-db.js`
- **Command:** `npx vitest run --reporter=verbose`
- **Output Log:** `docs/testing/test-run.txt`

## 2. Automated Test Coverage
- **Unit Validation (`tests/validation.test.js`):** Verifies boundary lengths, whitespace trimming, empty inputs, special characters, and unknown types.
- **Route & Integration (`tests/routes.test.js`):**
  - Public route check (`GET /health`)
  - Anonymous redirect (`GET /events` → `/login`)
  - Login authentication (`POST /login` via `username` and `bcryptjs`)
  - CSRF protection (`403` on missing/invalid `_csrf` token)
  - Event creation validation (`422` retaining user input on invalid description) and valid creation (`303` redirect)
  - Ownership enforcement (`s2` receives `404` on `s1`'s event `7`; `s1` receives `200`)
  - Role restriction (`s1` receives `403` on `/admin/reports`; `staff1` receives `200`)
  - Empty state handling (`s3` sees empty-state message)

## 3. Repeatability Check
- Confirmed `npx vitest run --reporter=verbose` passes cleanly on consecutive runs with no duplicate-key errors or leftover test records.

## 4. Mutation Check Summary
- See `docs/testing/mutation-check.md` for full details and failing output.
  - **M1 (CSRF check disabled):** Caught by `refuses a POST without a CSRF token`
  - **M2 (Ownership check removed):** Caught by `user s2 cannot read event 7, which belongs to s1`
  - **M3 (Validation minimum lowered):** Caught by `rejects an invalid description with 422 and keeps what was typed`
- All three mutations were reverted and the full suite passes again.