# Round 2 Critique — Counterpart System

## Review status and scope

**Review date:** December 28, 2026
**System:** [CSPC Campus Events](https://campus-event-management-system-e1vy.onrender.com/)
**Review type:** AI-assisted, read-only inspection of publicly accessible pages. This is not a human UAT session.

The public home/events page, one event detail page, campus map, login page, and registration page were viewed. The home page was inspected at approximately 936 × 794; login and campus map were also viewed at 390 × 844. No form was submitted, account was created, authenticated or privileged route accessed, event data changed, or security test performed.

The first request showed a Render startup/502 response; the public pages loaded after the service woke. Two resource requests returned 404 in the browser console, but their URLs were not identified, so they are not reported as findings.

Do not treat these observations as a counterpart security audit or as reports from a human tester. Confirm findings with the counterpart group before assigning them as defects.

## Findings

### R2-01 — Completed event appears under “Upcoming Events”

- **Classification:** Observed labeling/filtering inconsistency
- **Severity / priority:** Medium / P2 (provisional)
- **Pages:** `/` and `/events/30001`
- **Observed:** The home page was headed “Upcoming Events” and listed “Madami daming title” with status “completed.” Its detail page showed it ran December 28, 2026 from 9:29 PM to 9:37 PM; the review took place later that evening.
- **Expected:** An “Upcoming Events” list should omit completed events, or the heading should make clear that past and current events are included.
- **Recommendation:** Exclude completed/cancelled events from the upcoming list, or rename the section and make its all-status behavior explicit.
- **Evidence:** Public browser snapshots/screenshots from this review session; not yet saved as repository evidence.

### R2-02 — Test-looking event content is visible publicly

- **Classification:** Data-quality concern; confirm whether these are intentional demo records
- **Severity / priority:** Low / P2 (provisional)
- **Page:** `/`
- **Observed:** The public event cards included “Madami daming title,” “Madami daming description,” “A valid title,” and organizer text “Organizer Test.”
- **Expected:** Public event listings should contain verified event information, or clearly identify sample/demo entries.
- **Recommendation:** Confirm whether these records are intended for public display. If not, remove or replace test records in the deployed data; do not alter records without the system owner's approval.
- **Evidence:** Public browser snapshot/screenshot from this review session; not yet saved as repository evidence.

### R2-03 — Campus-map labels overlap and are clipped at desktop width

- **Classification:** Observed usability issue
- **Severity / priority:** Medium / P2 (provisional)
- **Page:** `/campus-map`
- **Observed:** At the desktop review size, several building labels clustered over one another around the center of the map, while labels near the left and right edges were partially clipped.
- **Expected:** Building names should remain distinguishable and reachable at the default map view.
- **Recommendation:** Consider marker clustering, showing labels only for selected/hovered markers, adjusting the initial zoom/bounds, and providing a searchable building list as an alternative.
- **Evidence:** Campus-map screenshot captured during this review; not yet saved as repository evidence.

## Positive observations

- Public navigation consistently exposes Events, Campus Map, Login, and Register.
- The event list has search and status-filter controls, and event details display date/time, venue, organizer, capacity, and status.
- Login and registration forms expose labeled fields and role choices in the public page snapshot. Their submissions were not tested.

## Untested scope and limitations

- Login, signup, event creation, event approval/rejection, and registration flows were not submitted or verified.
- No authenticated or admin-only behavior was tested.
- No security, authorization, CSRF, input-handling, or load tests were performed.
- The 404 resources were not identified, and the initial Render wake-up response was not treated as an application defect.
- Browser screenshots are not yet stored under `docs/evidence/`; save genuine, redacted captures before using them as formal submission evidence.

## Follow-up

Share these public-page observations with the counterpart group for confirmation. Only test authenticated, state-changing, or security-sensitive behavior after receiving explicit scope and authorization. Keep severity provisional until the course rubric and counterpart requirements are checked.
