# Isekai Market — Landing Page PRD v1.0

## 0. Document Control
| Item | Detail |
|---|---|
| Project | Isekai Market one-page landing page |
| Team | TBC (group name) |
| Date | 2 December 2026 |
| Version | 1.0 (workshop prototype) |
| Website language | English |
| Built by | AI coding agent (Google Antigravity; backup: Google AI Studio), reviewed by the team |
| Status | Draft for build |

## 1. Summary and Goal
- **What it is:** A one-page landing page for Isekai Market, which sells affordable anime merchandise (heavyweight cotton shirts) and lets customers request their own custom design.
- **Single conversion goal:** The visitor taps the Instagram button to DM Isekai Market (or scans the QR code on a laptop) to order or request a custom design.
- **Success looks like:** the page opens live on a public free-hosting link, works on phone and laptop, and the main button works.

## 2. Customer and Positioning
- **Target customer:** Otaku / anime enthusiasts who want merch with designs they love.
- **Their problem:** Anime designs on merch are hard to find in the style they want, at a price that feels fair.
- **Positioning sentence:** For anime enthusiasts who want merch with designs they actually love, Isekai Market is an anime merchandise shop that offers high-quality, affordable shirts and custom design requests, unlike generic merch that only offers fixed designs.

## 3. Scope (MoSCoW)
| Priority | Items |
|---|---|
| Must-Have | Hero, Problem and Solution, Benefits and Price, Trust (how it works + team promise), Final call-to-action (Instagram button + QR code), Footer |
| Should-Have | FAQ, About us |
| Could-Have | Photo gallery (only after AI-made images are ready) |
| Won't-Have (this version) | Login, payment or checkout, shopping cart, database, back-end, user accounts, admin panel, chatbot with API key, multi-page site, language switch. Orders and custom design requests happen through Instagram DM only. |

## 4. Page Structure and Draft Copy
Build the sections in this order (9 sections in total). All text below is DRAFT COPY for the team to review.

### 4.1 Hero
- Headline: "Anime merch with your design. Without the high price."
- Sub-headline: "Heavyweight cotton shirts from RM20. Want something unique? Request your own custom design."
- Main button: label "DM us on Instagram" → opens the Instagram profile (`https://instagram.com/TBC_HANDLE`) in a new tab
- Image: placeholder labelled "Hero image: AI-made original design (to be added)" in `assets/`

### 4.2 Problem and Solution
- Problem: Finding anime merch with a design you really love, at a fair price, is hard.
- Solution: Isekai Market offers original designs on quality cotton shirts, and you can request your own custom design.

### 4.3 Benefits and Price
1. **High quality, affordable:** Printed on breathable, heavyweight cotton shirts that hold their shape after washing.
2. **Made for fans:** Choose from our designs, or tell us what you want and we will work on it with you. (DRAFT: team to confirm wording)
3. **Your own custom design:** Send us your idea and request a design made just for you.

Price display (starting prices, shown as ranges):
| Option | Price |
|---|---|
| Original designs | RM20 – RM35 |
| Custom designs | RM30 – RM50 |

Note under the table: "Final price confirmed when you DM us." (suggestion, see Assumptions)

### 4.4 Proof / Trust
No real photos, reviews or numbers exist yet. **NO fake testimonials, ratings, sales numbers or awards.**
Use honest trust builders:
- **How it works (3 steps):** 1) Pick a design or describe your custom idea. 2) DM us on Instagram. 3) We confirm the details and price with you.
- **Our promise:** Quality cotton shirts and clear communication. (No guarantee is stated, because none has been confirmed.)

### 4.5 FAQ
1. **How do I order?** Send us a DM on Instagram.
2. **Can I request my own design?** Yes. DM us your idea. Custom designs start from RM30.
3. **How much are your shirts?** Original designs RM20–RM35, custom designs RM30–RM50.
4. **How long does delivery take?** TBC (team to confirm before launch).

The FAQ expands and collapses (plain JavaScript or the `details` element).

### 4.6 About Us
- TBC: 2 to 3 sentences about who the team is and why you love anime merch. Suggestion for wording: "We are anime fans who wanted merch that looks great and doesn't cost too much." The team must edit this to be true.

