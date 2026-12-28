# TURNOVER NOTE — CSPC Event Management System
Written: December 28, 2026

## 1. Accounts
- **Hosting (Railway):** Held by `[Vic Anthony Tomas / vitomas@my.cspc.edu.ph]` (project: `confident-curiosity`, service: `dazzling-upliftment`). Transfer by inviting the next maintainer under Project Settings → Members or transferring the project inside Railway.
- **Database (Railway MySQL):** Managed service `MySQL` inside the same Railway project; transfers automatically with the project.
- **GitHub Repository:** `https://github.com/Takoyuki-i/appdev_project` (owner: `Takoyuki-i`). Add the next maintainer under repo Settings → Collaborators or transfer ownership under Danger Zone → Transfer.
- **Domain:** Auto-generated Railway HTTPS domain (`https://dazzling-upliftment-production-e5ea9a7c.up.railway.app/`). No separate registrar account required.

## 2. Secrets
All secrets live strictly in **Railway → `dazzling-upliftment` → `Variables`** (never in Git, `.env.example`, or documentation):
- `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` (referenced from `${{MySQL.*}}`)
- `SESSION_SECRET` (96-character hex string)

**To rotate `SESSION_SECRET`:**
1. Generate a new value locally: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`
2. Paste it into Railway → `dazzling-upliftment` → `Variables` → `SESSION_SECRET`.
3. Click **Deploy** to restart the service. (Existing users will need to log in again.)

**To rotate `DB_PASSWORD`:**
1. Update the password in the managed MySQL service.
2. Confirm `${{MySQL.MYSQLPASSWORD}}` updates in `dazzling-upliftment` → `Variables` and redeploy.

## 3. When It Fails
Check in this exact order:
1. **Railway status page** (`status.railway.com`) to rule out a platform outage.
2. **App logs:** Railway → `dazzling-upliftment` → `Deployments` → latest deployment → **Deploy Logs** (and **Build Logs** if the build failed).
3. **Health endpoint:** Run `curl.exe -i https://dazzling-upliftment-production-e5ea9a7c.up.railway.app/health` — expect `200 OK` and `{"status":"ok"}`.
4. **Database connection:** Confirm the `MySQL` service is **Online** on the canvas and that `DB_*` variables still point to `${{MySQL.*}}`.

## 4. Backups
- **Command:**
  ```bash
  mysqldump -h <railway-public-host> -P <railway-public-port> -u <user> -p <dbname> > backup_$(date +%Y%m%d).sql

- **Where kept:** Private team Google Drive / offline folder (never committed to Git).
- **Last restore test:** `[12/26/2026]`
## 5. Known Issues
See Section 11 (**Known Issues**) in [`README.md`](https://github.com/Takoyuki-i/appdev_project/blob/main/README.md#11-known-issues).

## 6. Next Steps
1. Implement self-service password reset and email notifications for event status updates.
2. Expand automated test coverage (`npm test`) to include admin approval/rejection routes and form validation edge cases.
3. Add server-side pagination, search, and status filtering on the dashboard and admin event tables.