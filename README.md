# VAXREACH

**Care that stays with you.** VAXREACH is an offline-first mother and child vaccination and clinic record book, designed for use in community and primary-care settings.

## Run it

This is a static web app with no build step or external runtime dependencies. Open `index.html` in a browser to try it. For installable PWA and offline app-shell caching, serve the repository over HTTPS (for example, enable GitHub Pages); service workers do not run from `file://`.

## What it does

- Create local records for mothers and children, including birth date, guardian, community, contact, and care notes.
- Record vaccinations, doses, administering clinic, and next-dose dates recommended by a health worker.
- Schedule and review clinic appointments.
- Search and filter family records; see locally calculated date reminders and a basic care overview.
- Export a JSON backup and restore it on this device.
- Cache the application shell for offline use after the first successful online visit.

## Privacy and clinical safety

Records are stored in the browser's `localStorage` on the current device. They are **not encrypted, synchronized, or transmitted to a server**. Anyone with access to the browser profile may be able to access them. Use a protected device, avoid entering information you are not authorized to hold, and keep exported backups secure. Clearing browser data can permanently delete records; create backups regularly.

The care assistant is a transparent, local date-based reminder—not a diagnostic or predictive AI system. VAXREACH does not recommend vaccine schedules or provide medical advice. Schedules differ by country and patient; use local health authority guidance and a qualified health worker's recommendations. Do not use this app for emergency decisions.

## Current limitations

This starter release is a single-device prototype. It does not provide user accounts, role-based access, encryption at rest, multi-device synchronization, audit trails, automated reminders/notifications, or validated country-specific immunization schedules. These should be designed and clinically/security reviewed before use with real patient information in a production clinical setting.