### 4.7 Photo Gallery (Could-Have)
- Only if AI-made images are ready. A grid of 3 to 6 images, each with `alt` text. Skip this section if no images are ready.

### 4.8 Final Call-to-Action
- Line: "Ready to wear your anime? Let's talk."
- Button: "DM us on Instagram" (same action as the hero button)
- QR code: image `assets/qr-instagram.png` with caption "On a laptop? Scan with your phone." (the QR code points to the same Instagram profile)

### 4.9 Footer
- Isekai Market, Instagram: `@TBC_HANDLE`, `© 2026 Isekai Market`
- No personal data is collected on the page, so no data notice is needed.

## 5. Design Specification
- **Style:** Bold and colourful, anime-inspired energy. Big headings, strong buttons, lots of colour blocks.
- **Colours (suggestion, team may change):** primary `#6C2BD9` (purple), accent `#FF3D81` (pink), background `#FFF8F0` (warm white), text `#1A1033` (dark navy). Check that text is easy to read on every background.
- **Fonts:** headings "Poppins" (Google Fonts, bold), body "Inter" (Google Fonts), both with a system-font fallback. Max 2 fonts.
- **Layout:** mobile-first, one column on phone, centred content on laptop, generous spacing, buttons at least 44 px tall
- **Images:** AI-made original designs, added later. Until then use clearly labelled placeholders. Each image has `alt` text and is compressed (target under 300 KB). Images must be original: no existing anime characters, logos or artwork from other brands.
- **Logo:** AI-made logo, added later. Until then use a text logo "Isekai Market".

## 6. Tech Stack and Constraints (fixed)
- Static site: `index.html`, `style.css`, `script.js`, folder `assets/`
- Plain HTML5, CSS3 and JavaScript only. **No framework, no build step, no npm install required.**
- No back-end, no database, no API keys, no secrets anywhere in the code
- Contact only through an external link (Instagram) and a QR code image
- Folder structure:
  - `index.html`
  - `style.css`
  - `script.js`
  - `assets/` (images, logo, QR code)
  - `README.md`
  - `.gitignore`
- Repository: GitHub, **public**
- Hosting: Vercel, free tier

## 7. Functional Requirements
| ID | Requirement | Acceptance test |
|---|---|---|
| FR-1 | Page shows all Must-Have sections in the order in Section 4 | Scroll top to bottom, nothing missing |
| FR-2 | Main button performs the conversion action | Tap button on phone: the Instagram profile opens |
| FR-3 | Navigation links (if any) scroll to the right section | Click each link |
| FR-4 | Page is responsive from 360 px to 1440 px wide | Browser device toolbar at phone, tablet and laptop sizes: no sideways scrolling, no overlapping text |
| FR-5 | All images load and have `alt` text | Check each image |
| FR-6 | External links open safely (`target="_blank"` with `rel="noopener noreferrer"`) | Inspect links |
| FR-7 | FAQ items expand and collapse | Click each question |
| FR-8 | QR code is visible and scans to the Instagram profile | Scan with a phone camera |

## 8. Non-Functional Requirements
- Opens with **no errors** in the browser console
- Total page size reasonable on mobile data (target under 2 MB including images)
- Basic SEO: `<title>`, meta description, one `<h1>`, logical heading order
- Basic accessibility: readable contrast, `alt` text, buttons reachable by keyboard
- Works in current Chrome on phone and laptop

## 9. Security and Content Safety (light-touch, sized for a static page)
**Project:**
- No passwords, tokens, API keys or `.env` files in the repository. `.gitignore` is present.
- The repository is public: only public information goes in. No IC numbers, personal addresses or private phone numbers.
- The Instagram account shown is owned by the team and approved for public display.
- No fake testimonials, fake ratings, fake awards, or "guaranteed" claims that are not true.
- Designs, images, fonts and logos are original or have a licence the team has checked. No copyrighted anime characters or other brands' artwork.

**Working with the AI agent:**
- Never paste passwords, tokens or API keys into any AI chat or file.
- Keep the agent set to **ask before running terminal commands** (do not allow auto-run), if the tool has this setting.
- **Review every change** before accepting it. No "accept all".
- Do not let the agent install packages or add libraries that this PRD does not need.
- If the agent wants to open an unknown website or run an unexpected command, stop and ask the trainer.

