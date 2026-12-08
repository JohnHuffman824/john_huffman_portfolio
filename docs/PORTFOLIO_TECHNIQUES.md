# Developer Portfolio Techniques & Patterns Research

Comprehensive research on techniques, patterns, and features used in standout developer portfolios. Each entry includes what it is, who does it well, the technology involved, why it works, and pitfalls to avoid.

---

## 1. Navigation Patterns

### Command Palette (Cmd+K / Ctrl+K)

**What it is:** A searchable modal overlay triggered by a keyboard shortcut (Cmd+K on macOS, Ctrl+K on Windows/Linux) that lets users search for and jump to any page, action, or content on the site. Popularized by VS Code, Linear, Notion, Superhuman, Slack, and GitHub.

**Technology:**
- **cmdk** (`npm i cmdk`) -- The de facto React library, created by Paco Coursey, used by Vercel's command menu. Composable, unstyled, handles filtering/sorting automatically.
- **react-cmdk** -- Alternative with built-in styling and accessibility.
- **cmdk-engine** -- Adds fuzzy search with synonyms, frecency ranking, route auto-discovery in under 5KB.
- For non-React: capture `keydown` events globally, use a library like **Mousetrap** for shortcut binding.

**Why it works:** Users who know keyboard shortcuts (developers) feel immediately at home. It makes every page on the site discoverable without cluttering the nav. It signals "this person builds tools the way I use tools."

**Implementation notes:**
- Bind at the top level so it works from any page.
- Same shortcut should both open and close the palette.
- Escape key should dismiss.
- Group items by category (Navigation, Projects, Social Links).
- Show keyboard hints (e.g., arrow keys to navigate, Enter to select).

**Pitfalls:**
- Do not conflict with browser-native shortcuts (Cmd+C, Cmd+V, Cmd+S, Cmd+L).
- Must work alongside normal navigation -- it is an enhancement, not a replacement.
- Must be fully keyboard-navigable with ARIA roles (combobox, listbox, option).

---

### Sticky Navigation

**What it is:** A navigation bar that remains fixed at the top of the viewport as the user scrolls.

**Technology:** CSS `position: sticky` or `position: fixed`. Optional: blur backdrop with `backdrop-filter: blur(10px)`.

**Why it works:** Research shows sticky menus are 22% faster to navigate, and 100% of users in studies preferred them over static menus. Constant access to navigation reduces friction on long-form portfolio pages.

**Implementation notes:**
- Use `position: sticky; top: 0;` for native stickiness without JS.
- Add a subtle background blur and shadow when scrolled to differentiate from page content.
- Reduce height on scroll (shrink logo/padding) for more content space.
- Track active section with IntersectionObserver to highlight current nav item.

**Pitfalls:**
- On mobile, a tall sticky nav eats precious vertical space. Keep it compact or auto-hide on scroll-down / show on scroll-up.
- Ensure z-index does not conflict with modals or overlays.

---

### Sidebar Navigation

**What it is:** A fixed vertical nav on the left side of the screen, often used on portfolio sites to keep the main content area wide open.

**Technology:** CSS Grid or Flexbox layout with a fixed-width sidebar. Can use `position: fixed` or be part of the grid.

**Why it works:** Opens up the full content area for project showcases. Allows more nav items than a horizontal bar. Feels app-like and modern.

**Implementation notes:**
- Always place on the left side (right-aligned sidebars are harder to scan).
- Can include avatar, name, social links, and page navigation.
- On mobile, collapse to a hamburger or bottom tab bar.

**Pitfalls:**
- Reduces horizontal content space on smaller screens. Must have a responsive collapse strategy.
- Tab bars (3-5 visible destinations with icons) outperform hamburger menus on mobile for engagement and task completion.

---

### Full-Screen Navigation Overlay

**What it is:** A menu that takes over the entire viewport when triggered, often with bold typography and animation.

**Technology:** CSS transforms, opacity transitions, Framer Motion `AnimatePresence`.

**Why it works:** Bold and immersive. Creates a dramatic moment. Works well for portfolios with few pages (Home, Work, About, Contact).

**Pitfalls:**
- Completely blocks content while open. Keep transitions fast (300-500ms).
- Must trap focus within the overlay for accessibility.
- Must be dismissable via Escape key.

---

## 2. Animation & Motion

### Scroll-Triggered Reveal Animations

**What it is:** Elements fade in, slide up, or otherwise animate into view as they enter the viewport during scrolling.

