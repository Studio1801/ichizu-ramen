# Studio1801 finalization, December 7, 2026

## Release boundary

Finalize the website under Studio1801/ichizu-ramen. Do not change ramenichizu/ramenichizu, domain registration, DNS, GBP, Search Console, or GA4 account settings in this release. An approved custom domain is still required for the public branded launch. Keep noindex until that domain and launch metadata are configured.

## Completed

- Preserve Mike's supplied story and menu introduction, existing media, menu items, prices, hours, and GA4 ID.
- Display the restaurant's English name and Central Ninth location alongside the existing Japanese mark and kitchen video.
- Add direct menu access, menu-category links, native section anchors, and a keyboard skip link.
- Render all homepage sections on initial load instead of waiting for a scroll to fetch essential content.
- Keep default text and menu wrappers visible immediately. Reserve directional reveals for explicitly selected images.
- Add a video pause/play control. Reduced-motion visitors receive the existing still image instead of autoplay.
- Add mobile-menu focus containment, Escape handling, focus return, background inertness, and desktop-resize cleanup.
- Add the public phone number to home and privacy, with one phone_click handler per link.
- Remove Mike's personal email from the privacy page. Use existing public telephone and postal details.
- Remove the stale numeric Google review rating and count. Keep the real Google reviews link.
- Keep preview noindex safeguards and the existing single Ichizu GA4 configuration.

## Still external or unresolved

- A verified Resy destination remains unavailable. Do not invent a booking button or describe Visit as reservation functionality.
- Current menu prices and hours are preserved from the project, not freshly certified by Mike or GBP.
- Individual photo permissions and dish labels have not been newly approved. No media was added or replaced.
- GA4 account receipt, key-event settings, and final-domain reporting require separate account verification.
- Select and approve a domain and renewal arrangement before purchasing or activating a new branded address.
- Follow ICHIZU-LAUNCH.md for domain-specific metadata, redirects, indexing, Google properties, and later clean client handoff.

## Validation

- Eight Node tests cover event parameters, duplicate custom-event prevention per handler, unsupported booking events, phone links, supplied copy, full-page loading, noindex safeguards, and the single GA4 configuration.
- Frontend TypeScript check and Vite production build pass.
- Browser checks at 320, 390, 768, 1024, and 1440 pixel iframe viewports show no horizontal document overflow.
- Mobile keyboard checks confirm focus wraps inside the menu, Escape closes it and returns focus, and scrolling unlocks.
- Browser checks confirm the menu anchor clears the fixed navigation, existing loaded images are intact, and privacy displays public contact details.
- Menu data is unchanged from the audited source. No assertion is made that GA4 Realtime or completed business conversions were verified in this release.
