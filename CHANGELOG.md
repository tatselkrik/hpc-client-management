# Release history

This file records versioned source changes. Selected stable milestones also
have tagged GitHub releases; intermediate source commits remain in Git history.

## 0.3.9 - 2026-12-12

- Moved follow-ups and recent activity higher on the Dashboard. Added direct
  visual cues for each activity and a clearer status while checks load.
- Refreshed shared headings, typography, sidebar icons and theme colors.
  Navigation adapts to narrow windows and scrolls on short screens.
- Kept email and password labels visible throughout sign-in.
- Replaced the application tour with 13 screenshots using fictional data.
  This desktop update uses the existing 0.3.8 backend and updater channel.

## 0.3.8 - 2026-10-19

- Added immediate local session locking, identity-scoped workspace cleanup and
  memory-only sign-in sessions. Restarting the app requires signing in again.
- Bound client drafts to the loaded record and added atomic, conflict-checked
  client/child saves, clinic-hours changes and audited care-team administration.
- Added consistent passphrase-encrypted backups and bounded restore requests.
- Validated uploaded content before access, retained existing linked files for
  review, and preserved exact object-version checks through service-only metadata.
- Added audited aggregate CSV exports with small-group suppression, minimized
  analytics projections, refreshed updater authorization and narrower file writes.
- Patched the image parser dependency and retained all 0.3.7 export improvements.
- Includes two database migrations and five changed Edge Functions; deployment
  operators must apply the matching backend changes before updating desktops.

## 0.3.7 - 2026-10-16

- Redesigned editable Analytics presentations with larger type, clear reporting
  scope, complete category coverage and appointment outcomes.
- Corrected CSV formula handling, Philippine-time month labels and 4Ps flags.
- Preserved record management, calendar, sign-in and clinical-care workflows.

## 0.3.6 - 2026-10-12

### Authentication and account security

- Added coordinated email-and-password sign-in for every role on the updated
  backend, without MFA enrollment or factor-management controls.
- Retained existing authenticator verification when connected to an older
  MFA-required backend. Missing transition capability does not bypass MFA;
  other policy failures stop sign-in.
- Added backend support for retiring MFA requirements. Deployment operators
  disable configured MFA methods and clear existing registrations separately;
  enabling MFA again would require fresh enrollment.
- Preserved current-password confirmation for profile email and password
  changes, and required a password sign-in within five minutes for protected
  care-team administration and Admin backup restore.
- Retained active-account checks, role and clinician boundaries, private file
  access, idle locking, and audit history. Password-only sign-in provides less
  protection against stolen passwords than MFA.

### Calendar correctness and loading

- Rechecked clinician availability when reinstating cancelled or no-show
  appointments, even when the appointment time is unchanged.
- Added deterministic pagination for appointments, status history, services,
  and clinician availability, including support for lower server page limits.
- Excluded removed bookings and future appointments from the recent 30-day
  appointment analytics summary.
- Preserved existing client records and clinical-care workflows.

### Distribution and documentation

- Kept public application assets generic while allowing private deployments to
  supply their own interface and native installer icons.
- Updated the in-app release notes, organized the README and stable release log,
  and added a versioned 0.3.6 user guide and authentication rollout guidance.
- Preserved the approved screenshot gallery and earlier stable release history.

## 0.3.5 - 2026-08-24

### Appointment Calendar

- Added Staff and Admin appointment booking for existing clients and
  provisional first-timers, including rescheduling, confirmation, arrival,
  cancellation, no-show handling, intake handoff, and recoverable removal.
- Added clinician and team availability, configurable clinic hours, services,
  appointment lengths, weekly and daily views, and Philippine-time display.
- Added database-enforced provider availability, conflict prevention, service
  durations, valid status transitions, and immutable server-timed history.
- Added appointment activity to Analytics and retained telecounseling only as a
  recorded session mode for future integration.

### Workflow and usability

- Added explicit appointment-status actions for Scheduled, Confirmed, Arrived,
  Intake, In Session, and Completed milestones.
- Added readable availability details, searchable client selection, consistent
  modal feedback, and clear cancellation and recoverable-removal confirmation.
- Recognized every active HPC Representative as a clinician regardless of the
  account's display role.

### Security and database hardening

- Moved privileged row-level-security helpers out of the exposed Data API
  schema and removed unnecessary execution grants.
- Fixed privileged function search paths, consolidated overlapping policies,
  and cached stable authentication checks without weakening role boundaries.
- Protected audit identity and time fields with server-side stamping and added
  indexes for calendar foreign keys.
- Preserved existing client records, clinical documentation, analytics,
  backups, multi-factor authentication, and signed-update behavior.

## 0.2.2 - 2026-08-20

### Clinic deployment and access control

- Finalized the updater-enabled clinic baseline and simplified account roles to
  Admin, Psychologist / Counselor, and Staff.
- Required email invitations, user-selected passwords, multi-factor
  authentication, fresh verification for sensitive administration, and
  reversible account deactivation.
- Restricted clinicians to assigned clients and limited Staff clinical access
  while preserving appropriate clinic-wide administrative workflows.

### Operations, reporting, and updates

- Added editable clinic information, structured backup review and merge restore,
  improved Analytics summaries, and redesigned PowerPoint exports.
- Added authenticated, privately distributed, cryptographically signed desktop
  updates with user-confirmed installation and restart.
- Added role-matrix, security-contract, workflow, and version-consistency tests.
- Deferred Upload from Phone pending separate hosting and privacy review.

## 0.1.0 - 2026-08-07

Initial working desktop application for limited clinic testing.

### Client and clinical workflows

- Added client intake, profiles, status, categories, representative assignment,
  4Ps case conceptualization, C-SSRS screening, progress notes, documents, and
  assessments.

### Operations and platform

- Added dashboard priorities, analytics, CSV and PowerPoint exports, care-team
  administration, profile settings, themes, activity review, and backup export.
- Added the Tauri desktop shell, React and TypeScript interface, Supabase Auth,
  Postgres migrations, Storage, Row Level Security, and Edge Functions.
