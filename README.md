# Cover Care — Premium Homepage Iteration

This iteration follows the selected **Premium & Modern** direction with a split photography approach:
- Lifestyle pool-cover photography in the hero and editorial story panel.
- Supplied Cover Care postcard work imagery in a dedicated proof section.
- The four owner-prioritized services with the correct CTA intent.
- A prominent partnership section for property managers and pool builders.
- A simple inquiry form and persistent click-to-call contact details.

## Preview locally
Open `index.html` in a browser. The CSS and JavaScript are separate files; image assets are in `assets/`.

## Required before production launch
1. **California-only restriction:** Implement at the hosting/CDN edge, including HTML pages, API endpoints, and any future booking routes. Browser geolocation/JavaScript is not sufficient. Test VPN, unknown-IP, and false-positive handling.
2. **Form backend:** `/api/inquiries` is a placeholder endpoint. Implement server-side validation, spam/rate limiting, notification to `info@cover-care.com`, failure logging/alerting, and customer confirmation. Test the complete submission path.
3. **Lead handoff:** Confirm how FieldEdge receives leads today. Keep the destination configurable for a later Housecall Pro integration.
4. **Scheduling/pricing:** Not implemented in this static front-end. Add after service rules, dimensions, technician rules, and HCP integration are defined.
5. **Final content:** Confirm service area, reviews/permissions, business name, and final logo artwork.
6. **Photography:** The included photos are crops from supplied postcards. Replace with original high-resolution job photos when available. The expired postcard offer (12/31/2024) is intentionally omitted.

## Contact details used
(818) 934-1812 · info@cover-care.com · License #980313
