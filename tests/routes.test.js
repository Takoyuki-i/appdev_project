const request = require('supertest');
const app = require('../app');
const { db } = app;
const { csrfFrom, loginAs } = require('./helpers/session');

afterAll(async () => {
  if (db && typeof db.promise === 'function') {
    await db.promise().end();
  }
});

describe('public routes', () => {
  it('GET /health reports ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('anonymous access', () => {
  it('redirects an anonymous user away from /events', async () => {
    const res = await request(app).get('/events');
    expect([302, 303]).toContain(res.status);
    expect(res.headers.location).toBe('/login');
  });
});

describe('POST /events as user s1', () => {
  let s1;
  beforeAll(async () => { s1 = await loginAs('s1'); });

  it('rejects an invalid description with 422 and keeps what was typed', async () => {
    const _csrf = await csrfFrom(s1, '/events/new');
    const res = await s1.post('/events').type('form')
      .send({ _csrf, eventName: 'Hackathon', description: 'abc' });
    expect(res.status).toBe(422);
    expect(res.text).toContain('Description must be 5–255 characters.');
    expect(res.text).toContain('value="abc"');
  });

  it('redirects with 303 after a valid submission', async () => {
    const _csrf = await csrfFrom(s1, '/events/new');
    const res = await s1.post('/events').type('form')
      .send({
        _csrf,
        eventName: 'Campus Hackathon',
        description: 'Annual coding competition for students',
        eventDate: '2026-12-01',
        startTime: '09:00:00',
        endTime: '17:00:00',
        venueId: 1,
        eventScope: 'Department',
        departmentId: 1
      });
    expect(res.status).toBe(303);
    expect(res.headers.location).toBe('/events');
  });

  it('refuses a POST without a CSRF token', async () => {
    const res = await s1.post('/events').type('form')
      .send({ eventName: 'Campus Hackathon', description: 'Annual coding competition for students' });
    expect(res.status).toBe(403);
  });
});

describe('ownership and roles', () => {
  it('user s2 cannot read event 7, which belongs to s1', async () => {
    const s2 = await loginAs('s2');
    const res = await s2.get('/events/7');
    expect(res.status).toBe(404);
    expect(res.text).not.toContain('Annual computer studies seminar');
  });

  it('user s1 can read their own event 7', async () => {
    const s1 = await loginAs('s1');
    const res = await s1.get('/events/7');
    expect(res.status).toBe(200);
    expect(res.text).toContain('CCS Tech Summit');
  });

  it('a student is refused the staff reports page with 403', async () => {
    const s1 = await loginAs('s1');
    const res = await s1.get('/admin/reports');
    expect(res.status).toBe(403);
  });

  it('staff can open the reports page', async () => {
    const staff = await loginAs('staff1');
    const res = await staff.get('/admin/reports');
    expect(res.status).toBe(200);
    expect(res.text).toContain('Admin Reports');
  });

  it('a new user sees the empty state, not a blank table', async () => {
    const s3 = await loginAs('s3');
    const res = await s3.get('/events');
    expect(res.status).toBe(200);
    expect(res.text).toContain('Create your first event');
  });
});