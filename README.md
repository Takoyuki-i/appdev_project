# CSPC Event Management System

## 1. About the Project

The CSPC Event Management System is a web-based application developed as an academic project for Camarines Sur Polytechnic Colleges (CSPC). It provides a centralized platform for organizing, submitting, and managing campus events.

**Who uses it:**
- **Event Organizers / Users:** Register an account, log in, submit new event requests, and monitor event statuses on their dashboard.
- **Administrators:** Review submitted event requests and manage event records through the administrative interface.

## 2. Live URL

Production deployment (Railway, HTTPS):  
https://dazzling-upliftment-production-e5ea9a7c.up.railway.app/

## 3. Technologies Used

- **Node.js (`>=20.0.0`)** – Runs the server-side JavaScript application.
- **Express.js** – Handles application routes, middleware, and HTTP requests.
- **EJS** – Renders server-side HTML templates.
- **CSS & JavaScript** – Styles the interface and provides client-side functionality.
- **MySQL** – Stores and manages application data and persistent user sessions.
- **express-session & express-mysql-session** – Manages database-backed sessions in development and production (and memory sessions during automated tests).
- **bcrypt / bcryptjs** – Hashes and verifies user passwords.
- **Railway** – Hosts the Node.js application and managed MySQL database.

## 4. Setup from a Clean Clone

### Prerequisites

Before you start, make sure you have:
- **Node.js** `>=20.0.0` and **npm** (check with `node -v` and `npm -v`)
- **Git** (check with `git --version`)
- **MySQL Server** (or **XAMPP** / **MAMP** with MySQL running)

### Steps

1. **Clone the repository and enter the project folder:**
   ```bash
   git clone [https://github.com/Takoyuki-i/appdev_project.git](https://github.com/Takoyuki-i/appdev_project.git)
   cd appdev_project
   ```

2. **Install dependencies:**
   ```bash
   npm ci
   ```

3. **Create your local `.env` file from `.env.example`:**
   - **Windows (PowerShell):**
     ```powershell
     Copy-Item .env.example .env
     ```
   - **macOS / Linux / Git Bash:**
     ```bash
     cp .env.example .env
     ```

4. **Generate a session secret:**
   ```bash
   node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
   ```
   Open `.env` in a text editor and set:
   - `DB_HOST=localhost`
   - `DB_PORT=3306` *(change if your XAMPP/MAMP MySQL uses a different port, e.g., `8889`)*
   - `DB_USER=root`
   - `DB_PASSWORD=` *(your local MySQL password, or leave blank if your local root user has none)*
   - `DB_NAME=event_managementdb`
   - `SESSION_SECRET=` *(paste the 96-character hex string you generated above)*

   Never commit `.env` to Git.

5. **Create the database and import the schema:**
   Make sure your MySQL server is **started** first.
   - **Using the MySQL CLI (Windows / macOS / Linux):**
     ```bash
     mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS event_managementdb;"
     mysql -u root -p event_managementdb < database/event_managementdb.sql
     ```
   - **If `mysql` is not in your PATH (e.g., XAMPP / MAMP):**
     Open **phpMyAdmin**, create a new database named `event_managementdb`, open the **Import** tab, choose `database/event_managementdb.sql`, and click **Import**.

6. **Start the application:**
   ```bash
   npm start
   ```

7. **Verify it is running:**
   - Open `http://localhost:3000` (or the `PORT` set in your `.env`).
   - Open `http://localhost:3000/health` and confirm it returns `{"status":"ok"}`.

## 5. Environment Variables

| Variable | Example / Default | Purpose | Secret? |
| --- | --- | --- | --- |
| `NODE_ENV` | `development` (`production` on host, `test` for tests) | Controls secure cookies, `trust proxy`, and session store selection | No |
| `PORT` | `3000` | Port the HTTP server listens on (`process.env.PORT \|\| 3000`) | No |
| `DB_HOST` | `localhost` | MySQL server hostname | No |
| `DB_PORT` | `3306` | MySQL server port | No |
| `DB_USER` | `root` | MySQL username | No |
| `DB_PASSWORD` | *(blank in `.env.example`)* | MySQL password | **Yes** |
| `DB_NAME` | `event_managementDB` | MySQL database name | No |
| `DB_SSL` | `false` (`true` if TLS is required) | Enables TLS/SSL for managed MySQL connections | No |
| `SESSION_SECRET` | *(blank in `.env.example`)* | 96-character hex string used to sign session cookies | **Yes** |

*Note: Keep real values for `DB_PASSWORD` and `SESSION_SECRET` only in your local `.env` or your hosting provider's environment settings.*

## 6. Database

The SQL schema is stored in `database/event_managementdb.sql`. Full column-level documentation is available in [`docs/schema.md`](docs/schema.md).