**Technology:**
- **Vanilla JS:** `IntersectionObserver` API -- zero dependencies, native browser feature. Add a CSS class (e.g., `.inview`) when element enters viewport.
- **Sal.js** -- Under 2.5KB gzipped, uses IntersectionObserver internally.
- **Framer Motion / Motion:** `whileInView` prop for declarative scroll-triggered animations in React.
- **GSAP ScrollTrigger:** Most powerful option for complex timelines.

**Why it works:** Creates a sense of discovery. Content feels alive rather than static. Draws the eye to new sections progressively.

**Implementation pattern (vanilla):**
1. Add `.appear` class to elements that should animate.
2. CSS: `.appear { opacity: 0; transform: translateY(40px); transition: opacity 0.6s, transform 0.6s; }`
3. CSS: `.appear.inview { opacity: 1; transform: translateY(0); }`
4. JS: IntersectionObserver adds `.inview` when element is visible.

**Pitfalls:**
- Too many animations feel chaotic. Limit to one animation type per page section.
- Stagger delays should be short (50-100ms between items) to avoid feeling sluggish.
- Always wrap animations in `prefers-reduced-motion: no-preference` media query.

---

### GSAP ScrollTrigger (Pin, Scrub, Timeline)

**What it is:** Advanced scroll-driven animation where elements pin in place, animate in sync with scroll position (scrub), or play through complex multi-step timelines.

**Technology:** GSAP + ScrollTrigger plugin (`gsap.com`).

**Key concepts:**
- **Pin:** Locks an element in place while ScrollTrigger is active. Creates "scroll-jacking" sections.
- **Scrub:** Links animation progress directly to scroll position. `scrub: 1` means 1 second of smooth catch-up.
- **Timeline:** Durations within a timeline become proportional segments of the scroll distance.

**Examples:** Horizontal scroll sections, before/after image reveals, parallax layers, text that types itself as you scroll.

**Why it works:** Creates cinematic, editorial-quality experiences. Shows deep technical skill. Memorable and shareable.

**Pitfalls:**
- Heavy use can feel like scroll-jacking, which many users dislike. Use sparingly for 1-2 hero sections.
- Must provide reduced-motion alternatives.
- Test on low-powered devices -- complex timelines can drop frames.

---

### Text Reveal Animation (Clip-Path + Stagger)

**What it is:** Text slides or fades into view character-by-character or word-by-word, often using CSS `clip-path` to mask the reveal direction.

**Technology:**
- CSS `clip-path: inset()` to progressively reveal text.
- GSAP `SplitText` or manual span-wrapping for per-character control.
- Framer Motion with `staggerChildren` in variant definitions.

**Implementation:**
- Separate the clipping wrapper (handles reveal direction) from the motion element (handles transform/slide).
- Use `clip-path: inset(0 100% 0 0)` -> `clip-path: inset(0 0% 0 0)` for a left-to-right reveal.
- Stagger delays of 0.03-0.05s per character for smooth effect.

**Why it works:** Adds craft and polish to hero sections. Draws attention to the most important text. Feels cinematic.

**Pitfalls:**
- Too many staggered animations feel like a typewriter effect -- keep it for headings only.
- Ensure text is immediately readable for screen readers regardless of animation state.

---

### Smooth Scrolling (Lenis / Locomotive Scroll)

**What it is:** Replaces native browser scrolling with a smoothed, momentum-based scroll that feels consistent across all input devices (trackpad, mouse wheel, touch).

**Technology:**
- **Lenis** (`npm i lenis`) -- Lightweight, performant, accessible. The leading smooth scroll library. Created by darkroom.engineering.
- **Locomotive Scroll** -- Built on top of Lenis. Adds parallax, viewport detection, scroll-based animations. 9.4KB gzipped.

**Why it works:** Creates a premium, intentional feel. Normalizes scroll behavior across devices. Essential foundation for parallax and scroll-linked animations.

**Pitfalls:**
- Can interfere with native accessibility features (keyboard scrolling, screen reader navigation).
- Must not override `prefers-reduced-motion` preferences.
- Can cause motion sickness in sensitive users. Always make it optional or subtle.

---

### Page Transitions

**What it is:** Animated transitions between pages (crossfade, slide, morph) rather than hard navigation.

**Technology:**
- **Framer Motion / Motion:** `AnimatePresence` with `exit` animations. Works with Next.js route changes.
- **View Transitions API:** Native browser API. Takes a screenshot of the old state and crossfades to the new state. Small filesize, great performance, but not interruptible and blocks pointer events during transition.
- Built-in presets: crossfade, wipe, circular mask, slide.

**Why it works:** Makes a multi-page site feel like a single cohesive experience. Reduces the jarring "white flash" between pages.

**Pitfalls:**
- View Transitions API has limited browser support (check caniuse.com).
- Framer Motion approach is React-specific.
- Keep transitions under 300ms to avoid feeling slow.

