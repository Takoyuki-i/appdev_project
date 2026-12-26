M1
PS C:\Users\L. L490\appdev_project> npx vitest run --reporter=verbose
◇ injected env (6) from .env.test

 RUN  v5.1.2 C:/Users/L. L490/appdev_project

stdout | tests/routes.test.js
Connected to MySQL

 ✓ tests/routes.test.js > public routes > GET /health reports ok 55ms
 ✓ tests/routes.test.js > anonymous access > redirects an anonymous user away from /events 15ms
 ✓ tests/routes.test.js > POST /events as user s1 > rejects an invalid description with 422 and keeps what was typed 33ms
 ✓ tests/routes.test.js > POST /events as user s1 > redirects with 303 after a valid submission 41ms
 × tests/routes.test.js > POST /events as user s1 > refuses a POST without a CSRF token 65ms
   → expected 303 to be 403 // Object.is equality
 ✓ tests/routes.test.js > ownership and roles > user s2 cannot read event 7, which belongs to s1 366ms
 ✓ tests/routes.test.js > ownership and roles > user s1 can read their own event 7 197ms
 ✓ tests/routes.test.js > ownership and roles > a student is refused the staff reports page with 403 221ms
 ✓ tests/routes.test.js > ownership and roles > staff can open the reports page 178ms
 ✓ tests/routes.test.js > ownership and roles > a new user sees the empty state, not a blank table 185ms
 ✓ tests/validation.test.js > validateRequest > accepts a valid request 7ms
 ✓ tests/validation.test.js > validateRequest > rejects an unknown document type 1ms
 ✓ tests/validation.test.js > validateRequest > purpose of 4 characters (below minimum) -> valid: false 0ms
 ✓ tests/validation.test.js > validateRequest > purpose of 5 characters (exact minimum) -> valid: true 1ms
 ✓ tests/validation.test.js > validateRequest > purpose of 255 characters (exact maximum) -> valid: true 0ms
 ✓ tests/validation.test.js > validateRequest > purpose of 256 characters (above maximum) -> valid: false 0ms
 ✓ tests/validation.test.js > validateRequest > rejects an empty purpose 0ms
 ✓ tests/validation.test.js > validateRequest > rejects a purpose that is only spaces 0ms
 ✓ tests/validation.test.js > validateRequest > trims surrounding whitespace before measuring 1ms
 ✓ tests/validation.test.js > validateRequest > accepts ñ and apostrophes 1ms
 ✓ tests/validation.test.js > validateRequest > handles a missing body without throwing 0ms

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯

 FAIL  tests/routes.test.js > POST /events as user s1 > refuses a POST without a CSRF token
AssertionError: expected 303 to be 403 // Object.is equality

- Expected
+ Received

- 403
+ 303

 ❯ tests/routes.test.js:62:24
     60|     const res = await s1.post('/events').type('form')
     61|       .send({ eventName: 'Campus Hackathon', description: 'Annual coding competition for st…
     62|     expect(res.status).toBe(403);
       |                        ^
     63|   });
     64| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 20 passed (21)
   Start at  01:05:10
   Duration  5.36s (tests 60%, import 37%, worker 2%, transform 1%)

    Isolate  2 workers spawned · ~395ms startup each (spawn + environment, per file)
             at least ~395ms faster with isolate: false — reuses workers across files instead of one per file



M2
PS C:\Users\L. L490\appdev_project> npx vitest run --reporter=verbose
◇ injected env (6) from .env.test

 RUN  v5.1.2 C:/Users/L. L490/appdev_project

stdout | tests/routes.test.js
Connected to MySQL

 ✓ tests/routes.test.js > public routes > GET /health reports ok 46ms
 ✓ tests/routes.test.js > anonymous access > redirects an anonymous user away from /events 14ms
 ✓ tests/routes.test.js > POST /events as user s1 > rejects an invalid description with 422 and keeps what was typed 17ms
 ✓ tests/routes.test.js > POST /events as user s1 > redirects with 303 after a valid submission 20ms
 ✓ tests/routes.test.js > POST /events as user s1 > refuses a POST without a CSRF token 8ms
 × tests/routes.test.js > ownership and roles > user s2 cannot read event 7, which belongs to s1 165ms
   → expected 200 to be 404 // Object.is equality
 ✓ tests/routes.test.js > ownership and roles > user s1 can read their own event 7 164ms
 ✓ tests/routes.test.js > ownership and roles > a student is refused the staff reports page with 403 155ms
 ✓ tests/routes.test.js > ownership and roles > staff can open the reports page 173ms
 ✓ tests/routes.test.js > ownership and roles > a new user sees the empty state, not a blank table 164ms
 ✓ tests/validation.test.js > validateRequest > accepts a valid request 6ms
 ✓ tests/validation.test.js > validateRequest > rejects an unknown document type 1ms
 ✓ tests/validation.test.js > validateRequest > purpose of 4 characters (below minimum) -> valid: false 0ms
 ✓ tests/validation.test.js > validateRequest > purpose of 5 characters (exact minimum) -> valid: true 0ms
 ✓ tests/validation.test.js > validateRequest > purpose of 255 characters (exact maximum) -> valid: true 0ms
 ✓ tests/validation.test.js > validateRequest > purpose of 256 characters (above maximum) -> valid: false 0ms
 ✓ tests/validation.test.js > validateRequest > rejects an empty purpose 0ms
 ✓ tests/validation.test.js > validateRequest > rejects a purpose that is only spaces 0ms
 ✓ tests/validation.test.js > validateRequest > trims surrounding whitespace before measuring 1ms
 ✓ tests/validation.test.js > validateRequest > accepts ñ and apostrophes 0ms
 ✓ tests/validation.test.js > validateRequest > handles a missing body without throwing 0ms

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯

 FAIL  tests/routes.test.js > ownership and roles > user s2 cannot read event 7, which belongs to s1