**Tables:**
- `accounts` – User account credentials and profile details
- `departments` – Campus departments
- `eventorganizer` – Event organizer records
- `events` – Submitted campus event requests and statuses
- `venues` – Available event venues
- `sessions` – Managed automatically by `express-mysql-session` when running outside `test` mode

To apply the schema to a database:
```bash
mysql -h <host> -P <port> -u <user> -p <dbname> < database/event_managementdb.sql
```

## 7. Routes

| Method | Path | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/health` | Public | Health check endpoint returning `200 OK` and `{"status":"ok"}` |
| `GET` | `/` | Public | Renders the homepage (`index.ejs`) |
| `GET` | `/register` | Public | Displays the registration form (`register.ejs`) |
| `POST` | `/register` | Public | Creates a new user account |
| `GET` | `/login` | Public | Displays the login form (`login.ejs`) |
| `POST` | `/login` | Public | Authenticates the user and starts a session |
| `POST` | `/logout` | Authenticated | Destroys the session and redirects to `/login` |
| `GET` | `/dashboard` | Authenticated | Renders the user dashboard (`dashboard.ejs`) |
| `GET` | `/events/new` | Authenticated | Displays the event submission form (`event_form.ejs`) |
| `POST` | `/events/new` | Authenticated | Submits a new event request |
| `GET` | `/admin` | Admin | Renders the administrative interface (`admin.ejs`) |

*(Double-check `app.js` for any additional approve/reject/edit routes and add them to this table.)*

## 8. Project Structure

```text
appdev_project/
├── database/
│   └── event_managementdb.sql
├── docs/
│   ├── architecture.md
│   ├── schema.md
│   └── deployment/
│       ├── audit.txt
│       ├── deployment-record.md
│       ├── smoke-test.md
│       ├── turnover.md
│       └── user-guide.md
├── public/
│   ├── css/
│   │   ├── index.css
│   │   └── login.css
│   ├── images/
│   │   └── cspc-seal.png
│   └── js/
│       └── admin.js
├── views/
│   ├── admin.ejs
│   ├── dashboard.ejs
│   ├── event_form.ejs
│   ├── index.ejs
│   ├── login.ejs
│   └── register.ejs
├── .env.example
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

See [`docs/architecture.md`](docs/architecture.md) for the request flow diagram and folder descriptions.

## 9. Testing

Run the automated test suite with:
```bash
npm test
```
Tests run with `NODE_ENV=test`, which uses Express's in-memory session store so the test suite does not touch database session records.

## 10. Deployment

The application is deployed on **Railway** (`dazzling-upliftment` service) linked to a managed Railway **MySQL** service.

- **Build Command:** `npm ci` (auto-detected by Railway)
- **Start Command:** `npm start` (`node app.js`)
- **Environment Variables:** Configured in Railway → `dazzling-upliftment` → `Variables`, referencing the managed MySQL service (`${{MySQL.MYSQLHOST}}`, `${{MySQL.MYSQLPORT}}`, `${{MySQL.MYSQLUSER}}`, `${{MySQL.MYSQLPASSWORD}}`, `${{MySQL.MYSQLDATABASE}}`), plus `NODE_ENV=production` and `SESSION_SECRET`.
- **Applying a Schema Change:** Connect to the Railway MySQL instance using its public host/port credentials and run:
  ```bash
  mysql -h <railway-host> -P <railway-port> -u <user> -p <dbname> < database/event_managementdb.sql
  ```
- **Reading Logs:** Open Railway → `dazzling-upliftment` → **Deployments** → select the deployment → **Build Logs** or **Deploy Logs**.
- **Rolling Back:** Open Railway → `dazzling-upliftment` → **Deployments** → select the last working deployment → click **Redeploy** (or **Rollback**).

See [`docs/deployment/deployment-record.md`](docs/deployment/deployment-record.md) and [`docs/deployment/turnover.md`](docs/deployment/turnover.md) for operational records and recovery steps.

## 11. Known Issues

- Self-service password reset and email notifications are not yet implemented.
- *(Add any other deferred defects from your project here before submitting.)*

## 12. AI-Use Disclosure

Generative AI tools (Gemini) were used during Final Laboratory 3 to assist with troubleshooting Railway deployment errors, structuring environment portability changes, and drafting documentation templates (`README.md`, architecture, schema, user guide, deployment record, and turnover note). All code, database queries, configurations, smoke tests, and documentation were reviewed, edited, and verified by the group.

## Developers

- Barra, Karl Dave
- Estadilla, Gabriel
- Tomas, Vic Anthony

## License

This project was developed for academic purposes (CCIT 106 — Camarines Sur Polytechnic Colleges).