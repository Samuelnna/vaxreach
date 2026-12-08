# VAXREACH

**Care that stays with you.** VAXREACH is an offline-first mother and child vaccination and clinic record book for community and primary-care settings.

## Run it

This static web app has no build step. Serve the repository over HTTPS (for example, GitHub Pages) or on `localhost` for the local sign-in and service worker. Opening the app directly as a `file://` page will not support those features. After its first successful load, the app shell is cached for offline use.

## Features

- Local sign-in and account creation for this browser/device; records are separated between local accounts.
- Create mother and child records with birth date, guardian, community, contact, and care notes.
- Automatically assign each child a unique, random VAXREACH vaccination-record code (VXR-…). This is a local lookup code, **not** an official national identifier.
- View children’s vaccination cards, copy their code, and print or save a child card as PDF with the recorded doses.
- Record vaccinations, doses, clinic, and next-dose dates recommended by a health worker.
- Schedule and review clinic appointments; search/filter family records.
- Date-based reminders and care overview calculated on-device.
- Export a JSON backup and restore it on this device.
- Responsive navigation sidebar: desktop collapse/expand, active page states, tool links, account profile, sign-out, and a mobile slide-out menu.

## Local sign-in and privacy limitations

There is no server, identity provider, or account recovery. Account credentials and records exist only in the current browser profile. Password verification uses PBKDF2 through Web Crypto, but the client-side sign-in is **not a security boundary**: someone with access to the browser profile or developer tools can bypass it or inspect/modify stored data. Records are not encrypted at rest, synchronized, or transmitted. Do not use this prototype to store real patient information or rely on it for regulatory compliance. Production use requires professionally reviewed authentication, authorization, encrypted storage, audit logging, secure backup, and appropriate clinical/privacy review.

The local “care assistant” uses transparent date-based reminders, not an AI model. It does not diagnose, assess symptoms, recommend treatment, or determine vaccine eligibility. Follow local health authority schedules and qualified health worker guidance. Do not use VAXREACH for emergency decisions.