---

### Magnetic Buttons

**What it is:** Buttons that subtly move toward the cursor when it's nearby, creating a "magnetic attraction" effect.

**Technology:** JavaScript `mousemove` event listener + GSAP for smooth transform animation with elastic easing.

**Why it works:** Playful and delightful. Makes clickable elements feel alive. Common on award-winning creative portfolios (Awwwards sites).

**Implementation:**
- Calculate distance between cursor and button center.
- Apply `transform: translate(x, y)` proportional to distance (with falloff).
- Use elastic or spring easing for the return animation when cursor leaves.

**Pitfalls:**
- Disable on touch devices (no hover capability).
- Disable for `prefers-reduced-motion: reduce`.
- The effect should be subtle (5-15px max displacement) or it becomes annoying.

---

## 3. Layout Patterns

### Bento Grid

**What it is:** A layout inspired by Japanese bento boxes where content is organized into modular, variably-sized rectangular cells. Used by Apple (Siri page, WWDC), Notion, and many modern portfolios.

**Technology:** CSS Grid with `grid-template-columns: repeat(12, minmax(0, 1fr))` and `grid-auto-flow: dense`.

**Implementation:**
```css
.bento { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); grid-auto-flow: dense; gap: 1rem; }
.primary { grid-column: span 6; grid-row: span 4; }
.secondary { grid-column: span 3; grid-row: span 4; }
.tertiary { grid-column: span 3; grid-row: span 2; }
```
- `grid-auto-flow: dense` fills gaps with smaller items automatically.
- Use `@media` breakpoints to collapse to fewer columns on mobile.
- Tailwind: `grid grid-cols-12 grid-flow-dense gap-4`.

**Why it works:** Visual hierarchy through size variation. Scannable. Modern. Each cell can hold different content types (stats, images, text, embeds).

**Pitfalls:**
- Dense packing can reorder items visually vs. DOM order -- bad for screen readers. Ensure DOM order is logical.
- Too many cell sizes creates chaos. Stick to 2-3 size variants.
- Must collapse gracefully to single-column on mobile.

---

### Split-Screen Layout

**What it is:** Page divided vertically into two columns -- typically text/description on one side, visual content on the other.

**Why it works:** Clear information architecture. Natural eye flow. Works well for project showcases (description left, screenshot right).

**Technology:** CSS Grid `grid-template-columns: 1fr 1fr` or Flexbox.

---

### Timeline Layout

**What it is:** A vertical line with events/milestones branching off alternating sides, used for work experience or project history.

**Technology:**
- CSS `::before` and `::after` pseudo-elements for the vertical line and markers.
- `position: relative/absolute` for precise placement.
- IntersectionObserver to trigger fade-in animations for each entry on scroll.

**Implementation notes:**
- Central axis created with a pseudo-element on the container.
- Alternating sides via `:nth-child(odd/even)` selectors.
- On mobile, collapse to single-column (all items on one side).

**Why it works:** Intuitive chronological narrative. Shows career progression at a glance.

---

### Card Grid (Project Grid)

**What it is:** Uniform grid of project cards with thumbnail, title, tech stack tags, and brief description. Hover reveals more detail or links.

**Technology:** CSS Grid with `auto-fill`/`auto-fit` and `minmax()` for responsive columns without media queries.

```css
.projects { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem; }
```

**Why it works:** Scannable, democratic (all projects get equal weight), responsive by default.

---

## 4. Interactive Elements

### Custom Cursor Effects

**What it is:** Replace the default system cursor with a custom-designed element that responds to context (enlarges on links, changes color on sections, trails particles).

**Technology:**
- CSS hides the default cursor: `cursor: none`.
- A `<div>` follows the mouse via JS `mousemove` event.
- GSAP or CSS transitions for smooth following and state changes.

**Common variants:**
- Dot + circle follower (circle lags slightly behind the dot).
- Cursor that enlarges and shows "View" text when hovering project cards.
- Trailing particles or ribbons.
- Color-inverted cursor (`mix-blend-mode: difference`).

**Why it works:** Memorable. Demonstrates front-end skill. Creates a cohesive branded experience.

**Pitfalls:**
- Disable on touch devices (`@media (hover: none)`).
- Respect `prefers-reduced-motion`.
- Must not interfere with actual clickability -- the real cursor hotspot still matters.
- Can feel gimmicky if overdone. Keep it subtle.

---

### Theme Toggle (Dark/Light Mode)

**What it is:** A toggle switch (often sun/moon icon) that switches between light and dark color schemes.

