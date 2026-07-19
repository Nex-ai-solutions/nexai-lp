# Nex.ai — Website Master Plan

**Document type:** Strategic + UX/UI + Content Blueprint
**Purpose:** Single source of truth for building the Nex.ai website. Contains everything needed to implement every page with zero ambiguity.
**Legal entity:** Nex.ai Solutions LLP (public brand: **Nex.ai**)

---

## 1. Brand Positioning

### 1.1 Who Nex.ai Is

Nex.ai is a technology company delivering AI, robotics, automation, software development, and digital transformation solutions. It serves businesses, startups, and educational institutions — but the website must read as an **enterprise technology company first**, with STEM education as a secondary, long-term pillar.

### 1.2 Positioning Statement

> Nex.ai builds the AI, automation, and software systems that move businesses forward — and makes advanced technology accessible for the next generation through STEM education.

### 1.3 Brand Pillars (in weight order for the website)

1. **Software & App Development** — custom software, ERP, mobile, e-commerce
2. **AI & Automation** — chatbots, workflow automation, computer vision, IoT
3. **Digital Growth** — marketing, branding, portfolio sites
4. **STEM Education** — robotics labs, AI learning, project-based programs (lower visual weight, present but not dominant)

### 1.4 Voice & Tone

- **Confident, not hype-y.** State capability plainly; avoid "revolutionary," "game-changing," "cutting-edge" clichés.
- **Precise, not jargon-heavy.** Use concrete outcomes ("cut onboarding time by 40%") over abstract claims ("empowering synergy").
- **Human, not corporate-cold.** Short sentences. Active voice. No filler.
- **Calm authority**, similar to Stripe/Linear copy — technical credibility without sounding like a whitepaper.

### 1.5 Competitive Reference Frame

Visually and structurally benchmark against **Stripe, Linear, Vercel, OpenAI, Framer, Notion** — not generic agency or "startup template" sites. Avoid: stock-photo hero collages, rainbow gradients, emoji bullet lists, carousel sliders, cluttered mega-menus.

---

## 2. Website Strategy

### 2.1 Primary Goals

1. Generate qualified B2B leads (consultation bookings / contact form submissions).
2. Establish Nex.ai as a credible, premium technology partner (trust signals, case studies).
3. Rank for high-intent AI/automation/software-development keywords (SEO authority).
4. Support a secondary funnel for STEM education inquiries (schools, institutions) without diluting the primary B2B brand.
5. Provide a scalable content system (Projects, Resources/Blog) for long-term SEO compounding.

### 2.2 Primary Audiences (in priority order)

| # | Audience | Intent | Key Message |
|---|----------|--------|--------------|
| 1 | Business owners / operators (SMB–mid-market) | "I need custom software / automation / an AI solution" | We ship practical, affordable, production-grade systems |
| 2 | Startup founders | "I need an MVP or technical partner fast" | We move fast without cutting corners |
| 3 | Schools / educational institutions | "We want to bring robotics/AI/STEM programs to our students" | Practical, hands-on STEM curriculum backed by real technologists |
| 4 | Enterprise / industry decision-makers (healthcare, retail, construction) | "Does this vendor understand my industry?" | Industry-specific case studies and compliance awareness |

### 2.3 Success Metrics

- Contact form / consultation booking conversion rate
- Organic search traffic growth (by keyword cluster, see §9)
- Time-to-first-CTA on homepage (should be visible above the fold)
- Project/case-study page engagement (scroll depth, time on page)
- Newsletter signups from Resources section

---

## 3. Sitemap

```
/                                   Home
/solutions                         Solutions Overview
  /solutions/software-development
  /solutions/ai-automation
  /solutions/digital-growth
  /solutions/stem-education
/industries                        Industries Overview
  /industries/education
  /industries/startups
  /industries/small-business
  /industries/healthcare
  /industries/retail
  /industries/construction
/projects                          Projects Overview (case study index)
  /projects/[project-slug]         Individual Project Page
/resources                         Resources Hub
  /resources/blog
  /resources/blog/[post-slug]
  /resources/guides
  /resources/guides/[guide-slug]
  /resources/case-studies
  /resources/case-studies/[case-slug]
  /resources/news
/about                              About
/contact                            Contact
/privacy-policy
/terms
```

### 3.1 Primary Navigation (Header)

`Solutions ▾` · `Industries ▾` · `Projects` · `Resources ▾` · `About` · **[Book a Consultation]** (primary CTA button, always visible)

- `Solutions` and `Industries` are dropdown mega-menus (see §6.2 for structure).
- `Resources` is a simple dropdown (Blog, Guides, Case Studies, News).
- CTA button always uses primary accent color, sticky in header on scroll.

### 3.2 Footer Navigation

Organized in 4 columns + legal bar:

- **Solutions:** Software Development, AI & Automation, Digital Growth, STEM Education
- **Industries:** Education, Startups, Small Business, Healthcare, Retail, Construction
- **Company:** About, Projects, Careers, Contact
- **Resources:** Blog, Guides, Case Studies, News
- **Legal bar:** © Nex.ai Solutions LLP · Privacy Policy · Terms · Social icons (LinkedIn, X/Twitter, Instagram, YouTube)