## 10. Build Plan (phases for the agent)
1. **Scaffold:** create the file structure and a working empty page. Stop and show the preview.
2. **Hero + main button:** build and test the Instagram button first. Stop and show the preview.
3. **Remaining sections** in the order of Section 4.
4. **Responsive and polish:** phone first, then laptop, spacing, colours, images.
5. **Checks:** run through Section 12 and fix problems.
6. **Publish:** push to the GitHub repo and deploy on Vercel (Section 11).

## 11. Repository and Free Hosting
1. Create a **public** GitHub repository named `isekai-market`.
2. Put the project files in the main branch.
3. Hosting: connect the GitHub repo to Vercel and deploy with no build command (framework preset "Other", no output directory change).
4. Open the live link on a phone and confirm it matches the local preview.
5. Free-plan limits change. Vercel's free (Hobby) plan is meant for non-commercial use, so the team checks Vercel's current terms before using the page for real sales.
- **Live link:** TBC (filled in after publishing)
- **Repo link:** TBC

## 12. Test Checklist (manual, before presenting)
- [ ] Opens on phone and on laptop from the live link
- [ ] Main button works (tap it)
- [ ] QR code scans to the correct Instagram profile
- [ ] Every section present, no spelling mistakes, no placeholder text such as "Lorem ipsum", "TBC" or "TBC_HANDLE" left visible
- [ ] No sideways scrolling on phone width
- [ ] Images load, text is readable
- [ ] Contact details are correct and public-safe
- [ ] No secrets or private data in the repository

## 13. Definition of Done
Done means: the page is live on a free-hosting link, all Must-Have sections work, the main button works, the Section 12 checklist is fully ticked, and the team can explain the target customer, the marketing angle and how they improved the page with AI.

## 14. Risks and Mitigations
| Risk | Likelihood | Mitigation |
|---|---|---|
| Prompt too vague, agent adds unwanted features | High | Follow this PRD only; Won't-Have list is binding |
| Agent free usage limit runs out | Medium | Switch to Google AI Studio with the backup prompt in Appendix B |
| Page looks broken on phone | Medium | Build mobile-first, test at phone width after every phase |
| AI-made images are late or look like existing anime characters | Medium | Use labelled placeholders; ask for original designs only; review every image before use |
| Secret or private data pushed to public repo | Low | Section 9 rules; review before every commit |

## 15. Future Features (not in this version)
Online payment or checkout, shopping cart, custom design request form with file upload, login and order tracking, multi-page shop. Each would need a back-end and moves to a later full-stack project.

## 16. Open Items and Assumptions
- Open (TBC): Instagram handle and profile link; QR code image (create after the handle is ready, with a free QR generator); team or group name; About us story; delivery time (FAQ 4); other merch types beyond shirts; AI-made hero image, gallery images and logo.
- Assumptions made by default: prices are shown as starting ranges and "Final price confirmed when you DM us" is added as a suggestion; the "Made for fans" benefit wording is a draft; the colour palette and fonts are suggestions because no brand colour was given; the page launches in English only.

## Appendix A — Kickoff Prompt for the AI Coding Agent (paste into Antigravity)
"You are building a one-page business landing page. Read the file PRD.md fully before doing anything. Follow it exactly: static HTML, CSS and JavaScript only, no frameworks, no back-end, no installs, no new features beyond the PRD. Do Phase 1 (Scaffold) only, then stop and show me the preview. Ask me before running any terminal command. If anything in the PRD is unclear, ask me instead of guessing."

Then, one phase at a time: "Now do Phase 2." / "Now do Phase 3." and so on.

## Appendix B — Backup Prompt for Google AI Studio
"Read the PRD below. Build this as plain HTML, CSS and JavaScript in exactly three files (`index.html`, `style.css`, `script.js`). Do not use React, Vue, Node or any build tool. Follow the scope in the PRD and add nothing extra. Show each file in a separate code block with its file name. [Paste the full PRD here]"
Then copy each file into the project folder and continue the build plan.
