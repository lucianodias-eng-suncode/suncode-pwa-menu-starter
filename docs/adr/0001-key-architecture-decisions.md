# ADR 0001: key architecture decisions

Status: accepted (December 2026)

## Context

Small venues need a menu that opens fast from a QR code and still works with a weak connection, without accounts or monthly fees.

## Decisions

- **Static files only.** Any free static host works.
- **One data file.** Changing the menu does not require code.
- **Stale-while-revalidate.** The menu opens at once and refreshes in the background.

## Consequences

- All venues, dishes, prices and phone numbers are fictitious.
- Delivery and ride buttons open public home pages; third-party names belong to their owners and there is no affiliation.
- No ordering, payment or admin panel.
- Not tested on physical phones in this version.
