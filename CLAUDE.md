# Jonathan Akabuike — Portfolio Website

This file is the build brief for this project. Any Claude Code session opened in
this folder should read this file first — it contains everything needed to build
the site without re-asking the candidate for basic facts.

## Who this is for

Jonathan Oluchi Akabuike — Computer Engineering Technology graduate, Humber
College (Advanced Diploma, April 2026). Based in Mississauga, ON (Greater
Toronto Area). Actively applying to entry-level/new-grad Software
Developer/Engineer roles in Canada. This site is a job-search asset: recruiters
and hiring managers are the primary audience.

**Contact / identity facts (do not invent alternates):**
- Email: Jonathanoluchi000@gmail.com
- Phone: +1 437 566 3804
- LinkedIn: linkedin.com/in/jonathan-akabuike-591a7b2a4
- GitHub: github.com/JonathanAkabuike0573
- Location: Mississauga, ON
- Education: Humber College, Computer Engineering Technology (Advanced Diploma), Toronto, ON — April 2026

## Status

Visual design is planned and mocked up in Figma (see below). Content and layout
are settled. **Not yet built as code.** Expect corrections/adjustments to the
design as the user reviews the Figma file — check with the user before assuming
the mockup below is final.

## Design reference

Figma file (source of truth for layout/spacing/visual detail):
https://www.figma.com/design/AmtIqkUEY8H7AtLqIyWyfg

File key: `AmtIqkUEY8H7AtLqIyWyfg` (Figma MCP tools can read this directly if
connected and not rate-limited — see Known Limits below).

**Style direction:** clean & minimal, generous whitespace, one accent color,
smooth scroll/hover transitions (user explicitly asked for "nice transitions").
Avoid gimmicky UI (no skill progress bars, no busy gradients).

### Design tokens (extracted from the Figma build)

| Token | Value | Use |
|---|---|---|
| Accent | `#2954E4` (rgb 41,84,228) | Links, buttons, eyebrow labels, stat numbers |
| Ink (primary text) | `#111116` | Headings, body copy |
| Gray (secondary text) | `#6B7280` | Subtext, descriptions, dates |
| Off-white section bg | `#F9FAFC` | Alternating section backgrounds (About, Skills) |
| White section bg | `#FFFFFF` | Hero, Projects, Contact |
| Chip/tag background | `#F1F2F6` | Skill chips, project tech tags (tags use accent-tinted `#E9EDFC` bg + accent text) |
| Border/divider | `#E5E7ED` | 1px dividers between project cards |
| Font | Inter (Regular/Medium/Semi Bold/Bold) | All text |
| Desktop canvas width | 1440px | Figma frame width — translate to a responsive max-width layout, don't hardcode |
| Content max-width | 900–1000px centered | Hero content 800px, About/Skills 900px, Projects 1000px, Contact 700px |

### Page structure (single-page scroll, sticky nav)

1. **Nav** (sticky, 88px tall, space-between): logo/name left, links right (About, Projects, Skills, Contact). Should highlight the active section on scroll.
2. **Hero**: eyebrow "COMPUTER ENGINEERING TECHNOLOGY GRAD" → headline "Building full-stack and distributed systems." → subtext → 3 buttons (View Projects filled, GitHub outline, Resume outline).
3. **About** (off-white bg): eyebrow "ABOUT" → paragraph → 3-stat row (5 Shipped Projects / 4 Languages / 2026 Grad Year). Stats can count up on scroll-into-view as a nice-to-have animation.
4. **Projects** (white bg): eyebrow "SELECTED WORK" → 5 cards stacked vertically (not a grid), separated by 1px dividers. Each card: title + date (space-between row), tech tag row, description paragraph, "View on GitHub →" link. Cards should fade/slide in on scroll, one at a time, not all at once.
5. **Skills** (off-white bg): eyebrow "SKILLS" → 4 groups (Languages, Distributed & Cloud, Frontend & Mobile, Testing & Delivery), each with a label and a row of wrapped tag chips.
6. **Contact** (white bg): eyebrow "CONTACT" → headline "Let's build something." → subtext → 4 buttons (Download Resume filled, Email Me, LinkedIn, GitHub) → footer copyright line.

