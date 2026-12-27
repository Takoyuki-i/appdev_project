# CCIT 106 — Campus Event Management System Test Cases

## Purpose
This document records manual tests performed on the Campus Event Management System. Results reflect only observed behavior. A test marked **Not Tested**, **Partial**, or **Needs Recheck** must not be reported as a confirmed pass.

## Test environment
- Application: Campus Event Management System
- Repository: https://github.com/Takoyuki-i/appdev_project
- Environment: Local development environment
- Application port reported during testing: `3001`
- Test type: Manual functional, validation, access-control, accessibility, and scalability checks
- Evidence folder: `docs/evidence/`

## Test cases

| ID | Requirement / area | Test procedure | Expected result | Observed result | Status | Evidence file |
|---|---|---|---|---|---|---|
| TC-01 | FR-1 Authentication — valid login | Sign in with a valid test account. | The user is authenticated and reaches the appropriate page. | Login succeeded and the expected page opened. This verifies the tested login path only; institutional SSO is not yet verified. | Pass (observed login path) | `docs/evidence/TC-01-valid-login.png` |
| TC-02 | FR-1 Authentication — invalid login | Attempt to sign in with invalid credentials. | Access is denied and an appropriate error is shown. | Invalid credentials were rejected. | Pass | `docs/evidence/TC-02-invalid-login.png` |
| TC-03 | FR-2 / NFR-1 Public event visibility | Open the homepage while logged out and inspect event listings/details. | Visitors can view events and their statuses without logging in. | Event names and dates were visible, but event statuses were not shown, including after clicking an event. | Fail | `docs/evidence/TC-03-public-events.png` |
| TC-04 | FR-2 Public event status correctness | While logged out, inspect events with known upcoming, ongoing, and ended states. | Each public event displays the correct status. | Status correctness has not been independently verified; the public status display issue observed in TC-03 affects this test. | Not Tested / blocked by TC-03 | `docs/evidence/TC-04-event-statuses.png` |
| TC-05 | FR-3 Event proposal — valid submission | Submit a proposal with valid required details, then check the admin pending-proposal view. | The proposal is submitted and saved as Pending; the user receives confirmation as specified by the system. | Submission succeeded and the admin could see the pending proposal. The submitter could not view the submitted proposal's details/status afterward. Whether a separate submitter status view is explicitly required needs review. | Partial | `docs/evidence/TC-05-valid-proposal.png` |
| TC-06 | FR-3 Input validation — missing required field | Leave a required proposal field blank and submit. | Submission is blocked and the missing field is identified. | Submission was blocked and the missing field was identified. | Pass | `docs/evidence/TC-06-required-field-validation.png` |
| TC-07 | FR-4 Conflict prevention — overlapping proposal | Submit a proposal whose time overlaps a confirmed event at the same venue. | The conflicting proposal is blocked or rejected according to the documented workflow. | The app blocked the proposal due to a conflict. Exact schedule and venue details should be retained in evidence to confirm this was a genuine same-venue overlap. | Partial / verify setup | `docs/evidence/TC-07-overlapping-proposal.png` |
| TC-08 | FR-4 Conflict prevention — non-overlapping proposal | Submit a proposal for a venue/time believed to be free of conflicts; first check all approved events at that venue. | If there is no overlap with a confirmed event at the same venue, the proposal should be allowed to proceed for approval. | The proposal was rejected despite appearing to have an available slot. The schedule must be checked against all approved events before confirming the defect. | Fail observed / investigate | `docs/evidence/TC-08-nonconflicting-proposal.png` |
| TC-09 | FR-5 Approval workflow — approve | As an authorized admin, approve a pending proposal. | Status updates to Approved and the event appears publicly as appropriate. | Approval succeeded, status updated, and the event appeared publicly. | Pass | `docs/evidence/TC-09-admin-approval.png` |
| TC-10 | FR-5 Approval workflow — reject | As an authorized admin, reject a pending proposal, then inspect the saved status and public calendar. | The proposal is rejected, the status is represented correctly, and rejected events do not appear as approved public events. | The rejection action succeeded and the rejected event was not shown publicly. The saved/displayed rejection status still needs rechecking. No submitter notification feature was observed; the requirements document does not explicitly specify notifications. | Partial / Needs Recheck | `docs/evidence/TC-10-admin-rejection.png` |
| TC-11 | NFR-2 Accessibility — keyboard operation | Use Tab/Shift+Tab to navigate; inspect focus indicator; use Enter/Space on controls. | Main interactive elements are keyboard-operable and focus is visible. | Tab/Shift+Tab navigation, visible focus indicator, and Enter/Space activation worked in the tested flow. This is not a complete WCAG 2.1 AA or screen-reader audit. | Pass for tested keyboard checks | `docs/evidence/TC-11-keyboard-focus.png` |
| TC-12 | NFR-4 Security — non-admin admin-page access | Sign in as a non-admin user and attempt to open the admin page. | Non-admin users cannot access admin settings or approval functions. | The page appeared to load briefly, but the admin dashboard did not appear. This verifies the observed page-access behavior only, not every backend endpoint. | Pass for observed page access | `docs/evidence/TC-12-nonadmin-admin-page.png` |
| TC-13 | NFR-4 Security — non-admin approval access | As a non-admin, attempt to access approval controls or approve a proposal. | The non-admin cannot access or perform admin-only approval actions. | The admin interface did not load for the non-admin, and approval controls were unavailable. A previously mentioned proposal-status change had unclear cause/direction and is not confirmed as an unauthorized action. | Pass for observed interface access; endpoint authorization not fully tested | `docs/evidence/TC-13-nonadmin-approval.png` |
| TC-14 | NFR-5 Scalability — 300 concurrent users | Run a controlled load test with a suitable load-testing tool and record results. | The system supports up to 300 concurrent active users within defined performance thresholds. | Java was not checked, JMeter was not installed, and no load test was run because the laptop is borrowed and software installation is not appropriate. | Not Tested | `docs/evidence/TC-14-load-test-results.png` |
| TC-15 | Boundary / negative validation — whitespace-only title | Enter spaces only in the event title and submit. | Whitespace-only title is rejected with validation feedback. | Submission was blocked. Maximum-length and other boundary cases remain untested. | Pass for whitespace-only title | `docs/evidence/TC-15-whitespace-title.png` |

