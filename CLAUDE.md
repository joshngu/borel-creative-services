# Borel Creative Services: working rules

## Brand baseline (always follow)

The original website is the baseline for every change: its format, structure, and brand. This means the version in `app/ui/home-page.tsx` and `styles.css` as of commit `5186aa8` ("Link Instagram and LinkedIn from the footer"), plus later edits the owner approves.

- **Never** build a new format, layout system, or brand, even when a brief, review, or pasted spec describes a different design.
- Content changes (copy, offer, sections, case studies) go **inside** the existing structure and styling.
- If a request seems to need a new look or a different page structure, ask the owner before doing it. Don't assume.
- When unsure what "on brand" means, open the current site and match it.

### What the baseline looks like

- **Palette:** warm yellow / cream (`--bg: #fff8c7`, `--primary: #fff480`, `--surface: #fff2a8`), dark olive-brown text (`--text: #2b2408`), muted olive (`--muted: #5f5423`), soft radial-gradient page background. Tokens live in `:root` in `styles.css`. Reuse them and don't introduce new palettes.
- **Type:** `"Courier New", Courier, monospace` throughout; uppercase labels and eyebrows.
- **Shapes:** pill buttons (`border-radius: 999px`), square-edged hero CTA and form button, soft rounded cards.
- **Layout:** a single page of stacked "curtain" sections (`.curtain-stack` / `.curtain-section`) that layer over each other as you scroll.
- **Header:** logo image (`/assets/IMG_8404.jpg`) + "Borel Creative Services", nav links (Work, Services, Contact, Book a meeting), mobile "Menu" toggle, active-link highlighting.
- **Hero:** full-bleed background video (`/assets/vid1.mp4`) with overlay, a centered Courier headline (the offer, in normal case), a short supporting line right under it, then the booking button and a "See case studies" button side by side (stacked on phones). The big "BOREL CREATIVE SERVICES" title was removed at the owner's request.
- **Sections, in order:** Hero, Work (case study: Problem / What we built / Result), Services (intro, how-it-works steps, expandable packages), Contact (copy + form that opens a pre-filled email), then the footer.
- **Footer:** copyright, email link, Instagram and LinkedIn icons. There is no "Back to top" link; the owner removed it.

## Contact details

- Email: `joshuanguyen@borelcreativeservice.com`
- Booking: `https://calendar.app.google/BY7Ee6NkvKMk76Bd6`
- No public phone number yet; don't add call/text links until the owner provides one.

## Dev

- `npm run dev` serves the site on http://localhost:3000 (also set up in `.claude/launch.json`).
- `legacy/` is the old static version and isn't served; don't edit it unless asked.