---

## 4. Design System

### 4.1 Visual Direction

Premium, minimal, enterprise-grade, quiet confidence. Generous whitespace. Subtle gray surfaces separating sections instead of hard borders. No skeuomorphism, no busy gradients, no illustration clichés (no generic "rocket ship" or "handshake" icons).

### 4.2 Color System

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-primary` (Accent Red) | `#DF1F4F` | Primary CTAs, links on hover, active states, key highlights, chart accents — used **sparingly** (max ~10% of any viewport) |
| `--color-dark` (Ink) | `#2D2A2B` | Headlines, body text, dark-mode surfaces, footer background |
| `--color-bg` (Background) | `#FFFFFF` | Primary background |
| `--color-surface` | `#F7F7F8` | Section alternation, card backgrounds |
| `--color-surface-alt` | `#F0F0F2` | Nested cards, input backgrounds |
| `--color-border` | `#E5E4E6` | Hairline borders, dividers |
| `--color-text-secondary` | `#6B6870` | Subheadlines, captions, metadata |
| `--color-success` | `#1F9D55` | Status indicators, confirmations |
| `--color-warning` | `#D9A02B` | Non-critical alerts |

**Accent usage rule:** Red is reserved for (a) primary CTA buttons, (b) active nav state underline, (c) key stat highlights, (d) form focus rings. It never fills large background areas.

**Dark sections:** Footer and 1–2 strategic full-bleed sections (e.g., "Why Choose Nex.ai" stats band) use `--color-dark` background with white text and red accent — used to create visual rhythm/pacing down the page, similar to how Linear alternates light/dark bands.

### 4.3 Typography

**Font pairing:**
- **Display/Headings:** `Inter` or `Geist Sans` (variable weight) — tight tracking, weight 600–700
- **Body:** Same family (`Inter`/`Geist Sans`) at weight 400–450 for consistency and performance (single font family, multiple weights — avoids extra font-loading cost)
- **Monospace (code snippets, technical labels):** `Geist Mono` or `JetBrains Mono`

**Type scale (desktop / mobile):**

| Role | Desktop | Mobile | Weight | Line-height |
|------|---------|--------|--------|-------------|
| Display (Hero H1) | 64px | 36px | 700 | 1.05 |
| H1 (page title) | 48px | 32px | 700 | 1.1 |
| H2 (section title) | 36px | 26px | 600 | 1.2 |
| H3 (subsection) | 24px | 20px | 600 | 1.3 |
| H4 (card title) | 18px | 17px | 600 | 1.4 |
| Body Large | 18px | 16px | 400 | 1.6 |
| Body | 16px | 15px | 400 | 1.6 |
| Caption / Meta | 13px | 13px | 500 | 1.4 |

**Letter-spacing:** -0.02em on headings ≥32px for a tight, premium feel. Body text: normal.

### 4.4 Spacing System

8px base unit. Scale: `4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160`.

- Section vertical padding: 96px desktop / 64px tablet / 48px mobile
- Max content width: 1200px (1440px for full-bleed showcase sections)
- Grid: 12-column, 24px gutter desktop; 4-column, 16px gutter mobile

### 4.5 Border Radius

- Buttons: 8px
- Cards: 16px
- Inputs: 8px
- Modals/large surfaces: 24px
- Pills/tags: 999px (full)

### 4.6 Shadows

Subtle, never harsh:

- `--shadow-sm`: `0 1px 2px rgba(45,42,43,0.04)` — cards at rest
- `--shadow-md`: `0 4px 16px rgba(45,42,43,0.08)` — hover states
- `--shadow-lg`: `0 12px 40px rgba(45,42,43,0.12)` — modals, dropdowns, elevated hero elements

### 4.7 Buttons

| Variant | Style |
|---------|-------|
| Primary | Solid `--color-primary` bg, white text, 8px radius, subtle scale(1.02) + shadow-md on hover |
| Secondary | White/transparent bg, 1px `--color-border`, dark text, border darkens on hover |
| Ghost/Text | No border, underline-on-hover link style, used for tertiary actions ("Learn more →") |
| Dark-surface Primary | White bg + dark text (for use on dark sections) |

All buttons: 44px min height (touch target), 20–24px horizontal padding, 15–16px font, medium weight.

### 4.8 Cards

- Default: white bg, 16px radius, `--shadow-sm`, 1px `--color-border`, 32px internal padding
- Hover (interactive cards — project cards, solution cards): lift 4px translateY, `--shadow-md`, border transitions to subtle accent tint
- Icon cards (services): icon in a 48px rounded-square tinted container (accent-tinted background at 8% opacity), title, 2-line description

### 4.9 Icons

- Style: **line icons**, 1.5–2px stroke weight, rounded caps (e.g., Phosphor Icons or Lucide) — never filled/glyph-style, never emoji.
- Size: 20px inline, 24px in nav, 32–48px in feature/service cards.
- Color: inherits `--color-dark` by default; accent red only for active/hover state or to highlight one "hero" icon per section.

