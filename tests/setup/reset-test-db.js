const fs = require('node:fs');
const path = require('node:path');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

module.exports = async function setup() {
  if (process.env.DB_NAME !== 'event_management_test') {
    throw new Error('Refusing to reset ' + process.env.DB_NAME + ' — tests must use event_management_test');
  }

  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    multipleStatements: true
  });

  try {
    // Drop child table first so the dump can be re-run cleanly on every test run
    await conn.query(`
      DROP TABLE IF EXISTS events;
      DROP TABLE IF EXISTS eventorganizer;
      DROP TABLE IF EXISTS venues;
      DROP TABLE IF EXISTS departments;
      DROP TABLE IF EXISTS accounts;
    `);

    const schema = fs.readFileSync(
      path.join(__dirname, '../../database/event_managementdb.sql'),
      'utf8'
    );
    await conn.query(schema);

    const hash = await bcrypt.hash('test-password', 10);

    // Seed test accounts (matches your accounts table columns)
    await conn.query(
      `INSERT INTO accounts (accountId, firstName, lastName, username, passwordHash, email, accountStatus) VALUES
        (1, 'Ana',   'Reyes',      's1',     ?, 's1@my.cspc.edu.ph',  'active'),
        (2, 'Marco', 'Villanueva', 's2',     ?, 's2@my.cspc.edu.ph',  'active'),
        (3, 'Liza',  'Bautista',   'staff1', ?, 'staff1@cspc.edu.ph', 'active'),
        (4, 'Jun',   'Ocampo',     's3',     ?, 's3@my.cspc.edu.ph',  'active')`,
      [hash, hash, hash, hash]
    );

    // Seed test events (venues 1–2 and departments 1–5 are already seeded by event_managementdb.sql)
    // Keep eventId 7 owned by accountId 1 (headId) for the cross-account test
    await conn.query(
      `INSERT INTO events (eventId, eventName, description, headId, coHeadId, organizers, eventDate, startTime, endTime, venueId, eventScope, departmentId) VALUES
        (7,  'CCS Tech Summit',   'Annual computer studies seminar', 1, NULL, 'CCS Council', '2026-11-15', '09:00:00', '12:00:00', 1, 'Department', 1),
        (12, 'Engineering Week',  'College-wide engineering expo',   2, NULL, 'CEA Council', '2026-11-20', '13:00:00', '17:00:00', 2, 'Department', 2)`
    );
  } finally {
    await conn.end();
  }
};