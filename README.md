# VAXREACH

**Care that stays with you.** VAXREACH is an offline-first mother and child vaccination and clinic record book for community and primary-care settings.

## Run it

Serve the repository over HTTPS (for example, GitHub Pages) or on `localhost` for the local sign-in and service worker. Open the app once online and refresh after service-worker installation to load the latest offline app shell and tools.

## Features

- Local sign-in and account creation for this browser/device; records are separated between local accounts.
- Optional **Vaccination code** input on the sign-in screen. Enter a child’s `VXR-…` code and sign in normally; VAXREACH searches only the signed-in local account and highlights the matching card in Families. The code is not an alternative to signing in.
- In **Children’s vaccination cards** on Overview or Families, select **Generate vaccination code** for a child. Codes are saved locally and can be copied.
- Print or save each child’s vaccination card as PDF with the code, family details, and recorded doses.
- Record vaccinations, doses, clinic, and next-dose dates recommended by a health worker.
- Schedule and review clinic appointments; search/filter family records.
- Date-based reminders and care overview calculated on-device; export and restore local JSON backups.
- Responsive navigation sidebar: desktop collapse/expand, active page states, account profile, sign-out, and a mobile slide-out menu.

## Clinic and privacy limitations

A generated VAXREACH code is a local record lookup code only. It is not a national health ID, official vaccination certificate, or proof of immunization. The printable card is a record aid; follow local health authority schedules and qualified health worker guidance. VAXREACH does not diagnose, recommend treatment, or determine vaccine eligibility.

There is no server, identity provider, or account recovery. Account credentials and records exist only in the current browser profile. Password verification uses PBKDF2 through Web Crypto, but the client-side sign-in is **not a security boundary**: someone with access to the browser profile or developer tools can bypass it or inspect/modify stored data. Records are not encrypted at rest, synchronized, or transmitted. Do not use this prototype to store real patient information or rely on it for regulatory compliance. Production clinic use requires professionally reviewed authentication, authorization, encrypted storage, audit logging, secure backup, and appropriate clinical/privacy review.
