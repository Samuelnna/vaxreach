# VAXREACH

**Care that stays with you.** VAXREACH is an offline-first mother and child vaccination and clinic record book for community and primary-care settings.

## Run it

Serve the repository over HTTPS (for example, GitHub Pages) or on `localhost` for the local sign-in and service worker. Opening the app as a `file://` page will not support those features. After deployment, open the site once and refresh after the service worker installs to load the cached offline app shell and child-card tools.

## Features

- Local sign-in and account creation for this browser/device; records are separated between local accounts.
- Create mother and child records with birth date, guardian, community, contact, and care notes.
- In **Children’s vaccination cards** on the Overview or Families page, select **Generate vaccination code** for a child. Codes use the `VXR-…` format, are saved locally, and can be copied.
- Print or save each child’s vaccination card as PDF, including their code, family details, and vaccination records.
- Record vaccinations, doses, clinic, and next-dose dates recommended by a health worker.
- Schedule and review clinic appointments; search/filter family records.
- Date-based reminders and care overview calculated on-device.
- Export a JSON backup and restore it on this device.
- Responsive navigation sidebar: desktop collapse/expand, active page states, account profile, sign-out, and a mobile slide-out menu.

## Clinic and privacy limitations

A generated VAXREACH code is a local record lookup code only. It is not a national health ID, official vaccination certificate, or proof of immunization. The printable card is a record aid; follow local health authority schedules and qualified health worker guidance. VAXREACH does not diagnose, recommend treatment, or determine vaccine eligibility.

There is no server, identity provider, or account recovery. Account credentials and records exist only in the current browser profile. Password verification uses PBKDF2 through Web Crypto, but the client-side sign-in is **not a security boundary**: someone with access to the browser profile or developer tools can bypass it or inspect/modify stored data. Records are not encrypted at rest, synchronized, or transmitted. Do not use this prototype to store real patient information or rely on it for regulatory compliance. Production clinic use requires professionally reviewed authentication, authorization, encrypted storage, audit logging, secure backup, and appropriate clinical/privacy review.
