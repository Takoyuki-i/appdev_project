# User Guide — CSPC Event Management System

**Live URL:** https://dazzling-upliftment-production-e5ea9a7c.up.railway.app/

## Task 1: Register an Account
Create your personal account so you can submit and track campus events.
1. Open the live URL and select **Register** (or go to `/register`).
2. Enter your full name, email address, and password in the form fields.
3. Select the **Register** button to submit.
4. **Expected result:** Your account is created with no error message and you are ready to log in.

![Register fresh account](smoke-1-register.png)

## Task 2: Log In for the First Time
Access your dashboard using your registered credentials.
1. Go to `/login`.
2. Enter your email address and password.
3. Select **Login**.
4. **Expected result:** The system opens your main dashboard at `/dashboard`.

![Log in dashboard](smoke-2-login.png)

## Task 3: Submit a New Event Request
File a campus event request for administrative review.
1. From your dashboard, select the link or button to create a new event (or go to `/events/new`).
2. Complete the event details (title, date, venue, and department).
3. Select **Submit**.
4. **Expected result:** A confirmation message appears and your event is listed with its current status.

![Submit event confirmation](smoke-3-submit-event.png)

## Task 4: Review and Act on an Event (Admin Role)
Approve, reject, or update submitted event requests.
1. Log in with your Administrator account and open `/admin`.
2. Locate the submitted event request in the list.
3. Choose the appropriate status action (for example, approve or update) and save your change.
4. **Expected result:** The updated status appears immediately and is visible to the organizer when they refresh their dashboard.

![Admin action reflected](smoke-4-admin-action.png)

## Task 5: Log Out Safely
End your session, especially on shared computers.
1. Select **Log Out** from the navigation menu.
2. **Expected result:** Your session ends. Reopening `/dashboard` redirects you to `/login`.

![Logout redirect to login](smoke-5-logout-redirect.png)

## Troubleshooting

| Symptom | Possible Cause | What to Do |
| --- | --- | --- |
| Redirected to `/login` when opening a page | You are not logged in or your session expired | Log in again at `/login` |
| Login fails with an error message | Incorrect email or password | Check spelling and Caps Lock, then try again |
| Event form will not submit | A required field is blank or has an invalid date | Fill in every required field and submit again |
| Cannot open `/admin` | Your account does not have the Admin role | Log in with an Administrator account or ask the project maintainer |