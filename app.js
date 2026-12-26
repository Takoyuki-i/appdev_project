const crypto = require('node:crypto');
const express = require('express');
const session = require('express-session');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');

const app = express();

// View engine and body/static middleware
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Session middleware
app.use(session({
  secret: process.env.SESSION_SECRET || 'cspc-events-dev-secret',
  resave: false,
  saveUninitialized: true,
  cookie: { httpOnly: true, sameSite: 'lax' }
}));

// Built-in CSRF middleware (attaches token to views & verifies on POST/PUT/PATCH/DELETE)
app.use((req, res, next) => {
  if (!req.session.csrfToken) {
    req.session.csrfToken = crypto.randomBytes(32).toString('hex');
  }
  res.locals.csrfToken = req.session.csrfToken;
  res.locals.user = req.session.user || null;

  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
    const token = req.body && req.body._csrf;
    if (!token || token !== req.session.csrfToken) {
      return res.status(403).send('Invalid or missing CSRF token');
    }
  }
  next();
});

// Database connection
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'event_managementDB'
});

db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('Connected to MySQL');
});

// Auth helpers (no role column in accounts table, so staff is checked by @cspc.edu.ph email)
function requireAuth(req, res, next) {
  if (!req.session.user) {
    return res.redirect('/login');
  }
  next();
}

function isStaff(user) {
  return Boolean(
    user &&
    user.email &&
    user.email.endsWith('@cspc.edu.ph') &&
    !user.email.endsWith('@my.cspc.edu.ph')
  );
}

function requireStaff(req, res, next) {
  if (!isStaff(req.session.user)) {
    return res.status(403).send('Forbidden: staff access required');
  }
  next();
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Public routes
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/', (req, res) => {
  res.render('index');
});

app.get('/api/events', async (req, res) => {
  try {
    const [rows] = await db.promise().query('SELECT * FROM events ORDER BY eventDate ASC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

// Auth routes
app.get('/login', (req, res) => {
  res.render('login', { error: null });
});

app.post('/login', async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(401).render('login', { error: 'Username and password are required.' });
  }

  try {
    const [rows] = await db.promise().query(
      'SELECT accountId, firstName, lastName, username, passwordHash, email, accountStatus FROM accounts WHERE username = ? LIMIT 1',
      [username.trim()]
    );
    const account = rows[0];
    if (!account || account.accountStatus !== 'active') {
      return res.status(401).render('login', { error: 'Invalid username or password.' });
    }

    const match = await bcrypt.compare(password, account.passwordHash);
    if (!match) {
      return res.status(401).render('login', { error: 'Invalid username or password.' });
    }

    req.session.user = {
      accountId: account.accountId,
      username: account.username,
      fullName: `${account.firstName} ${account.lastName}`,
      email: account.email
    };

    return res.redirect(303, '/events');
  } catch (err) {
    return res.status(500).render('login', { error: 'Server error. Please try again.' });
  }
});

app.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
});

// Event routes (protected)
app.get('/events', requireAuth, async (req, res) => {
  try {
    const [rows] = await db.promise().query(
      'SELECT eventId, eventName, description, eventDate, startTime, endTime, eventScope FROM events WHERE headId = ? ORDER BY eventDate ASC',
      [req.session.user.accountId]
    );

    if (rows.length === 0) {
      return res.status(200).send('<h1>My Events</h1><p>Create your first event</p>');
    }

    const list = rows
      .map((e) => `<li><a href="/events/${e.eventId}">${escapeHtml(e.eventName)}</a></li>`)
      .join('');
    res.status(200).send(`<h1>My Events</h1><ul>${list}</ul>`);
  } catch (err) {
    res.status(500).send('Database error');
  }
});

app.get('/events/new', requireAuth, (req, res) => {
  res.status(200).send(`
    <form action="/events" method="POST">
      <input type="hidden" name="_csrf" value="${res.locals.csrfToken}">
      <input type="text" name="eventName" value="">
      <input type="text" name="description" value="">
      <input type="date" name="eventDate" value="2026-12-01">
      <input type="time" name="startTime" value="09:00">
      <input type="time" name="endTime" value="12:00">
      <input type="number" name="venueId" value="1">
      <input type="text" name="eventScope" value="Department">
      <input type="number" name="departmentId" value="1">
      <button type="submit">Create Event</button>
    </form>
  `);
});

app.post('/events', requireAuth, async (req, res) => {
  const {
    eventName = '',
    description = '',
    organizers = '',
    eventDate = '2026-12-01',
    startTime = '09:00:00',
    endTime = '12:00:00',
    venueId = 1,
    eventScope = 'Department',
    departmentId = 1
  } = req.body || {};

  const trimmedDesc = String(description).trim();
  const trimmedName = String(eventName).trim();

  if (trimmedName.length < 3 || trimmedDesc.length < 5 || trimmedDesc.length > 255) {
    return res.status(422).send(`
      <p>Description must be 5–255 characters.</p>
      <form action="/events" method="POST">
        <input type="hidden" name="_csrf" value="${res.locals.csrfToken}">
        <input type="text" name="eventName" value="${escapeHtml(eventName)}">
        <input type="text" name="description" value="${escapeHtml(description)}">
      </form>
    `);
  }

  try {
    await db.promise().query(
      `INSERT INTO events (eventName, description, headId, coHeadId, organizers, eventDate, startTime, endTime, venueId, eventScope, departmentId)
       VALUES (?, ?, ?, NULL, ?, ?, ?, ?, ?, ?, ?)`,
      [
        trimmedName,
        trimmedDesc,
        req.session.user.accountId,
        String(organizers).trim() || null,
        eventDate,
        startTime,
        endTime,
        Number(venueId),
        eventScope,
        departmentId ? Number(departmentId) : null
      ]
    );
    return res.redirect(303, '/events');
  } catch (err) {
    return res.status(500).send('Database error');
  }
});

app.get('/events/:id', requireAuth, async (req, res) => {
  try {
    const [rows] = await db.promise().query(
      'SELECT eventId, eventName, description, eventDate FROM events WHERE eventId = ? AND headId = ? LIMIT 1',
      [Number(req.params.id), req.session.user.accountId]
    );
    const event = rows[0];
    if (!event) {
      return res.status(404).send('Event not found');
    }
    res.status(200).send(`<h1>${escapeHtml(event.eventName)}</h1><p>${escapeHtml(event.description)}</p>`);
  } catch (err) {
    res.status(500).send('Database error');
  }
});

// Staff reports route
app.get('/admin/reports', requireAuth, requireStaff, async (req, res) => {
  try {
    const [rows] = await db.promise().query('SELECT COUNT(*) AS totalEvents FROM events');
    res.status(200).send(`<h1>Admin Reports</h1><p>Total events: ${rows[0].totalEvents}</p>`);
  } catch (err) {
    res.status(500).send('Database error');
  }
});

module.exports = app;
module.exports.db = db;