### 4.10 Component Inventory (build once, reuse everywhere)

Navbar, Mega-menu panel, Footer, Hero (5 variants: home/full-bleed, solution/split, industry/split, project/media-heavy, simple/page-title), Stat counter, Testimonial card, Logo strip ("Trusted By"), Solution card, Industry card, Project card (case study preview), Process/timeline step, FAQ accordion, Blog/article card, Newsletter signup block, CTA band (light + dark variant), Breadcrumb, Tag/pill, Form inputs (text, select, textarea, checkbox), Toast/alert, Pagination, Table of contents (for long-form guides/blog posts).

---

## 5. Animation & Interaction Guidelines

**Principle:** Motion confirms and guides — it never decorates for its own sake. Every animation should feel like physical inertia, not a "wow" gimmick.

| Interaction | Spec |
|---|---|
| Scroll reveal | Fade-up 16px + opacity 0→1, 400–600ms ease-out, triggered at 15% viewport intersection, staggered 80–120ms per child in a group |
| Hero entrance | Headline fades/slides up first, subhead +100ms, CTA buttons +200ms, hero visual +150ms (parallel with headline) |
| Hover cards | translateY(-4px), shadow-sm→shadow-md, 200ms ease |
| Animated statistics | Count up from 0 on scroll-into-view, 1.2–1.6s ease-out, run once |
| Timeline/process animations | SVG line draws left-to-right or top-to-bottom as user scrolls; step nodes "pop" (scale 0.8→1) when the line reaches them |
| Number counters | Same as stats; use `Intl.NumberFormat` for comma formatting |
| Interactive process sections | Click/hover a step to expand detail; active step gets accent-red indicator dot |
| Mouse-follow gradients | Subtle radial gradient (accent at 6–10% opacity) trailing cursor in select hero sections only — desktop only, disabled on touch |
| Page transitions | 200–300ms crossfade + 8px slide; respect `prefers-reduced-motion` |
| Floating geometric backgrounds | Slow-drift (60–90s loop) abstract line/node shapes in hero backgrounds, low opacity (4–8%), suggesting network/circuit motifs — never distracting from text |
| SVG line animations | `stroke-dashoffset` draw-on technique for diagrams (e.g., automation workflow diagrams) |
| Parallax | Max 10–15% translate differential, hero background layers only — avoid on content-heavy sections (readability risk) |

**Hard rule:** All animations must respect `prefers-reduced-motion: reduce` (fallback to instant/opacity-only transitions). No animation should block interactivity or delay CTA usability beyond 300ms.

---

## 6. Homepage

### 6.1 Purpose & User Intent

**Purpose:** Establish credibility instantly, communicate the full solution range, and route every visitor type (business, startup, school, industry-specific) to the right next step within 2 scrolls.

**User Intent:** "Who is this company, can they solve my problem, can I trust them, what do I do next?"

### 6.2 Section-by-Section Breakdown

#### A. Hero

- **Layout:** Full-bleed, ~85vh, centered or left-aligned text with a right-side visual (abstract animated network/circuit graphic or subtle product/dashboard mockup composite).
- **Headline (H1):** "AI, Automation, and Software That Move Your Business Forward" (or brand-approved variant — must lead with business outcomes, not "we are a technology company").
- **Subheadline:** One sentence positioning statement (see §1.2), business-outcome framed.
- **Primary CTA:** "Book a Free Consultation" (solid red button)
- **Secondary CTA:** "Explore Solutions" (ghost/link style, scrolls to Solutions section or navigates to `/solutions`)
- **Visual:** Floating geometric background (subtle, low-opacity network nodes) + optional mouse-follow gradient (desktop only).
- **Micro-interaction:** Staggered fade-up entrance (see §5).

#### B. Trusted By

- **Purpose:** Immediate social proof before any pitch.
- **Content:** Grayscale logo strip (clients, school partners, or as-earned press mentions). If logos are limited early on, substitute with a credibility stat bar instead ("X Projects Delivered · Y Industries Served · Z Years Combined Team Experience") — flag as placeholder pending real client roster.
- **Layout:** Horizontal strip, muted grayscale logos (full color on hover), auto-scroll marquee on mobile if >6 logos.

#### C. Who We Are

- **Purpose:** Brief company narrative — bridges Hero's promise to Solutions' proof.
- **Content:** 2–3 sentence company overview (from Brand doc, tightened) + Mission line. Split layout: text left, supporting visual right (team/workspace photography or abstract brand graphic).
- **CTA:** "Learn more about us →" (ghost link to `/about`)

#### D. Our Solutions

- **Purpose:** Primary conversion-routing section — visitor self-selects their need.
- **Layout:** 4-card grid (2x2 desktop, stacked mobile) — one card per solution pillar, weighted so Software Dev and AI & Automation appear first/larger (per brand priority in §1.3).
- **Card contents:** Icon, title, 2-line description, 3-bullet capability list, "Explore →" link to solution page.
- **Cards:**
  1. Software & App Development
  2. AI & Automation
  3. Digital Growth
  4. STEM Education (visually consistent but positioned last)

