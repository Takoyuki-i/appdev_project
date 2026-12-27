# CCIT 106 — Defect Log

## Purpose
This log tracks observed failures and items that need investigation. Severity and priority are provisional until the team and instructor agree on their definitions. Do not treat an unverified concern as a confirmed defect.

## Defect and investigation register

| ID | Title | Related test | Current classification | Provisional severity / priority | Reproduction steps | Expected result | Actual result / current evidence | Next action |
|---|---|---|---|---|---|---|---|---|
| DEF-001 | Public event statuses are not displayed | TC-03, TC-04 | Observed failure / likely requirement gap | Medium / P2 (provisional) | 1. Open homepage while logged out. 2. Inspect event list. 3. Click an event and inspect details. | Public visitors can see event statuses without logging in. | Names and dates were visible, but status was not displayed in the list or event details. Screenshot pending: `docs/evidence/TC-03-public-events.png`. | Confirm intended status labels, implement display, then retest TC-03 and TC-04. |
| DEF-002 | Submitter cannot view submitted proposal details/status | TC-05 | Potential gap; requirement interpretation needed | Low–Medium / P2–P3 (provisional) | 1. Submit a valid proposal. 2. Observe confirmation. 3. Try to find the proposal/status as the submitter. | UC-1 says submission should be confirmed and saved as Pending; a dedicated user-facing status page is not explicitly stated in the supplied requirements. | Admin can see the proposal as Pending, but submitter could not view its details/status afterward. | Check whether the course requirements or project scope require a submitter-facing status view before treating this as a confirmed defect. |
| DEF-003 | Apparently available event slot is rejected | TC-08 | Suspected defect; setup must be verified | Medium / P2 (provisional) | 1. Inspect all approved events for the selected venue and date/time. 2. Record the selected slot. 3. Submit a proposal for that slot. 4. Capture the rejection. | A proposal with no overlap at the same venue should proceed to the approval workflow. | Proposal was rejected despite appearing available. It has not yet been confirmed that all approved events and overlap rules were checked. | Verify venue, date, time, duration, and all approved events; then reproduce and inspect conflict-checking logic. |
| DEF-004 | Rejected proposal status needs verification | TC-10 | Unconfirmed investigation item | Not assigned until reproduced | 1. Submit a pending proposal. 2. Reject it as admin. 3. Reopen proposal details/list and inspect stored/displayed status. | The proposal should be represented as Rejected consistently. | Rejection action succeeded and the event was absent from the public calendar, but the final saved/displayed status was not confirmed. | Recheck the status in the admin interface/database using authorized project access. Create a confirmed defect only if the status is wrong. |
| DEF-005 | No submitter notification after rejection | TC-10 | Potential enhancement / requirement review | Low / P3 (provisional) | 1. Submit a proposal. 2. Reject it as admin. 3. Check whether the submitter receives a notification. | A notification would improve usability, but the supplied requirements do not explicitly require notifications. | No notification feature was observed. | Confirm scope with the instructor. Do not mark as a requirements violation unless notification is required. |

## Security investigation note

TC-12 and TC-13 were reported as passing for the observed interface behavior because the non-admin could not load the admin dashboard and did not have approval controls. A proposal-status change was mentioned earlier, but its cause and direction were unclear. It is **not** currently a confirmed security defect and must not be attributed to the non-admin without evidence.

If later testing proves that a non-admin can change proposal status or invoke an admin-only endpoint, add a new confirmed security defect with:
- exact account role used (do not record passwords),
- endpoint/action attempted,
- steps to reproduce,
- expected and actual behavior,
- timestamp and screenshot/log evidence,
- severity and priority assigned according to the course rubric.

## Defect record template

Copy this section for each newly confirmed defect:

### DEF-XXX — [Short title]
- **Related test case:**
- **Status:** New / Confirmed / In Progress / Fixed / Retest Passed / Closed
- **Severity:**
- **Priority:**
- **Environment:**
- **Preconditions:**
- **Steps to reproduce:**
  1.
  2.
  3.
- **Expected result:**
- **Actual result:**
- **Evidence file:**
- **Assigned to:**
- **Fix / resolution:**
- **Retest result:**

## Notes
- Keep confirmed defects separate from suspected issues and enhancement requests.
- Set severity and priority using the instructor's definitions if provided.
- Do not mark a defect Fixed or Closed until the fix is implemented and retested.