### Exact copy (use verbatim unless the user asks to change it)

**Hero**
- Eyebrow: `COMPUTER ENGINEERING TECHNOLOGY GRAD`
- Headline: `Building full-stack and distributed systems.`
- Subtext: `Toronto-based new grad shipping production apps across React, Firebase, Python, and Android — from cloud pipelines to full-stack platforms.`

**About**
> I'm a Computer Engineering Technology graduate from Humber College (April 2026), based in Toronto. I like building things that ship rather than stopping at prototypes — from a distributed sensor pipeline streaming live data through Google Cloud, to a production e-commerce platform with real customers. Comfortable moving across mobile clients, backend services, and cloud data layers, with a foundation in data structures, algorithms, and object-oriented design.

**Contact**
- Headline: `Let's build something.`
- Subtext: `Open to new grad software roles — happy to talk about any of the projects above.`
- Footer: `© 2026 Jonathan Oluchi Akabuike · Toronto, ON`

## Projects — full content and links

Use this exact order (most production/distributed-systems-heavy first):

### 1. Smart Space Tech
- Date: Jan 2026 – Apr 2026
- Tags: Python, Kotlin, Google Cloud, Firebase
- GitHub: https://github.com/jacobokyere4517/SmartSpaceDevice (collaborative repo under the PrototypeZone org — confirmed legitimate via the candidate's own GitHub dashboard, NOT a mistake)
- Description: "A distributed sensor pipeline: Python backend scripts read live I2C sensor data and write structured payloads to Firestore via a Google Cloud service account, while a Kotlin Android client subscribes with real-time listeners — achieving 2 to 5 second end-to-end latency across the pipeline."

### 2. LogosArchive
- Date: Feb 2026 – May 2026
- Tags: Node.js/Express, Firebase Firestore, React, RBAC
- Live site: https://logosarchive.online/
- GitHub: https://github.com/JonathanAkabuike0573/LogosArchives (confirmed via local repo remote — note the "s" at the end, `LogosArchives` not `LogosArchive`)
- Description: "A production full-stack platform with a Node.js/Express REST API backend and Firebase Firestore as the data layer. Implemented two-tier role-based access control at both the middleware and security-rules layers, and closed a privilege escalation vulnerability affecting both surfaces."

### 3. Muna Collection
- Date: 2026
- Tags: React 19, Vite, Firebase Hosting
- Live site: https://munacollection.web.app
- GitHub: https://github.com/JonathanAkabuike0573/muna-collection (confirmed via local repo remote)
- Description: "A full-stack e-commerce platform live in production, using Firestore real-time listeners to push product and inventory updates to every connected client instantly. Includes a fully custom admin panel with a live dashboard and a 6-stage order pipeline."

### 4. ESki
- Date: "Real-Time Systems course · Solo"
- Tags: C++, FreeRTOS, Embedded (RP2040)
- GitHub: https://github.com/JonathanAkabuike0573/ESki (confirmed live — includes README and a real photo of the custom board at `eski-board.png` in the repo root; use that image in the card instead of a placeholder)
- Description: "A FreeRTOS electric scooter simulator running on a custom RP2040-based board, with ten concurrent tasks coordinated through mutexes, counting semaphores, and single-item overwrite mailboxes, plus an ISR-driven autopilot save/replay feature."

### 5. LIFE Environmental Solutions
- Date: Sep 2025 – Dec 2025
- Tags: Java, Android SDK, MVVM, Espresso/JUnit
- GitHub: https://github.com/JonathanAkabuike0573/LIFE_EnvironmentalSolutions
- Description: "A 10+ fragment Java Android client with MVVM architecture, binding Firebase Realtime Database listeners to UI state for live dashboard updates. Backed by a full Espresso and JUnit regression suite that caught defects at every sprint milestone before Play Store release."

## Skills (grouped, matches resume language)

- **Languages**: Java, Kotlin, Python, JavaScript/TypeScript, SQL, C/C++
- **Distributed & Cloud**: Firebase Firestore, Event-Driven Architecture, Google Cloud, REST APIs
- **Frontend & Mobile**: React, Android SDK, Node.js/Express
- **Testing & Delivery**: Espresso, JUnit, Agile/Scrum, Git/GitHub