#### E. Why Choose Nex.ai

- **Purpose:** Differentiation + trust — the "why us, not a competitor" section.
- **Layout:** Dark-surface full-bleed band (per §4.2 rhythm rule) with 4 animated stat counters + 3–4 differentiator points (icon + short statement).
- **Example differentiators:** Practical & Affordable, End-to-End Delivery (strategy → build → support), Cross-Domain Expertise (software + AI + hardware/robotics), Education-Backed Talent Pipeline.
- **Stats (placeholder — replace with real figures):** Projects Delivered, Industries Served, Client Satisfaction %, Years Combined Experience.

#### F. Featured Projects

- **Purpose:** Proof via real work.
- **Layout:** 3-card horizontal showcase (media-heavy cards: project thumbnail/screenshot, client name/industry tag, 1-line result statement, "View Case Study →").
- **CTA:** "View All Projects →" linking to `/projects`.

#### G. Industries We Serve

- **Purpose:** Help industry-specific visitors self-identify.
- **Layout:** Compact 6-item icon grid/pill row (Education, Startups, Small Business, Healthcare, Retail, Construction), each linking to its industry page. Lighter-weight section (no heavy cards) — this is a routing aid, not a deep-dive.

#### H. Testimonials

- **Purpose:** Third-party trust reinforcement.
- **Layout:** Carousel or 3-up static grid (prefer static grid — avoids carousel-cliché per §1.5) with client photo/logo, quote, name/title/company.

#### I. Latest Resources

- **Purpose:** Demonstrate thought leadership, support SEO internal linking, re-engage visitors not ready to convert.
- **Layout:** 3 most recent blog/guide cards (image, category tag, title, excerpt, read time).
- **CTA:** "Visit Resources →"

#### J. Call To Action (pre-footer)

- **Purpose:** Final conversion push before user exits.
- **Layout:** Full-bleed band, centered, bold headline ("Ready to build something better?"), primary CTA button, secondary "Contact Us" link. Can reuse dark-surface style or a subtle accent-tinted light surface.

#### K. Footer

Per §3.2 structure, plus newsletter signup field in the footer top-band (optional, small).

### 6.3 SEO Focus (Homepage)

- **Primary keyword:** "AI and automation company" / "AI software development company"
- **Title tag:** `Nex.ai — AI, Automation & Software Development for Modern Businesses`
- **Meta description:** ~155 chars summarizing services + trust + CTA.
- **H1:** Matches hero headline (business-outcome framed, contains primary keyword naturally).
- **Schema:** `Organization` + `WebSite` (with `SearchAction` if site search exists).

### 6.4 Suggested Imagery

Abstract AI/network line-art graphics for hero background; real (non-generic) photography of diverse business teams in modern workspaces for "Who We Are"; authentic project screenshots (dashboards, mobile apps) for Featured Projects — never generic "handshake" or "lightbulb" stock photos.

### 6.5 UX Notes

- Above-the-fold must contain: value prop, primary CTA, and at least one credibility signal (logo strip or stat).
- Every section below the fold should have a clear single CTA or next-step link — no dead-end sections.
- Mobile: collapse 2x2 solution grid to single column with horizontal-scroll snap as an alternative if vertical length becomes excessive.

---

## 7. Solution Pages

Template applies to all four: `/solutions/software-development`, `/solutions/ai-automation`, `/solutions/digital-growth`, `/solutions/stem-education`.

### 7.1 Universal Section Structure

1. **Hero** — Split layout: left = H1 (solution name framed as outcome, e.g., "AI & Automation That Cuts Manual Work"), subhead, breadcrumb (`Home / Solutions / AI & Automation`), primary CTA ("Book a Consultation"); right = relevant visual (product mockup, automation diagram, or robotics/dev photography depending on pillar).
2. **Introduction** — 2–3 paragraph framing of the problem space and Nex.ai's approach. Include 1 supporting stat or credibility line.
3. **Business Problems We Solve** — 3–4 card grid, each: problem statement (pain point framed in customer language) + how Nex.ai addresses it in one line.
4. **Services** — Detailed list/grid of specific offerings under this pillar (pulled from Brand doc §"Core Solutions"). Each service: icon, name, 2-line description, optional "starting from" indicator if productized.
5. **Benefits** — 4–6 icon+text benefit statements, outcome-focused ("Reduce operational costs," "Ship faster," "Scale without hiring").
6. **Industries** — Compact row of relevant industry pills linking to `/industries/*` pages most relevant to this solution.
7. **Process** — Numbered timeline (4–5 steps: Discover → Design → Build → Launch → Support), animated SVG line per §5.
8. **Technologies** — Logo/icon grid of relevant tech stack (e.g., for AI & Automation: OpenAI/Claude API, Python, n8n/Zapier-class tools, computer vision frameworks; for Software Dev: Next.js, React Native, Node.js, PostgreSQL, cloud providers).
9. **Case Studies** — 2–3 relevant project cards filtered from `/projects`, linking to full case studies.
10. **Testimonials** — 1–2 quotes specific to this solution area (fallback to general testimonials if none exist yet).
11. **FAQs** — 5–6 accordion items addressing common objections/questions (pricing approach, timeline, "do you work with businesses our size," etc.).
12. **CTA** — Closing conversion band, solution-specific headline.

