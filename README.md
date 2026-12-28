# Ethio telecom Fixed Network Attendance (Android starter)

This is an Android Studio starter project for fixed-network staff attendance using Ethiopian clock notation.

## Ethiopian clock schedule
Ethiopian clock is 6 hours behind international clock:
- 02:00 Ethiopian = 08:00 Africa/Addis_Ababa (attendance session 1)
- 07:30 Ethiopian = 13:30 Africa/Addis_Ababa (attendance session 2)
- 11:00 Ethiopian = 17:00 Africa/Addis_Ababa (attendance session 3)
- Daily alarm requested: 07:30 Ethiopian time = 13:30 Africa/Addis_Ababa. No alarm is scheduled for 11:00 Ethiopian time.

The app schedules notifications using `Africa/Addis_Ababa`, so daylight-saving changes elsewhere do not affect the schedule.

## Included
- Android Kotlin app with a simple dashboard and attendance check-in.
- One daily local reminder on the device at 07:30 Ethiopian time (13:30 Africa/Addis_Ababa); no 11:00 alarm.
- Firebase Cloud Messaging token registration for broadcast notifications.
- Firebase Cloud Function example to broadcast a reminder to all registered devices.
- Firestore security rules starter.

## Important setup
This is a source-code starter, not a published/installable APK. To build:
1. Install Android Studio (current stable) and open this folder.
2. Create a Firebase project.
3. Add an Android app with package name `com.ethiotelecom.attendance`.
4. Download `google-services.json` into the `app/` folder.
5. Enable Firestore and Firebase Cloud Messaging.
6. Deploy `functions/` using Firebase CLI (`npm install`, then `firebase deploy --only functions`).
7. Build and install from Android Studio.

The app's local 07:30 Ethiopian-time alarm works on each enrolled phone after the app is opened and notification permission is granted. This starter is intended for a small team of up to 10 staff, but it does not yet enforce a secure organization-wide 10-person roster; that requires administrator provisioning and backend validation. For company-wide notifications, deploy the Cloud Function and use an authenticated admin tool to invoke it. The example callable function is intentionally protected by Firebase Authentication custom claim `admin: true`.

## Production requirements
- Ethio telecom authorization and approved identity management.
- Admin/supervisor account provisioning and role assignment.
- Organization-approved hosting, privacy policy, retention policy and security review.
- Test Android exact-alarm and battery-optimization behavior on target devices.
- Configure Firebase billing/quotas as appropriate.

## Permissions and sign-in notes
- The starter signs devices in anonymously to Firebase so attendance submissions can be accepted by the sample rules. Replace this with Ethio telecom-approved employee authentication before production.
- Android 13+ asks for notification permission. Android may require the user to allow exact alarms in system settings; if not granted, the app falls back to an inexact idle-compatible alarm.
- Local reminders are scheduled again after each reminder and after device reboot.
- The sample is a development foundation. The Cloud Function demonstrates organization-wide push delivery, but a production admin screen and secure employee provisioning still need to be implemented and tested.
