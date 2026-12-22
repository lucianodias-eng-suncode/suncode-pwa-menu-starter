# Security

## Reporting a vulnerability

Report it privately to contact@digitalprojects.dev. Please include the steps to reproduce, the affected commit and the impact you see. Do not open a public issue first. Reports are answered in good faith. There is no bug bounty program.

## Supported versions

Only the latest commit on `main` is maintained.

## Scope

In scope: The files in `public/` and `scripts/`.

Out of scope (documented limits, not vulnerabilities):

- All venues, dishes, prices and phone numbers are fictitious.
- Delivery and ride buttons open public home pages; third-party names belong to their owners and there is no affiliation.
- No ordering, payment or admin panel.
- Not tested on physical phones in this version.

## Design

No third-party scripts, fonts or trackers; content is written with textContent under a restrictive Content-Security-Policy.