### 7.2 Per-Page Specifics

**Software & App Development**
- Services to list: Custom Software, AI-Powered Web Applications, Business Management Software, School ERP Systems, Mobile Applications, E-Commerce Websites.
- SEO focus keyword: "custom software development company"

**AI & Automation**
- Services to list: AI Chatbots, WhatsApp Automation, Workflow Automation, Business Automation, Computer Vision, IoT Monitoring, AI Productivity Tools.
- SEO focus keyword: "business AI automation services"

**Digital Growth**
- Services to list: Digital Marketing, Social Media Management, Branding, Logo Design, Promotional Videos, Business Portfolio Websites, Online Business Solutions.
- SEO focus keyword: "digital branding and marketing agency"
- Note: Position as complementary to core tech offering, not a standalone marketing-agency pitch — keep enterprise-tech tone, avoid social-media-agency clichés (no bright gradient/emoji styling here despite topic).

**STEM Education**
- Services to list: Robotics Labs, STEM Programs, AI Learning, Arduino, Raspberry Pi, Python, ROS2, Project-Based Learning.
- SEO focus keyword: "robotics and STEM education programs for schools"
- Tone shift: Slightly warmer/more approachable imagery (classrooms, students, hands-on robotics) while retaining the same design system — this is the one page where photography can feel more human/energetic, but layout/typography stays consistent with the rest of the site.
- Distinct CTA: "Bring STEM to Your School" instead of generic "Book a Consultation."

### 7.3 Internal Linking Strategy

Each solution page links to: 2–3 relevant industry pages, 2–3 relevant project case studies, 1–2 relevant blog/guide articles, and the Solutions overview page (breadcrumb + "Explore other solutions" footer module).

---

## 8. Industry Pages

Template applies to: `/industries/education`, `/industries/startups`, `/industries/small-business`, `/industries/healthcare`, `/industries/retail`, `/industries/construction`.

### 8.1 Section Structure

1. **Hero** — Split layout, H1 pattern: "Technology Solutions for [Industry]", industry-specific supporting visual.
2. **Industry Challenges** — 3–4 pain points specific to this industry, written in the language that industry's decision-makers use (e.g., Healthcare: patient data security, appointment no-shows, admin overhead; Construction: project tracking, resource scheduling, safety compliance).
3. **How Nex.ai Solves Them** — Direct mapping of challenges → Nex.ai solutions/services (cross-reference relevant Solution pages).
4. **Relevant Services** — Curated subset of services from Solutions pages, filtered for this industry's relevance.
5. **Related Projects** — Case study cards for projects delivered in/adjacent to this industry (fallback: "similar industry" projects with a note, or a generic capability showcase if none yet).
6. **Testimonials** — Industry-specific quote if available, else general testimonial.
7. **FAQs** — Industry-specific questions (compliance, integration with existing systems, budget ranges).
8. **CTA** — "Talk to an Industry Specialist" or similar.

### 8.2 Per-Industry Notes

| Industry | Key Challenge Angle | Primary Cross-linked Solution |
|---|---|---|
| Education | Modernizing operations, ERP, STEM curriculum adoption | Software Dev (School ERP) + STEM Education |
| Startups | Speed to MVP, limited budget, scaling infra | Software Development, AI & Automation |
| Small Business | Manual processes, limited tech staff, affordability | AI & Automation, Digital Growth |
| Healthcare | Data security/compliance, patient management, automation of admin tasks | Software Development, AI & Automation |
| Retail | Inventory/e-commerce, customer engagement automation | Software Development (E-Commerce), AI & Automation (chatbots) |
| Construction | Project/resource tracking, IoT monitoring, safety | AI & Automation (IoT Monitoring), Software Development |

### 8.3 SEO Focus

Each industry page targets `"[industry] technology solutions"` / `"[industry] automation software"` style long-tail keywords (see §9.3 content clusters).

---

## 9. Projects (Case Studies)

### 9.1 Projects Overview Page (`/projects`)

- **Purpose:** Portfolio index proving delivery capability across pillars/industries.
- **Layout:** Filterable grid (filter by Solution type and/or Industry — client-side filter, no page reload). Each card: project thumbnail, client/industry tag, solution-type tag, 1-line result statement.
- **CTA per card:** "View Case Study →"

### 9.2 Individual Project Page Template (`/projects/[slug]`)

