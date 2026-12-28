# Deployment Record — CSPC Event Management System

## 6 Host Checks (Railway)

| # | Check | Status | Details |
| --- | --- | --- | --- |
| 1 | Free/trial use lasts until Week 18 | Pass | Railway trial / credit covers the deployment period through Week 18. |
| 2 | Managed MySQL included | Pass | Railway managed `MySQL` service linked in the same project (`confident-curiosity`). |
| 3 | Sign-up works without a credit card | Pass | [Confirm how your group signed up — e.g., GitHub sign-up with free trial credits]. |
| 4 | Sleeps when idle? | Checked | Railway stays online continuously on the deployed service (no cold-sleep spin-down). |
| 5 | Readable logs | Pass | Accessible under `dazzling-upliftment` → **Deployments** → **Build Logs** / **Deploy Logs**. |
| 6 | Automatic HTTPS | Pass | Enabled automatically on `https://dazzling-upliftment-production-e5ea9a7c.up.railway.app/`. |

## DEPLOYMENT 1

- **Date & Time:** December 28, 2026
- **By:** Vic Anthony Tomas (with Barra, Karl Dave & Estadilla, Gabriel)
- **Commit on `main`:** `[ffd9d40]`
- **Target:** Railway (`confident-curiosity` / `dazzling-upliftment`)
- **Live URL:** https://dazzling-upliftment-production-e5ea9a7c.up.railway.app/
- **Changes included:** Initial production deployment with environment-based configuration (`process.env.PORT`, `DB_*`, `SESSION_SECRET`), `express-mysql-session` persistent store, `/health` endpoint, and Part C documentation.
- **Schema:** Applied `database/event_managementdb.sql` to the managed Railway MySQL database.
- **Smoke test:** `/health` returned `200 OK` · login OK · submit event OK · admin action OK · logout redirect OK (see [`smoke-test.md`](smoke-test.md)).
- **Rollback steps:** Open Railway → `dazzling-upliftment` → **Deployments** → select the last working deployment → click **Redeploy** / **Rollback**.