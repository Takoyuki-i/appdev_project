# Architecture — CSPC Event Management System

## Request Flow Diagram

```text
Browser (HTTP/HTTPS)
  │
  ├──► Express Routes & Middleware (app.js) ──► Views (views/*.ejs) + Static Assets (public/)
  │
  └──► Express Routes & Middleware (app.js) ──► SQL Queries / Data Access ──► MySQL
                                                                              ├── accounts
                                                                              ├── departments
                                                                              ├── eventorganizer
                                                                              ├── events
                                                                              ├── venues
                                                                              └── sessions
```

## Folder and File Responsibilities

- **`app.js`:** The application entry point. It configures the Express server, environment variables (`process.env.PORT`, `DB_*`, `SESSION_SECRET`), session middleware (`express-mysql-session` in development/production and memory store in `test`), route handlers, authentication guards, and database queries.
- **`database/`:** Stores `event_managementdb.sql`, the schema initialization file used to create the application tables and relationships in MySQL. It does not contain runtime credentials or production data dumps.
- **`docs/`:** Holds project and operational documentation, including this architecture note, the schema reference (`schema.md`), and the `deployment/` folder (`audit.txt`, `smoke-test.md`, `deployment-record.md`, `user-guide.md`, `turnover.md`, and the signed clean-clone test record).
- **`public/`:** Serves static assets directly to the browser without server-side rendering, including stylesheets (`css/index.css`, `css/login.css`), images (`images/cspc-seal.png`), and client-side scripts (`js/admin.js`).
- **`views/`:** Contains the EJS templates rendered by Express routes (`index.ejs`, `register.ejs`, `login.ejs`, `dashboard.ejs`, `event_form.ejs`, and `admin.ejs`). Templates handle HTML presentation only and do not connect to the database directly.