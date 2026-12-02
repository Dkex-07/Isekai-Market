# Isekai Market — Build Backlog

Organized according to the phases in [PRD.md](PRD.md) (Sections 4, 10, 12, and 16).
Completed tasks are marked with `✓`.

---

## Phase 1: Scaffold
- [x] ✓ Create project file structure (`index.html`, `style.css`, `script.js`, `assets/`, `README.md`, `.gitignore`)
- [x] ✓ Configure HTML5 document, `<title>`, meta description, and Google Fonts (`Poppins` & `Inter`) with system fallbacks
- [x] ✓ Define PRD colour palette variables (`#6C2BD9`, `#FF3D81`, `#FFF8F0`, `#1A1033`) and base CSS reset
- [x] ✓ Add `"Isekai Market"` text logo in the header

## Phase 2: Hero + Main Button
- [x] ✓ Build Hero section (`#hero`) with `<h1>` headline and sub-headline from PRD Section 4.1
- [x] ✓ Add `"DM us on Instagram"` CTA button (`>= 44px` tall, `target="_blank"`, `rel="noopener noreferrer"`)
- [x] ✓ Create and link labelled Hero placeholder image (`assets/hero-placeholder.svg`) with `alt` text
- [ ] Replace `https://instagram.com/TBC_HANDLE` with the confirmed Instagram profile URL and test on phone

## Phase 3: Remaining Sections
- [x] ✓ Build Problem and Solution section (`#problem-solution`)
- [x] ✓ Build Benefits and Price section (`#benefits-pricing`) with 3 benefits, price range table, and `"Final price confirmed when you DM us."` note
- [x] ✓ Build Proof / Trust section (`#how-it-works`) with 3-step guide and `"Our Promise"` (no fake testimonials, ratings, or guarantees)
- [x] ✓ Build expandable/collapsible FAQ section (`#faq`) with all 4 questions using `<details>` + `script.js`
- [x] ✓ Build About Us section (`#about`)
- [ ] *(Could-Have — optional)* Add Photo Gallery section (`3`–`6` original AI-made images with `alt` text) once images are ready; currently skipped per PRD Section 4.7
- [x] ✓ Build Final Call-to-Action section (`#contact`) with `"DM us on Instagram"` button, QR placeholder (`assets/qr-placeholder.svg`), and `"On a laptop? Scan with your phone."` caption
- [x] ✓ Build Footer with `Isekai Market`, `@TBC_HANDLE`, and `© 2026 Isekai Market`

## Phase 4: Responsive & Polish
- [x] ✓ Implement mobile-first single-column layout (`360px`+) and desktop multi-column grids (`768px`–`1440px+`) with no horizontal overflow
- [x] ✓ Apply bold anime-inspired colour blocks, high-contrast typography, and `>= 44px` interactive touch targets
- [x] ✓ Implement anchor navigation links and mobile menu toggle with keyboard Escape handling in `script.js`
- [ ] Replace `assets/hero-placeholder.svg` with final AI-made original hero image (under 300 KB, no copyrighted characters/logos)
- [ ] Replace text logo with AI-made original logo (optional / once ready)
- [ ] Generate real `assets/qr-instagram.png` pointing to the confirmed Instagram profile and swap it into `#contact`

## Phase 5: Content Confirmation & Pre-Launch Checks (PRD Sections 12 & 16)
- [ ] Confirm team/group name, final `"Made for fans"` wording, About Us story, and delivery time (FAQ 4)
- [ ] Confirm zero `"TBC"`, `"TBC_HANDLE"`, or `"Lorem ipsum"` strings remain visible anywhere on the page
- [ ] Test in Chrome at phone (`360px`), tablet (`768px`), and laptop (`1440px`) widths for layout and zero sideways scroll
- [ ] Verify browser console has zero errors and all images load with `alt` text
- [ ] Test Instagram DM buttons and scan the final QR code with a phone camera
- [ ] Confirm no secrets, `.env` files, or private personal data exist in the repository

## Phase 6: Publish (PRD Section 11)
- [ ] Create public GitHub repository named `isekai-market` and push the `main` branch
- [ ] Connect repository to Vercel (free tier, framework preset `Other`, no build command) and deploy
- [ ] Open the live Vercel URL on phone and laptop to confirm parity with local preview
- [ ] Record final GitHub repo link and live Vercel URL in `PRD.md` and `README.md`
