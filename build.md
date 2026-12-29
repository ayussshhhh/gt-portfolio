# Build brief: Georgy Thomas portfolio

Reuse this brief to rebuild or extend the site. Keep it in sync with the code.

## Goal
A single-page portfolio for Georgy Thomas, content strategist and creative director, showing expertise, growth work, projects and a broad mindset on design and content.

## Sources (only these)
- `profile.md`: all content. Every claim, metric and date comes from here. Anything under OFF SITE stays off the page.
- Reference site (helloabdullah.com): layout, design tokens, motion. Pulled from its HTML and stylesheets with curl, not guessed.
- `reference-docs/`: private source documents. Never published.

## Design system
- Light theme by default. Dark theme via `html[data-theme="dark"]`, saved in localStorage key `theme`.
- Light: bg `#FFFFFF`, card `#FFFFFF` border `#E6E6E6`, text `#0D0F17`, muted `#666666`, chip `#F7F7F7`.
- Dark: bg `#0D0F17`, card `#15171E`, border `#232733`, text `#F9FAFB`, muted `#A3A3A3`, chip `#1A1D26`.
- Fonts: Bricolage Grotesque (headings), Instrument Sans (body).
- Radius 24/32px cards, 999px pills. Container max 1400px.
- Accents for illustrations only: orange `#F97316`, indigo `#6366F1`, pink `#EC4899`, green `#10B981`, gold `#E8B655`.

## Motion (matches the reference)
- Preloader curtain on load (skipped under reduced motion).
- Staggered hero entrance; waving hand emoji.
- Hero scene crossfade with SVG draw, ring-wave, phone ring and write-on animations.
- Marquee of expertise and tools.
- Service icons animate on reveal (draw, orbit, bars, drop, typing).
- Growth charts animate in on scroll; count-up numbers.
- Reveal on scroll via IntersectionObserver. Full `prefers-reduced-motion` support.

## Files
- `index.html`: sections and markup. Source of truth for class names.
- `styles.css`: tokens and layout.
- `script.js`: preloader, reveal, count-up, theme toggle, experience tabs, logo fallback.
- `assets/favicon.svg`: GT monogram.
- `assets/work/`: drop real visuals here to replace the placeholders.
- `logos/`: company logos. Missing logos show initials.
- `profile.md`, `reference-docs/`: content sources (private).

## Sections
Hero + marquee, Services, Growth, Career Experience (filter tabs), Recent Projects, Selected work (placeholders), Tools & skills, How I think, About, Contact.

## Process
1. Scrape the reference with curl (HTML and CSS), not summaries. Extract tokens, fonts, keyframes.
2. Update `profile.md` from the source documents. Keep OFF SITE items out of the public files.
3. Write markup first (`index.html`), then styles and scripts.
4. Verify: `node --check script.js`; off-site term check; headless Chrome screenshots at 1440px, and at 390px inside a 390px iframe (headless Chrome has a 500px minimum window width).
5. Review with a second agent before calling it done.
6. Serve locally: `python3 -m http.server <port> --bind 127.0.0.1`. Port 8081 is taken by another project; this site uses 8091.

## Open items
- Contact details, company URLs, exact title at NFO / Jobsity, logos, education and certifications, other languages, real visuals for placeholders.

## Log
- v0.1 first build from profile.md, with the build.md design system (replaced).
- v0.2 rebuilt to the reference look.
- v0.3 light theme, motion, placeholders, expertise and growth sections.
