# CCIT 106 — Defect Triage

## Purpose
This document records defect triage and prioritization. The example exercise below is illustrative training data only; its sample defects are not claims that these defects exist in the Campus Event Management System.

## Triage principles

- **Severity** describes the impact of the defect on users, data, security, or core functions.
- **Priority** describes how soon the team should address it.
- Fix confirmed Critical / P1 defects first, as required by the course instructions.
- The final severity and priority definitions should follow the instructor's rubric if one was supplied.
- Only defects reproduced or supported by evidence should be treated as confirmed.

## Example exercise: 15 sample defects and a 16-hour budget

**Important:** The 15 entries below are hypothetical examples for the triage exercise. They are not observed results from this project.

| Sample ID | Hypothetical defect | Example severity | Example priority | Estimated effort |
|---|---|---|---|---:|
| EX-01 | Non-admin can perform an admin-only approval | Critical | P1 | 3 hours |
| EX-02 | Approved event data can be lost on save | Critical | P1 | 3 hours |
| EX-03 | Conflict check allows two confirmed events at the same venue/time | High | P1 | 2 hours |
| EX-04 | Login fails for all valid users | High | P1 | 2 hours |
| EX-05 | Public event list is unavailable | High | P1 | 2 hours |
| EX-06 | Event title has a minor alignment issue | Low | P3 | 1 hour |
| EX-07 | Search is case-sensitive unexpectedly | Low | P3 | 1 hour |
| EX-08 | Admin table sorting is inconvenient | Low | P3 | 1 hour |
| EX-09 | Error message is unclear | Low | P3 | 1 hour |
| EX-10 | Footer link points to the wrong section | Low | P3 | 1 hour |
| EX-11 | Calendar spacing differs on one screen size | Low | P3 | 1 hour |
| EX-12 | One nonessential icon is missing | Low | P3 | 1 hour |
| EX-13 | A form label has inconsistent capitalization | Low | P3 | 1 hour |
| EX-14 | Dashboard greeting uses generic wording | Low | P3 | 1 hour |
| EX-15 | A minor border color differs from the design | Low | P3 | 1 hour |

### Example 16-hour allocation

This is one illustrative allocation of a 16-hour budget. It prioritizes the first five hypothetical defects and uses the full budget.

| Work item | Allocated effort |
|---|---:|
| EX-01 — admin authorization issue | 3 hours |
| EX-02 — approved event data loss | 3 hours |
| EX-03 — venue/time conflict prevention | 2 hours |
| EX-04 — valid login failure | 2 hours |
| EX-05 — public event list unavailable | 2 hours |
| Regression testing and verification of the five fixes | 4 hours |
| **Total** | **16 hours** |

The example allocation is not an estimate of the work remaining on this actual project. Replace it if the instructor's handout provides a required set of sample defects, scoring method, or budget format.

## Actual project issues to triage

| ID | Current issue | Confidence | Suggested provisional priority | Reason / next step |
|---|---|---|---|---|
| DEF-001 | Public event statuses missing | Observed | P2 | Public event status visibility is in the requirements; fix and retest. |
| DEF-002 | Submitter cannot view proposal details/status | Potential gap | Pending scope confirmation | Confirm whether a user-facing status view is required. |
| DEF-003 | Apparently non-conflicting proposal rejected | Suspected | P1–P2 after reproduction | Conflict prevention is a core requirement; verify setup and reproduce before final priority. |
| DEF-004 | Rejected proposal status not rechecked | Unconfirmed | Not assigned | Recheck actual status before creating a confirmed defect. |
| DEF-005 | No rejection notification | Enhancement / scope review | P3 only if accepted into scope | Notifications are not explicit in the supplied requirements. |

## Retest and closure checklist

- [ ] Reproduce each suspected issue with clear preconditions.
- [ ] Save genuine evidence under `docs/evidence/`.
- [ ] Confirm the expected behavior against the requirements.
- [ ] Assign final severity and priority using the course rubric.
- [ ] Fix confirmed Critical / P1 defects.
- [ ] Retest each fix and record the actual result.
- [ ] Run regression checks on related event submission, approval, and public-calendar behavior.
- [ ] Keep TC-14 marked Not Tested unless an actual load test is run.