AssertionError: expected 200 to be 404 // Object.is equality

- Expected
+ Received

- 404
+ 200

 ❯ tests/routes.test.js:70:24
     68|     const s2 = await loginAs('s2');
     69|     const res = await s2.get('/events/7');
     70|     expect(res.status).toBe(404);
       |                        ^
     71|     expect(res.text).not.toContain('Annual computer studies seminar');
     72|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 20 passed (21)
   Start at  01:13:10
   Duration  4.69s (tests 55%, import 42%, worker 3%, transform 1%)

    Isolate  2 workers spawned · ~444ms startup each (spawn + environment, per file)
             at least ~444ms faster with isolate: false — reuses workers across files instead of one per file




M3

PS C:\Users\L. L490\appdev_project> npx vitest run --reporter=verbose
◇ injected env (6) from .env.test

 RUN  v5.1.2 C:/Users/L. L490/appdev_project

stdout | tests/routes.test.js
Connected to MySQL

 ✓ tests/routes.test.js > public routes > GET /health reports ok 47ms
 ✓ tests/routes.test.js > anonymous access > redirects an anonymous user away from /events 14ms
 × tests/routes.test.js > POST /events as user s1 > rejects an invalid description with 422 and keeps what was typed 34ms
   → expected 303 to be 422 // Object.is equality
 ✓ tests/routes.test.js > POST /events as user s1 > redirects with 303 after a valid submission 18ms
 ✓ tests/routes.test.js > POST /events as user s1 > refuses a POST without a CSRF token 10ms
 ✓ tests/routes.test.js > ownership and roles > user s2 cannot read event 7, which belongs to s1 169ms
 ✓ tests/routes.test.js > ownership and roles > user s1 can read their own event 7 191ms
 ✓ tests/routes.test.js > ownership and roles > a student is refused the staff reports page with 403 187ms
 ✓ tests/routes.test.js > ownership and roles > staff can open the reports page 222ms
 ✓ tests/routes.test.js > ownership and roles > a new user sees the empty state, not a blank table 218ms
 ✓ tests/validation.test.js > validateRequest > accepts a valid request 11ms
 ✓ tests/validation.test.js > validateRequest > rejects an unknown document type 2ms
 ✓ tests/validation.test.js > validateRequest > purpose of 4 characters (below minimum) -> valid: false 1ms
 ✓ tests/validation.test.js > validateRequest > purpose of 5 characters (exact minimum) -> valid: true 1ms
 ✓ tests/validation.test.js > validateRequest > purpose of 255 characters (exact maximum) -> valid: true 1ms
 ✓ tests/validation.test.js > validateRequest > purpose of 256 characters (above maximum) -> valid: false 1ms
 ✓ tests/validation.test.js > validateRequest > rejects an empty purpose 1ms
 ✓ tests/validation.test.js > validateRequest > rejects a purpose that is only spaces 1ms
 ✓ tests/validation.test.js > validateRequest > trims surrounding whitespace before measuring 3ms
 ✓ tests/validation.test.js > validateRequest > accepts ñ and apostrophes 1ms
 ✓ tests/validation.test.js > validateRequest > handles a missing body without throwing 1ms

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯

 FAIL  tests/routes.test.js > POST /events as user s1 > rejects an invalid description with 422 and keeps what was typed
AssertionError: expected 303 to be 422 // Object.is equality

- Expected
+ Received

- 422
+ 303

 ❯ tests/routes.test.js:36:24
     34|     const res = await s1.post('/events').type('form')
     35|       .send({ _csrf, eventName: 'Hackathon', description: 'abc' });
     36|     expect(res.status).toBe(422);
       |                        ^
     37|     expect(res.text).toContain('Description must be 5–255 characters.');
     38|     expect(res.text).toContain('value="abc"');

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 20 passed (21)
   Start at  01:16:25
   Duration  4.72s (tests 58%, import 38%, worker 3%, transform 1%)

    Isolate  2 workers spawned · ~419ms startup each (spawn + environment, per file)
             at least ~419ms faster with isolate: false — reuses workers across files instead of one per file

PS C:\Users\L. L490\appdev_project> 