**Technology:**
- **CSS Custom Properties:** Define all colors as variables on `:root`, swap via a class or `data-theme` attribute on `<html>`.
- **Detection:** `window.matchMedia('(prefers-color-scheme: dark)')` for system preference.
- **Persistence:** `localStorage.setItem('theme', 'dark')`.
- **FOUC prevention:** Blocking `<script>` in `<head>` that reads localStorage before CSS loads.
- **Toggle library:** [toggles.dev](https://toggles.dev) offers 12 animated toggle variants (Classic, Inner Moon, Expand, Eclipse, Dark Side, etc.) built with SVG + CSS.

**The web.dev approach (recommended):**
- Single `<button>` with `aria-label` and `aria-live="polite"`.
- SVG sun/moon icon using masking -- a circle in an SVG `<mask>` eclipses the sun to create the moon shape.
- Transitions respect `prefers-reduced-motion` via `@custom-media`.
- Set `<html data-theme="dark">` attribute for CSS selectors.

**Color palette rules:**
- Never use pure black (#000) -- use dark gray (#121212 or #1F1F1F) to reduce eye strain.
- Never use pure white (#FFF) for text -- use off-white (#E0E0E0 or #F5F5F5).
- Maintain WCAG AA contrast ratio (4.5:1 minimum for normal text).
- Desaturate bright accent colors for dark mode.
- Add `transition: background-color 0.3s, color 0.3s` for smooth switching.

**Pitfalls:**
- Flash of wrong theme on load if you rely on CSS-only detection without a blocking script.
- Images may need `filter: brightness(.8) contrast(1.2)` in dark mode.

---

### Code Playground / Live Demos

**What it is:** Embedded, interactive code editors where visitors can modify and run code directly on your portfolio.

**Technology:**
- **Google Playground Elements:** Serverless, runs entirely in-browser via Service Worker. Zero backend.
- **Sandpack** (by CodeSandbox): React component for embedding live code editors.
- **CodePen embeds / StackBlitz embeds.**
- **IDE-inspired portfolio:** Entire portfolio built to look like VS Code, with tabs, file tree, and draggable/resizable panels.

**Why it works:** "Show, don't tell" taken to the extreme. Visitors can verify your code works. Demonstrates real technical ability.

**Pitfalls:**
- Heavy embed scripts can hurt performance. Lazy-load them.
- Not accessible to screen readers by default -- add descriptive text alternatives.

---

### Draggable Elements

**What it is:** UI elements that can be clicked and dragged freely on the page -- sticker-like project tags, movable cards, or rearrangeable layouts.

**Technology:** HTML Drag and Drop API, or libraries like `@dnd-kit/core` (React), `interact.js`, or GSAP Draggable.

**Why it works:** Playful and memorable. Invites exploration. Shows mastery of browser APIs.

**Pitfalls:**
- Must have a non-draggable fallback for keyboard and touch users.
- Don't make critical content draggable -- it should be decorative or optional.

---

## 5. Content Strategies

### /now Page

**What it is:** A dedicated page at `/now` that describes what you are currently focused on -- what you would tell a friend you hadn't seen in a year. Concept created by Derek Sivers. Directory at [nownownow.com](https://nownownow.com).

**Content:** Current location, what you are working on, what you are reading/learning, what you are excited about. Include a "last updated" timestamp.

**Why it works:** Shows you are active and evolving. Humanizes you beyond a static resume. Acts as a public declaration of priorities. Helps say no to off-topic requests.

**Differs from About page:** About is static biographical info. /now is a regularly-updated snapshot of current focus.

---

### /uses Page

**What it is:** A page listing your tools, hardware, software, and setup. Popularized by Wes Bos and catalogued at [uses.tech](https://uses.tech).

**Typical sections:**
- **Hardware:** Laptop, monitors, keyboard, mouse, desk, chair.
- **Editor & Terminal:** VS Code / Neovim, theme, font, extensions, terminal app.
- **Software:** Browser, design tools, productivity apps, music.
- **Tech Stack:** Languages, frameworks, databases, hosting.

**Why it works:** Developers love gear talk. High engagement, low effort to maintain. Shows personality and technical taste. Great for SEO (long-tail searches like "best developer keyboard").

---

### Case Studies vs. Project Cards

**What it is:** Two approaches to showcasing work.

**Project Cards:** Grid of thumbnails with title, tech stack badges, and brief description. Quick to scan. Link to live site or repo.

**Case Studies:** Dedicated pages (3-5 per portfolio) with a narrative structure:
1. The Problem / Context
2. Your Approach / Architecture decisions
3. Technical challenges and solutions
4. Results / Metrics / Outcomes

**Best practice:** Use project cards as the index/gallery, with 3-5 of the most impactful projects having full case study pages. "Three minutes to read, tops. People scan, not read."

**Why case studies work:** They show thought process, not just output. Hiring managers want to see how you think about problems.

---

### Blog Integration

**What it is:** A blog section or writing page integrated into the portfolio, showcasing technical articles, tutorials, or thoughts.

**Why it works:** Establishes expertise and thought leadership. Boosts SEO significantly (content pages rank for long-tail keywords). Gives visitors a reason to return. Shows communication skills.

---

## 6. Social Proof

### GitHub Stats Integration

**What it is:** Dynamically pulling and displaying GitHub activity -- contribution graph, pinned repos, commit streaks, language breakdown.

**Technology:**
- **GitHub GraphQL API** for fetching contribution data, pinned repos, language stats.
- **github-readme-stats** (by anuraghazra) -- Generates SVG cards for stats, top languages, repo cards, streak stats.
- **GitHub Profile Summary Cards** -- Auto-generated summary cards via GitHub Actions.

**Implementation:** Fetch data at build time (SSG) or via client-side API call. Display as visual cards or contribution heatmap.

**Why it works:** Real, verifiable activity. Keeps the portfolio fresh automatically. Shows consistent coding habit.

**Pitfalls:**
- Contribution graph can look sparse if you work in private repos. Consider showing only if it tells a good story.
- API rate limits -- cache responses or generate at build time.

---

### Testimonials

**What it is:** Curated quotes from clients, colleagues, or managers highlighting your skills and professionalism.

**Why it works:** Social proof is a powerful psychological principle -- people trust the assessment of others. Testimonials are "handpicked and explicitly showcased in key parts of the user journey" to reassure visitors.

**Implementation:**
- Include name, role, company, and photo if possible.
- 2-4 testimonials is sufficient.
- Place near the bottom of the page (after they have seen your work) or alongside relevant case studies.

---

### Metrics & "As Seen In"

**What it is:** Concrete numbers (users served, projects completed, years of experience) and logos of companies/publications you have worked with or been featured in.

**Why it works:** Numbers create credibility. Logos create authority through association.

**Pitfalls:** Do not fabricate or inflate numbers. Be specific ("Reduced load time by 40%") rather than vague ("Improved performance").

---

## 7. Performance

### Image Optimization (WebP, AVIF, LQIP)

**What it is:** Serving images in next-gen formats with blur placeholders while full images load.

**Technology:**
- **WebP:** 25-34% smaller than JPEG. Wide browser support.
- **AVIF:** Up to 60% smaller than JPEG/PNG. Newer, growing support.
- **LQIP (Low-Quality Image Placeholder):** A tiny (20x20px) blurred version of the image, base64-encoded inline, shown while the full image loads.
- **Next.js `<Image>`:** Handles format conversion, lazy loading, LQIP blur, and responsive sizing automatically.

**Implementation:**
- Use `<picture>` element with `<source>` for AVIF, WebP, and JPEG fallback.
- `loading="lazy"` on all below-fold images.
- `fetchpriority="high"` on the LCP (Largest Contentful Paint) image -- NOT lazy loaded. This alone can improve LCP by 200-500ms.
- Always set `width` and `height` attributes to prevent layout shift (CLS).

**Pitfalls:**
- Do NOT lazy-load above-the-fold images (kills LCP).
- AVIF encoding is slow at build time. Pre-generate or use a CDN with on-the-fly conversion.

---

### Critical CSS

**What it is:** Extracting and inlining the CSS needed for above-the-fold content directly into the `<head>` of the HTML, so the browser can render the visible content without waiting for external stylesheets.

**Technology:** Tools like `critical` (npm package), PurgeCSS, or framework-specific solutions. Next.js and similar frameworks handle this automatically.

**Why it works:** Eliminates render-blocking CSS for the initial viewport. Dramatically improves LCP and perceived load speed.

---

### Font Optimization

**What it is:** Strategies to load custom fonts without blocking rendering or causing layout shift.

**Techniques:**
- `font-display: swap` -- Shows fallback font immediately, swaps to custom font when loaded (prevents Flash of Invisible Text).
- `<link rel="preload" as="font" type="font/woff2" crossorigin>` -- Tells browser to load the font file early.
- **WOFF2 format** -- Best compression for web fonts.
- **Variable fonts** -- Single file covers all weights/styles, reducing HTTP requests.
- **Font subsetting** -- Include only the characters you need. A full Font Awesome set can exceed 100KB; a subset of 20 icons can be under 5KB.
- **System font stack fallback** -- `font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` while custom fonts load.
- **Size-adjusted fallbacks** -- Use `size-adjust`, `ascent-override`, `descent-override` on the fallback `@font-face` to match metrics and prevent layout shift.

---

### Skeleton Screens

**What it is:** Animated placeholder shapes that mirror the layout of content while data loads, instead of a spinner or blank page.

**Technology:** Pure CSS using `linear-gradient` overlays animated via `background-position` to create a shimmer effect.

**Why it works:** Users perceive the site as faster because they see the shape of incoming content. Reduces perceived wait time compared to spinners.

**Implementation:**
- Match skeleton shapes to final content layout (rectangles for text, circles for avatars).
- Use CSS `:empty` pseudo-class to show skeleton only when container has no content.
- Animate only `transform` and `opacity` for GPU acceleration.
- Wrap shimmer animation in `@media (prefers-reduced-motion: no-preference)`.

---

### Core Web Vitals Targets

- **LCP (Largest Contentful Paint):** < 2.5 seconds. Priority: optimize hero image, inline critical CSS, preload fonts.
- **INP (Interaction to Next Paint):** < 200ms. Priority: minimize main-thread JavaScript, defer non-critical scripts.
- **CLS (Cumulative Layout Shift):** < 0.1. Priority: set image dimensions, reserve space for embeds, use font size-adjust fallbacks.

---

## 8. SEO & Metadata

### JSON-LD Structured Data (Schema.org)

**What it is:** Machine-readable metadata in `<script type="application/ld+json">` blocks that helps Google understand your content and generate rich snippets.

**Relevant schema types for a developer portfolio:**

**Person schema:**
```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Your Name",
  "url": "https://yoursite.com",
  "jobTitle": "Software Engineer",
  "sameAs": ["https://github.com/you", "https://linkedin.com/in/you", "https://twitter.com/you"],
  "knowsAbout": ["JavaScript", "React", "TypeScript"]
}
```

**WebSite schema (enables sitelinks search box):**
```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Your Portfolio",
  "url": "https://yoursite.com"
}
```

**BreadcrumbList** for navigation clarity. **BlogPosting** for articles. **CreativeWork** for projects.

**Why it works:** Helps Google display enhanced snippets. Connects your identity across platforms. Increasingly used by AI search features.

---

### Open Graph & Twitter Cards

**What it is:** Meta tags that control how your site appears when shared on social media.

**Essential tags:**
```html
<!-- Open Graph -->
<meta property="og:title" content="Your Name - Developer Portfolio">
<meta property="og:description" content="Full-stack developer building...">
<meta property="og:image" content="https://yoursite.com/og-image.png">
<meta property="og:url" content="https://yoursite.com">
<meta property="og:type" content="website">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Your Name - Developer Portfolio">
<meta name="twitter:description" content="Full-stack developer building...">
<meta name="twitter:image" content="https://yoursite.com/og-image.png">
```

**Image specs:** `summary_large_image` supports 300x157 to 4096x4096px. Recommended: 1200x630px. JPG, PNG, WebP supported. Under 5MB.

**Twitter falls back to OG tags** if Twitter-specific tags are missing, so OG tags are the priority.

**Tip:** Create a unique OG image for each case study page, not just a generic site image.

---

### Sitemap & Robots.txt

**What it is:** `sitemap.xml` lists all indexable URLs with metadata. `robots.txt` tells crawlers what to index.

**Next.js approach:**
- Built-in: create `app/sitemap.ts` and `app/robots.ts` files (App Router).
- Alternative: `next-sitemap` package auto-generates both based on your routes.
- For static sites: generate at build time, place in `public/`.

**Why it works:** Ensures search engines discover all pages, even if internal linking is imperfect.

---

## 9. Easter Eggs & Delight

### Konami Code

**What it is:** A hidden feature triggered by the classic sequence: Up, Up, Down, Down, Left, Right, Left, Right, B, A.

**Technology:** JavaScript `keydown` event listener that tracks a sequence buffer. Compare against the expected array. Trigger callback on match.

**What to trigger:** Confetti animation, hidden theme (retro/matrix/neon), fun console message, secret page, game, or animation.

**Examples:** ESPN triggered unicorns and hearts. BuzzFeed and Google Stadia have hidden Konami code features.

---

### Console Messages

**What it is:** Messages printed to the browser developer console (`console.log()`) for developers who inspect your site.

**Implementation:**
```javascript
console.log('%cHey, you found the console!', 'font-size: 20px; color: #your-brand-color;');
console.log('If you are reading this, you might enjoy working with me. hello@you.com');
```
- Supports CSS styling in Chrome/Firefox via `%c` prefix.
- Include ASCII art, recruiting messages, or witty comments.

**Why it works:** Speaks directly to your target audience (developers who open devtools). Shows attention to detail and personality.

---

### Source Code Comments & ASCII Art

**What it is:** Hidden HTML comments or ASCII art visible only when viewing page source.

**Implementation:** `<!-- If you're reading this, you're my kind of person. -->` or ASCII art logo at the top of the HTML.

---

### Hover-State Secrets

**What it is:** Hidden content or animations revealed only when the cursor hovers over specific areas.

**Examples:** An otherwise invisible illustration that appears on hover. A profile photo that changes expression. A button that "runs away" from the cursor.

---

### Sound Design (Subtle Audio Feedback)

**What it is:** Brief, subtle sound cues on specific interactions (theme toggle click, button hover, page transition).

**Technology:** Web Audio API, or libraries like **Tone.js** and **Pizzicato.js**.

**Rules:**
- Sound must be OFF by default. Never autoplay.
- Make it optional with a clear mute toggle.
- Keep sounds brief (< 200ms for UI feedback).
- Use consistent sounds for similar actions.
- Start with one sound, see if it adds value, then expand gradually.

**Why it works:** Bridges the gap between action and response in a way visual feedback alone cannot. Creates a premium, app-like feel.

**Pitfalls:**
- Unexpected sound is the fastest way to make someone close your tab.
- Not accessible to deaf/hard-of-hearing users -- never convey information through sound alone.

---

## 10. Accessibility

### prefers-reduced-motion

**What it is:** A CSS media query that detects when a user has enabled "Reduce motion" in their OS accessibility settings.

**Implementation:**
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

**JavaScript detection:**
```javascript
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (prefersReducedMotion.matches) { /* disable JS animations */ }
```

**Decision framework:**
- **Decorative animations** (fades, slides, hover effects): Disable entirely.
- **Informational animations** (loading indicators, status changes): Replace with static alternatives (text labels, icons).

**WCAG criteria:** 2.3.3 (AAA) requires disabling nonessential motion. Animations over 5 seconds that auto-play need explicit pause/stop controls regardless of reduced-motion settings.

**Testing:** macOS: System Settings > Accessibility > Display > Reduce motion. Chrome DevTools: Rendering panel > Emulate prefers-reduced-motion.

---

### Skip Navigation Links

**What it is:** A hidden link that becomes visible on keyboard focus, allowing keyboard users to skip past the navigation and jump to main content.

**Implementation:**
```html
<body>
  <a href="#main" class="skip-link">Skip to main content</a>
  <nav>...</nav>
  <main id="main">...</main>
</body>
```
```css
.skip-link {
  position: absolute;
  left: -9999px;
  z-index: 999;
  padding: 1em;
  background: #000;
  color: #fff;
}
.skip-link:focus {
  left: 50%;
  transform: translateX(-50%);
  top: 0;
}
```

**Why:** "Skip to main content" is preferred wording because it tells users where they are going (not what they are skipping).

**Pitfalls:**
- Never use `display: none` or `visibility: hidden` -- these remove the link from keyboard navigation entirely.
- One skip link is usually sufficient. Multiple skip links create "link clutter."

---

### Focus Indicators

**What it is:** Visible outlines or highlights on the currently focused interactive element, critical for keyboard navigation.

**WCAG 2.4.7 (Level AA):** Focus indicator must be distinguishable. At least 3:1 contrast with adjacent colors.

**Implementation:**
```css
:focus-visible {
  outline: 2px solid var(--accent-color);
  outline-offset: 3px;
}
```
- Use `:focus-visible` (not `:focus`) so the outline appears for keyboard navigation but not for mouse clicks.
- Never do `outline: none` without a replacement.

---

### Keyboard Navigation

**What it is:** Ensuring the entire site is operable via keyboard alone (Tab, Shift+Tab, Enter, Space, Escape, Arrow keys).

**Requirements:**
- All interactive elements reachable via Tab.
- Logical tab order matching visual order.
- Modals/overlays must trap focus (focus does not escape to background).
- Escape key closes modals/menus.
- Custom components (carousels, tabs) must implement arrow key navigation.

---

### ARIA Labels

**What it is:** Attributes that provide text descriptions for elements that lack visible labels.

**Key attributes:**
- `aria-label="Toggle dark mode"` on icon-only buttons.
- `aria-live="polite"` on regions that update dynamically (e.g., theme toggle announcing state change).
- `aria-hidden="true"` on decorative SVG icons.
- `role="navigation"`, `role="main"`, `role="complementary"` on landmark regions (or use semantic HTML elements which have implicit roles).

---

### Color Contrast

**WCAG requirements:**
- **AA (minimum):** 4.5:1 for normal text, 3:1 for large text (18px+ or 14px+ bold).
- **AAA (enhanced):** 7:1 for normal text, 4.5:1 for large text.

**Tools:** [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/), Chrome DevTools color picker (shows contrast ratio inline).

**Dark mode specifics:** Avoid pure black (#000) backgrounds with pure white (#FFF) text -- the extreme contrast causes halation (text appears to bleed/glow). Use #121212 background with #E0E0E0 text.

---

## Quick Reference: Technology Choices

| Need | Lightweight / Vanilla | React Ecosystem | Full Power |
|---|---|---|---|
| Scroll reveal | IntersectionObserver + CSS | Framer Motion `whileInView` | GSAP ScrollTrigger |
| Smooth scroll | Lenis | Lenis (works with React) | Locomotive Scroll |
| Page transitions | View Transitions API | Framer Motion AnimatePresence | GSAP + Barba.js |
| Command palette | Custom JS + Mousetrap | cmdk | cmdk + cmdk-engine |
| Theme toggle | CSS custom properties + JS | toggles.dev + React | -- |
| Drag and drop | HTML DnD API | @dnd-kit/core | GSAP Draggable |
| Code playground | CodePen embed | Sandpack | Google Playground Elements |
| Image optimization | `<picture>` + manual formats | Next.js `<Image>` | Cloudinary / imgix CDN |

---

## Sources

- [Colorlib - Portfolio Design Trends](https://colorlib.com/wp/portfolio-design-trends/)
- [CSS-Tricks - Complete Guide to Dark Mode](https://css-tricks.com/a-complete-guide-to-dark-mode-on-the-web/)
- [web.dev - Building a Theme Switch Component](https://web.dev/articles/building/a-theme-switch-component)
- [Theme Toggles Library](https://toggles.dev/)
- [Superhuman - How to Build a Command Palette](https://blog.superhuman.com/how-to-build-a-remarkable-command-palette/)
- [cmdk on npm](https://www.npmjs.com/package/cmdk)
- [GSAP ScrollTrigger Docs](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [Lenis Smooth Scroll](https://lenis.darkroom.engineering/)
- [Locomotive Scroll](https://scroll.locomotive.ca/)
- [Motion (Framer Motion) Scroll Animations](https://motion.dev/docs/react-scroll-animations)
- [Codrops - Magnetic Buttons](https://tympanus.net/codrops/2020/08/05/magnetic-buttons/)
- [Bryan Braun - Easter Egg Techniques](https://www.bryanbraun.com/2018/04/01/several-ways-to-hide-easter-eggs-on-your-website/)
- [Derek Sivers - /now Page](https://sive.rs/now2)
- [nownownow.com](https://nownownow.com)
- [uses.tech](https://uses.tech)
- [iamsteve - Bento Layout CSS Grid](https://iamsteve.me/blog/bento-layout-css-grid)
- [Pope Tech - Accessible Animation](https://blog.pope.tech/2025/12/08/design-accessible-animation-and-movement/)
- [WebAIM - Skip Navigation](https://webaim.org/techniques/skipnav/)
- [WebAIM - Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [web.dev - Accessibility Focus](https://web.dev/learn/accessibility/focus)
- [W3C - WCAG Contrast Minimum](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)
- [Google - Structured Data Intro](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [Dev.to - JSON-LD Structured Data Guide](https://dev.to/dheeraj_jain/a-developers-guide-to-implementing-json-ld-structured-data-for-better-technical-seo-nmg)
- [DigitalOcean - Open Graph and Twitter Cards](https://www.digitalocean.com/community/tutorials/how-to-add-twitter-card-and-open-graph-social-metadata-to-your-webpage-with-html)
- [Next.js - Sitemap and Robots.txt](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots)
- [Freefrontend - CSS Skeleton Loading](https://freefrontend.com/css-skeleton-loadings/)
- [DebugBear - Next.js Image Optimization](https://www.debugbear.com/blog/nextjs-image-optimization)
- [Cloudinary - LQIP Explained](https://cloudinary.com/blog/low_quality_image_placeholders_lqip_explained)
- [Core Web Vitals Checklist 2026](https://www.corewebvitals.io/core-web-vitals/ultimate-checklist)
- [Codrops - Text Stagger Reveal](https://tympanus.net/codrops/2020/06/17/making-stagger-reveal-animations-for-text/)
- [Bentogrids.com](https://bentogrids.com/)
- [github-readme-stats](https://github.com/anuraghazra/github-readme-stats)
- [Google Playground Elements](https://github.com/google/playground-elements)