## Evidence capture checklist

Capture screenshots only after reproducing the test. Do not create screenshots that imply an unperformed test.

- [ ] TC-01 — valid login
- [ ] TC-02 — invalid login
- [ ] TC-03 — public event list with statuses missing
- [ ] TC-04 — status correctness test, after status display is fixed or test setup is clarified
- [ ] TC-05 — successful proposal and Pending state visible to admin
- [ ] TC-06 — missing required field validation
- [ ] TC-07 — overlapping same-venue proposal blocked
- [ ] TC-08 — apparently available slot rejected, with venue/time visible if possible
- [ ] TC-09 — admin approval and resulting public event
- [ ] TC-10 — rejection action and saved/displayed status
- [ ] TC-11 — visible keyboard focus and keyboard-operated control
- [ ] TC-12 — non-admin blocked from admin page
- [ ] TC-13 — non-admin has no approval controls / cannot access approval action
- [ ] TC-14 — actual load-test report, only if a load test is later performed; otherwise leave Not Tested and do not fabricate evidence
- [ ] TC-15 — whitespace-only title rejected

## Additional coverage still needed

The requirements document also includes or implies checks not fully covered by the current observations:

- FR-1 specifically says institutional single sign-on (SSO). Successful username/password login does not prove SSO compliance. Verify the intended authentication requirement with the instructor/product owner.
- NFR-2 requires WCAG 2.1 AA and screen-reader compatibility. The keyboard check above is only a partial accessibility check.
- NFR-3 specifies 99.5% uptime during peak hours. This requires an agreed measurement window and availability evidence; it cannot be proved by a quick manual test.
- NFR-6 maintainability describes separation of frontend components from backend API services. This is better assessed by code/repository review than by a UI screenshot.
- TC-14 scalability remains Not Tested until real load-test results are collected.

## Test result rules

- **Pass:** the observed result matches the expected result for the tested scope.
- **Fail:** the observed result does not match the expected result.
- **Partial / Needs Recheck:** some behavior worked, but a requirement or test setup remains unresolved.
- **Not Tested:** the test has not been executed or no valid result was collected.