## Open decisions (ask the user, don't guess)

1. **Tech stack**: user leaned toward "React site (Recommended)" during planning but never explicitly confirmed over static HTML. Default to Vite + React unless told otherwise. Styling approach (Tailwind vs. plain CSS with the tokens above) is not yet decided — Tailwind is a reasonable default since it maps cleanly to the token table.
2. **Hosting**: not decided (GitHub Pages vs. Vercel vs. other). GitHub Pages is the free/simple default given the candidate already uses GitHub for all project repos.
3. **Resume download target**: which resume file the "Download Resume" button should serve is unresolved. The candidate has dozens of role-tailored resumes (see "Other context" below) — for a portfolio site he likely wants one general-purpose resume, not a role-specific one. Ask him which, or suggest building a new "general" resume for this purpose.
4. ~~LogosArchive / Muna Collection GitHub links~~ — **resolved.** Both repos are confirmed (see links above), found via git remotes in the local project folders sitting alongside this one (`../LogosArchive`, and `muna-collection` nested inside `../SmartSpaceDevice`).
5. **ESki attribution line** ("Built solo by Jonathan Oluchi Akabuike for a Real-Time Systems course") lives in the ESki README on GitHub — mirror that framing if the portfolio card expands into a full case-study page later.

## Known limits — Figma MCP access

The connected Figma account (`schoolhumber@gmail.com`) has a **View seat on a
Starter-tier team plan** ("Humber School's team"). Per Figma's own rate-limit
table, that combination is capped at **20 read-tool calls per month** total
(`get_screenshot`, `get_metadata`, `use_figma` reads, etc. all count against
this). `create_new_file`, `whoami`, and `add_code_connect_map` are exempt and
don't count.

This budget was mostly or fully consumed building the initial mockup in one
session. Practical implications for whoever picks this up next:

- Don't assume you can freely `get_screenshot`/`use_figma` against this file —
  check remaining budget expectations with the user first, or batch reads
  carefully (inspect once, make several edits, screenshot once).
- To get more headroom: upgrade to a Full/Dev seat on a Pro, Organization, or
  Enterprise plan (200–600 calls/day depending on tier), or wait for the
  monthly reset.
- Source: https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/

## Known cosmetic bug in the current Figma mockup

A default white fill was left on a couple of inner wrapper frames (at minimum,
the stat row in the About section) that should be transparent so the
off-white section background shows through cleanly. This was mid-fix when the
Figma rate limit was hit. Low priority — purely cosmetic, only visible in the
Figma file itself, and won't carry over into hand-written code (the token
table above already specifies the correct backgrounds).

## Local project source (sibling folders)

This project folder lives inside `C:\Users\jonat\OneDrive\Desktop\jacobupdate`,
alongside the actual source code for two of the five portfolio projects:

- `../LogosArchive/` — the real LogosArchive codebase (Node/Express + React), git remote confirmed as `github.com/JonathanAkabuike0573/LogosArchives`.
- `../SmartSpaceDevice/` — a workspace folder that itself contains nested project folders: `muna-collection/` (git remote confirmed as `github.com/JonathanAkabuike0573/muna-collection`), `SmartSpaceDevice/` (the Android/Kotlin client, no git remote set up locally — the real repo lives under a collaborator's account, see the Smart Space Tech entry above), and a duplicate/older `LogosArchive/` copy without git history.

If a project card needs a real screenshot instead of a description-only card,
these local folders are the fastest way to get one (run the dev server, or
grab an existing build/dist output) rather than re-describing the UI from
memory.

## Other context available (not copied in full here)

The candidate has an extensive job-search history in a separate Cowork
session/folder ("Job Application"), including ~40+ role-tailored resumes, a
docx build pipeline (python-docx scripts tightening margins/spacing to fit one
page), and verified GitHub links for every project above. If something in this
brief seems incomplete or you need the exact resume wording for a project
bullet, check that folder before asking the user to re-explain something
they've already described once.