1. **Hero** — Full-bleed project cover image/screenshot, project name, client name/industry, 1-line outcome statement, tags (solution type, industry).
2. **Overview** — Quick-facts sidebar or top band: Client, Industry, Services Provided, Timeline, Tech Stack.
3. **Client Challenge** — The problem before Nex.ai's involvement.
4. **Solution** — What was built/delivered, framed around the challenge.
5. **Development Process** — Timeline of Discover → Design → Build → Launch (reuses Process component from §7.1).
6. **Technologies** — Tech stack logos/tags used.
7. **Screenshots** — Gallery/carousel of real product screenshots or environment photos (device-framed mockups for software/apps).
8. **Results** — Quantified outcomes where possible (metrics, animated counters); qualitative outcomes where metrics aren't available.
9. **Client Testimonial** — Direct quote from the client, photo/logo + name/title.
10. **Related Projects** — 2–3 other case studies (same industry or solution type).
11. **CTA** — "Start Your Project" band.

### 9.3 UX Notes

Case studies should read as premium editorial content — generous imagery, real screenshots over mockup templates where possible, minimal chrome so the work is the hero.

---

## 10. Resources (Blog / Guides / Case Studies / News)

### 10.1 Resources Hub (`/resources`)

Landing page aggregating all four content types with a featured-article hero band + category tabs (Blog / Guides / Case Studies / News) + search bar.

### 10.2 Content Architecture

| Type | Purpose | URL Pattern |
|---|---|---|
| Blog | SEO/thought-leadership articles | `/resources/blog/[slug]` |
| Guides | Long-form, evergreen how-to/educational content (higher SEO value, gated optionally for lead-gen) | `/resources/guides/[slug]` |
| Case Studies | Editorial-style versions of Project pages, written more narratively for SEO discovery | `/resources/case-studies/[slug]` |
| News | Company announcements, press, partnerships | `/resources/news/[slug]` |

### 10.3 Taxonomy

- **Categories:** AI & Automation, Software Development, Digital Growth, STEM Education, Company News (mirrors Solution pillars for internal-linking symmetry).
- **Tags:** Free-form, granular (e.g., "chatbots," "school-erp," "computer-vision") — used for related-content surfacing, not primary nav.
- **Author Pages:** `/resources/authors/[author-slug]` — name, bio, photo, social links, list of authored articles (supports E-E-A-T for SEO).

### 10.4 Article Page Template

Hero (title, category tag, author + date + read time, cover image) → Table of Contents (sticky sidebar, desktop only, for articles >800 words) → Article body (rich text, pull quotes, inline images/diagrams) → Author bio card → Related Articles (3 cards, same category) → Newsletter signup inline block → Comments (optional, phase 2).

### 10.5 Features

- **Search:** Site-wide, weighted toward Resources content, instant/client-side for speed.
- **Featured Articles:** Manually pinned or most-engaged, surfaced on hub + homepage.
- **Related Articles:** Same-category + shared-tag scoring.
- **Newsletter:** Single-field email capture, appears in hub sidebar, article footer, and site footer.

### 10.6 SEO Focus

This section is the primary long-tail keyword capture engine. Plan for content clusters (see §11.4) with guides as pillar content and blog posts as supporting cluster content, internally linked.

---

## 11. SEO Strategy

### 11.1 Primary Keywords

- AI automation company
- Custom software development company
- Business automation solutions
- AI chatbot development
- Digital transformation services
- Robotics and STEM education programs

### 11.2 Secondary Keywords

- Workflow automation for small business
- School ERP software
- AI-powered web application development
- WhatsApp business automation
- Computer vision solutions
- IoT monitoring systems
- STEM programs for schools

### 11.3 Long-Tail Keywords (examples — expand per content cluster)

- "how to automate business workflows with AI"
- "custom ERP software for schools"
- "AI chatbot for small business customer service"
- "robotics lab setup for schools"
- "affordable AI automation for startups"
- "best software development company for startups [region]"

### 11.4 Content Clusters (Pillar → Cluster model)

| Pillar Page | Supporting Cluster Content |
|---|---|
| AI & Automation (solution) | Guides: "AI Automation 101 for Business Owners"; Blog: chatbot use cases, workflow automation tutorials, computer vision applications |
| Software Development (solution) | Guides: "How to Choose a Software Development Partner"; Blog: ERP implementation tips, mobile app dev process, e-commerce platform comparisons |
| Digital Growth (solution) | Blog: branding fundamentals, social media strategy for SMBs |
| STEM Education (solution) | Guides: "Setting Up a School Robotics Lab"; Blog: Arduino/Raspberry Pi project ideas, ROS2 intro content |
| Industry pages (x6) | Case studies + blog posts tagged per industry, cross-linked from each industry page |

### 11.5 Internal Linking Strategy

- Every Solution page links to ≥2 industry pages, ≥2 project case studies, ≥1 guide/blog post.
- Every Industry page links back to relevant Solution pages and related projects.
- Every Blog/Guide article links to ≥1 relevant Solution or Industry page (contextual, in-body, not just footer).
- Homepage links to top-level Solutions, Industries, and 3 featured Projects/Resources.
- Use descriptive anchor text (not "click here") matching target keyword phrasing naturally.

### 11.6 URL Structure

Flat, descriptive, hyphenated, lowercase — matches sitemap in §3. No unnecessary nesting beyond 2 levels (e.g., `/solutions/ai-automation`, not `/solutions/technology/ai-automation`).

