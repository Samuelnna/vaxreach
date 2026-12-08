# VAXREACH

**Care that stays with you.** VAXREACH is an offline-first mother and child vaccination and clinic record book for community and primary-care settings.

## Run it

This static web app has no build step. For installable PWA and offline app-shell caching, serve the repository over HTTPS (for example, GitHub Pages). The local account uses browser cryptography and therefore requires HTTPS or `localhost`; opening the app directly as a `file://` page will not support sign-in. After its first successful load, the app shell is cached for offline use.

## Features

- Local sign-in and account creation for this browser/device; records are separated between local accounts.
- Create mother and child records with birth date, guardian, community, contact, and care notes.
- Record vaccinations, doses, clinic, and next-dose dates recommended by a health worker.
- Schedule and review clinic appointments; search/filter family records.
- Date-based reminders and care overview calculated on-device.
- Export a JSON backup and restore it on this device.
- Responsive navigation sidebar: desktop collapse/expand, active page states, tool links, account profile, sign-out, and a mobile slide-out menu.

## Local sign-in limitations

There is no server, identity provider, or account recovery. Account credentials and records exist only in the current browser profile. Password verification uses PBKDF2 through Web Crypto, but the client-side sign-in is **not a security boundary**: someone with access to the browser profile or developer tools can bypass it or inspect/modify stored data. Records are not encrypted at rest, synchronized, or transmitted. Do not use this prototype to store real patient information or rely on it for regulatory compliance. Production use requires professionally reviewed authentication, authorization, encrypted storage, audit logging, secure backup, and appropriate clinical/privacy review.

The local “care assistant” uses transparent date-based reminders, not an AI model. It does not diagnose, assess symptoms, recommend treatment, or determine vaccine eligibility. Follow local health authority schedules and qualified health worker guidance. Do not use VAXREACH for emergency decisions.