### 11.7 Metadata Recommendations

- **Title tags:** `[Page Topic] | Nex.ai` for interior pages; homepage uses full value-prop title (see §6.3). Keep ≤60 characters.
- **Meta descriptions:** 150–160 characters, action-oriented, include primary keyword + CTA implication.
- **Open Graph / Twitter Cards:** Unique OG image per page type (branded template for blog/case studies with title overlay).
- **Canonical tags:** Self-referencing on all pages; paginated resource lists use `rel=next/prev` or canonical-to-page-1 depending on final pagination approach.

### 11.8 Schema Markup Suggestions

- `Organization` (sitewide, in root layout)
- `WebSite` + `SearchAction` (homepage)
- `Service` schema on each Solution page
- `Article`/`BlogPosting` schema on Blog/Guides/News content
- `CaseStudy`-appropriate structured data via `Article` + `Review`/`AggregateRating` if testimonials include ratings
- `BreadcrumbList` on all interior pages
- `FAQPage` schema on any page with an FAQ accordion (Solutions, Industries)
- `LocalBusiness` on Contact page (if physical location/consultation booking applies)

### 11.9 Image SEO

- Descriptive, hyphenated filenames (`ai-automation-workflow-diagram.webp`, not `IMG_2031.jpg`)
- Mandatory descriptive `alt` text on every image (accessibility + SEO dual purpose)
- Serve via `next/image` (or framework equivalent) with responsive `srcset`, WebP/AVIF format, explicit width/height to prevent layout shift

---

## 12. About Page

### 12.1 Section Structure

1. **Hero** — H1 ("Building the Technology Behind Tomorrow's Businesses" or similar), brief intro line.
2. **Story** — Founding narrative, why Nex.ai exists (bridge tech + real-world application, per Mission statement).
3. **Mission & Vision** — Pulled directly from Brand doc, presented as two side-by-side statement blocks.
4. **Timeline** — Animated horizontal/vertical timeline of key milestones (founding, first major project, STEM program launch, etc.) — placeholder milestones until real dates provided.
5. **Values** — 3–5 value cards (icon + short statement) — e.g., Practical Innovation, Accessibility, Integrity, Craftsmanship.
6. **Team** — Grid of team member cards (photo, name, role, optional LinkedIn link). Flag: needs real team data/photos before launch.
7. **Careers** — Brief teaser band ("Join Our Team") linking to open roles or a general expression-of-interest form if no formal careers page/ATS yet.
8. **CTA** — "Work With Us" / "Get in Touch" closing band.

### 12.2 SEO Focus

Target: brand + trust queries ("Nex.ai company," "who is Nex.ai"), supports `Organization` and `AboutPage` schema.

---

## 13. Contact Page

### 13.1 Section Structure

1. **Hero** — Simple page-title hero: "Let's Build Something Together" + short supporting line.
2. **Contact Form** — Fields: Name, Email, Phone (optional), Company (optional), Interest (dropdown: Software Development / AI & Automation / Digital Growth / STEM Education / Other), Message. Client + server-side validation, clear success/error states, spam protection (honeypot or CAPTCHA-equivalent).
3. **Consultation Booking** — Embedded scheduling widget (e.g., Cal.com/Calendly-equivalent) as an alternative to the form for users who want to skip straight to a call.
4. **FAQ** — 4–6 common pre-contact questions (response time, pricing approach, project minimums).
5. **Location** — Address/region served (even if remote-first, clarify service area).
6. **Map** — Embedded map only if a physical office exists; otherwise omit or replace with a "Where We Work" service-area graphic.
7. **Business Hours** — Simple text block, timezone-explicit.

### 13.2 UX Notes

Form and booking widget should be presented as two clear, equally-weighted paths (not form-buried-below-fold) — some visitors prefer async form, others want to book a call directly.

### 13.3 SEO Focus

`LocalBusiness` schema if applicable; target "contact [industry/service] company" long-tail variants indirectly via internal linking, not primary keyword focus (this page converts, doesn't rank).

---

## 14. Legal Pages

### 14.1 Privacy Policy (`/privacy-policy`)

Standard structure: Data Collected, How Data Is Used, Cookies, Third-Party Services, Data Retention, User Rights, Contact for Privacy Concerns. Reference legal entity **Nex.ai Solutions LLP**. Should be reviewed by legal counsel before launch — this plan specifies structure only, not final legal language.

### 14.2 Terms (`/terms`)

Standard structure: Acceptance of Terms, Use of Website, Intellectual Property, Service Terms (if applicable to booked consultations), Limitation of Liability, Governing Law, Changes to Terms, Contact. Same legal-review caveat applies.

### 14.3 Design Treatment

Simple, single-column, typography-focused layout (no marketing chrome) — prioritize readability: body-text width capped ~720px, generous line-height, sticky in-page table of contents for navigation.

---

## 15. Accessibility

- **WCAG target:** 2.1 AA minimum across all pages.
- **Contrast:** All text meets 4.5:1 (body) / 3:1 (large text ≥24px) against its background. Verify `--color-primary` (#DF1F4F) on white passes for large text/UI elements only — use `--color-dark` for small body text, never red-on-white for small text.
- **Keyboard navigation:** All interactive elements (nav, dropdowns, accordions, forms, carousels/testimonial sliders) fully operable via keyboard; visible focus states required (see below).
- **Focus states:** 2px accent-colored outline with 2px offset on all focusable elements — never `outline: none` without a replacement.
- **Semantic HTML:** Proper heading hierarchy (single H1 per page), `<nav>`, `<main>`, `<footer>` landmarks, `<button>` vs `<a>` used correctly (actions vs navigation).
- **Screen reader support:** Descriptive `alt` text, `aria-label` on icon-only buttons, `aria-expanded`/`aria-controls` on accordions and mega-menus, live-region announcements for form submission success/error states.
- **Motion sensitivity:** All decorative animation respects `prefers-reduced-motion` (see §5).

---

## 16. Performance

- **Core Web Vitals targets:** LCP < 2.5s, CLS < 0.1, INP < 200ms.
- **Images:** Modern formats (WebP/AVIF), responsive `srcset`, lazy-load below-the-fold images, explicit dimensions to prevent CLS, priority-load only the LCP hero image.
- **Fonts:** Self-host or use `font-display: swap`, subset to used character sets, limit to 2 font families (display+body from same family per §4.3, plus mono for code).
- **Lazy loading:** Defer non-critical below-fold sections' JS (testimonial carousels, embedded booking widgets, map embeds) until in-viewport or on interaction.
- **Code splitting:** Route-based splitting so Solution/Industry/Project pages don't load unused JS from unrelated sections.
- **Third-party scripts:** Load analytics/scheduling-widget scripts async/deferred; avoid blocking render.
- **SEO performance:** Server-render (or statically generate) all content pages for crawlability and fast TTFB; avoid client-only rendering for primary content.
- **Accessibility performance:** Ensure animations/interactions don't introduce input delay — debounce scroll-triggered animation observers.

---

## 17. Content Hierarchy Principles (sitewide)

1. **Outcome before feature.** Every headline leads with the business result, not the technology name.
2. **One primary CTA per section.** Avoid competing calls-to-action within the same viewport.
3. **Progressive disclosure.** Surface-level value prop first (hero/cards), detail on demand (accordions, "learn more" links, dedicated pages) — don't front-load walls of text.
4. **Consistent proof placement.** Every solution/industry page reaches a proof point (stat, testimonial, or case study) within the first 2–3 scrolls.
5. **Every page ends with a next step.** No page terminates without a CTA or related-content links.

---

## 18. Future Scalability Recommendations

1. **Multi-region/localization readiness:** Structure copy and URL patterns so a locale prefix (`/en/`, `/[region]/`) could be introduced later without a full IA rebuild.
2. **CMS-driven content:** Projects, Resources (Blog/Guides/Case Studies/News), and Testimonials should be modeled as structured content (headless CMS or equivalent) from day one — not hardcoded — so non-technical team members can publish without developer involvement.
3. **Design tokens as single source of truth:** Implement colors/spacing/typography (§4) as centralized design tokens (CSS variables or Tailwind theme config) so rebrand or dark-mode rollout later touches one file, not every component.
4. **Dark mode:** Design system's dark-surface sections (§4.2) already establish a dark palette — full sitewide dark mode is a plausible fast-follow if desired; keep contrast ratios validated in both modes.
5. **Gated content/lead magnets:** Guides architecture (§10.2) supports future gating (email-required downloads) for lead-gen without restructuring URLs.
6. **Careers/ATS integration:** About page's Careers section (§12.1) should be built to swap a static teaser for a live job-listing integration without layout changes.
7. **Internationalized STEM/B2B split:** If STEM Education grows into its own audience segment, the IA supports spinning it into a more prominent standalone section (or subdomain) later without breaking the Solutions structure, since it's already modeled as a peer pillar.
8. **Testimonial/logo growth:** "Trusted By" and testimonial components should be built as data-driven lists (not hardcoded per-item markup) so adding new clients is a content update, not a code change.
9. **Analytics/experimentation hooks:** Bake in event tracking on all CTAs and form submissions from launch so future A/B testing (headline variants, CTA copy) has baseline data immediately.

---

## 19. Open Items / Assumptions Requiring Client Input

Flagged throughout this document — consolidated here for visibility before development begins:

- Real client logos/testimonials for "Trusted By" and testimonial sections (placeholders assumed until provided).
- Real project case study content (client names, metrics, screenshots) for Featured Projects and `/projects`.
- Team member names/photos/bios for About page.
- Company founding date and real milestones for About page timeline.
- Final legal language for Privacy Policy and Terms (structure only provided here).
- Physical office address / service area confirmation for Contact page (determines whether a map embed is included).
- Consultation booking tool selection (Cal.com, Calendly, custom).
- Confirmed real statistics for "Why Choose Nex.ai" counters (projects delivered, years experience, satisfaction %).

---

*End of website-plan.md — ready for use as the master blueprint for development.*
