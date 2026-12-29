# CyberAI portfolio 2.2 review

**28 December 2026** · Local working tree on `feature/cyberai-portfolio-v2` · Baseline `a62dbc4`. No push, merge, publication or deployment.

[Desktop](./_review/home-1440.png) · [Tablet](./_review/home-768.png) · [Mobile](./_review/home-390.png) · [Project cards](./_review/projects-1440.png) · [Conference feature](./_review/talks-1440.png)

## Assessment and design

The original root HTML page, one loaded stylesheet and vanilla script already suited Pages. The checkout had no README, build configuration or deployment workflow. The older slideshow stylesheet, TTFs and original images remain in the tree. The public site previously showed two simultaneous current TryHackMe titles, repeated profile information, English book titles and generic conference badges. The narrow sticky navigation occupied multiple rows, the terminal depended on timed output and the timeline buttons had no expanded state. The old Scholar link was a search. CvLAC used an obsolete domain and two paper links used HTTP.

The redesign retains the terminal, green and cyan palette and original photo. A static Matrix field and SVG contours replace the continuous canvas loop. The profile commands reveal factual text. A short cursor blink respects reduced motion. Local fonts separate headings, body copy and technical labels. Four research questions lead into relevant projects. Independent services and the three contact paths use email and LinkedIn. No contact information is collected by the site.

All primary content ships in HTML. Without JavaScript, the nav is visible, filters are hidden, all results are shown and native disclosures still work. The earlier profile, ops, recommendations, contact, projects, research and top fragments remain. The publication list now has its own section. The archive includes all original project subjects and artwork, with the historical ORION chatbot separated from Orion. Six peer recommendations stay in About, separate from services. JSON-LD covers one person, three books, 13 scholarly articles and six independent services. The thesis remains visible with a university project reference.

## Evidence and scope

- The owner supplied the current title and positioning. Earlier employers, dates, recommendations and community milestones come from the previous site. The [public GitHub profile](https://github.com/urcuqui) confirms the email, direct Scholar ID and social links. [CvLAC](https://scienti.minciencias.gov.co/cvlac/visualizador/generarCurriculoCv.do?cod_rh=0001476735) lists the speaker roles and cities for BSides Colombia 2019 and IEEE COLCOM 2016.
- [DEF CON 34 Demo Labs](https://defcon.org/html/defcon-34/dc-34-demolabs.html#content_66492) lists Andrea Brosio and Arun Nair and confirms both session times, room, duration and track. The supplied .net host failed TLS hostname validation. The .org programme has the same entry ID. [Christian’s advance announcement](https://www.linkedin.com/posts/christianurcuqui_defcon-cybersecurity-ai-activity-7491255623804817409-iA_s) and [post-event recap and photo](https://www.linkedin.com/posts/christianurcuqui_defcon34-defcon-cybersecurity-activity-7492580612680200193-HVnu) support the live co-presentation with Andrea. The site distinguishes these sources and does not assign individual time slots or speculate about the roster.
- The [Ekoparty agenda](https://ekoparty.org/agenda/) separates the AI Resilience Hub talk and Red Team Space workshop. [Christian’s award record](https://co.linkedin.com/in/christianurcuqui) and GitHub profile document Best Talk. The site links the [recording](https://www.youtube.com/watch?v=0HqIlOlw-lE), [workshop materials](https://github.com/urcuqui/Workshops/tree/main/ekoparty%202025), [2021 Icesi announcement](https://www.icesi.edu.co/6728-icesistas-presente-en-la-ekoparty-2021/), [PyCon Colombia programme](https://2026.pycon.co/speakers/christian-urcuqui/) and [DragonJAR recording](https://www.youtube.com/watch?v=PkyxD1Hr2s4).
- Editorial Universidad Icesi supplies the Spanish titles, edition years, contents, contributor credits and cover images for [2018](https://www.icesi.edu.co/editorial/ciberseguridad/), [2022](https://www.icesi.edu.co/editorial/ciberseguridad-datos/) and [2023](https://www.icesi.edu.co/editorial/ciberseguridad-datos-caos/). The later volumes credit Urcuqui and Navarro as coordinators. Their shared [research repository](https://github.com/i2tResearch/Ciberseguridad_web) includes work on malicious sites, malware and cryptojacking. The third book links to [PyCon’s recording](https://www.youtube.com/watch?v=h9_bHihzJwo).
- Twelve journal or proceedings titles and years were checked against DOI metadata. The website-defacement DOI pointed to an HTTP destination, so the visible link goes to the [HTTPS article](https://www.icesi.edu.co/revistas/index.php/sistemas_telematica/en/article/view/2442). [CEUR volume 1950](https://ceur-ws.org/Vol-1950/) confirms paper 4. [Icesi’s 7Vit description](https://www.icesi.edu.co/i2t/teleco/grupo-biomedica/44-uncategorised/74-pdaily.html) connects Christian to the Parkinson monitoring project.

### Academic selection · 29 December 2026

Reviewed 54 records on [Christian’s Google Scholar profile](https://scholar.google.com/citations?user=q6dRgYIAAAAJ). Added eight papers after matching authors, titles, years and venues against Crossref records. The list excludes duplicate entries, datasets, books and talks without a verified paper. It retains the original five papers and thesis. The `#academic-work` link goes directly to the filters.

- Web security and malware now include [front-end vulnerability detection](https://doi.org/10.1109/colcom59909.2023.10334269), [Android malware features](https://doi.org/10.1109/colcomcon.2018.8466715) and [Antidefacement](https://doi.org/10.18046/syt.v14i39.2341).
- Responsible AI groups [fairness in generative crime prediction](https://doi.org/10.1109/besc51023.2020.9348315) and [model interpretation](https://doi.org/10.1007/978-3-030-93420-0_27). Springer cites the latter as CIARP 2021 and lists January 2022 as its online release. It appears once under 2021.
- Health adds [depth-camera gait analysis](https://doi.org/10.3389/fnhum.2022.826376), [LSTM and convolution networks](https://doi.org/10.1109/colcomcon.2019.8809160) and [machine learning for Parkinson’s research](https://doi.org/10.1109/skg.2018.00029).

Verified chronological order, unique links and agreement between visible titles and JSON-LD. Reviewed [desktop](./_review/academic-1440.png), [tablet](./_review/academic-768.png) and [mobile](./_review/academic-390.png) captures.

### Project decisions

Reviewed public repository documentation, file trees and available artwork. This was a portfolio content check. No third-party project code or security experiments were run.

| Repository | Basis for inclusion |
| --- | --- |
| [CTF-Phantom](https://github.com/urcuqui/CTF-Phantom) | Study protocols and research studio. Active research with no established efficacy claim. The cover adapts the repository’s [phantom mark](https://github.com/urcuqui/CTF-Phantom/blob/main/docs/images/brand/phantom-mark.svg). |
| [weaponAIzer](https://github.com/urcuqui/weaponAIzer) | Multi-agent workflows, defensive reports, patch comparisons and Docker integration tests. Connected to the DEF CON recap. |
| [AgentBreak](https://github.com/urcuqui/AgentBreak) | Isolated teaching lab, replay documentation and tests for agents using tools. |
| [MCP-SHIELD](https://github.com/urcuqui/MCP-SHIELD) | Policy controls and tests for trust, permissions and tool interactions. |
| [Orion](https://github.com/urcuqui/Orion) | Assessment, evidence and retesting modules. The chatbot remains in the archive. |
| [GhostfaceFuzzer](https://github.com/urcuqui/GhostfaceFuzzer) | Public app supports message classification, encoded inputs and load metrics. Broad image-classifier and automated jailbreak claims were left out of the featured card. |
| [CyberAI Observatory](https://github.com/urcuqui/cyberai-observatory) | Monitoring and research views. The [radar screenshot](https://github.com/urcuqui/cyberai-observatory/blob/main/docs/screenshots/radar.png) is identified as demo data. No assertion of a live monitoring service. |
| [MLBreak](https://github.com/urcuqui/MLBreak) and [PrivacyML-Lab](https://github.com/urcuqui/PrivacyML-Lab) | Public regression labs and interactive privacy simulations support the education filter. |

The remaining covers are original SVG illustrations. Project GIFs and text-heavy interface captures were unsuitable at card size. GitHub and Scholar marks use [Simple Icons](https://github.com/simple-icons/simple-icons) paths. Fontsource Latin WOFF2 files are self-hosted with their OFL notices.

## Validation

| Check | Actual result |
| --- | --- |
| Source | HTML Validate 11.30.0, Node syntax check, CSS Tree 3.2.1 parsing, XML parsing of the sitemap and SVG files, and Git whitespace checks passed. The page’s JSON-LD parsed with 23 entries. |
| Browser | Playwright 1.66.1 with installed Chrome 159.0.8154.113 on macOS at 1440 × 1000, 768 × 1024 and 390 × 844. All three passed with scripting enabled and disabled. |
| Navigation | Skip link, visible keyboard focus, mobile menu open, Tab, Escape, focus return, section navigation and internal link destinations passed. Additional navigation checks followed all eight primary links at six widths. |
| Content | All five project filters and five publication filters returned expected counts. Links reveal filtered projects. All three terminal commands, native disclosures, nine archive entries, six service categories, six recommendations and three email subjects passed. No messages were sent. |
| Assets and layout | All 27 image elements decoded, including expanded archive items. No horizontal page overflow at the three capture sizes or 15 additional widths from 320 to 1920. Reviewed the eight screenshots and additional phone and tablet section views. Adjusted portrait edges and framing of the presenters. |
| Accessibility | axe-core 4.14.1 returned zero violations in six scans covering default and fully expanded states at each capture size. Reduced motion disabled animations. The initial book-link name mismatch was fixed and retested. |
| Network | No page errors, failed local requests, third-party runtime loads or console errors in the checks. Local HTTP preview returned 200. |
| External links | Followed redirects on 45 unique HTTPS links. 34 returned 200, six IEEE links returned 202, LinkedIn returned 999, Medium, ORCID and ResearchGate returned 403, and TryHackMe returned 429. No 404s among the links included. All six IEEE DOIs led to Xplore document URLs, but the automated browser could not load the articles. Xplore reported an unusual traffic restriction on the checked COLCOM 2023 page. DOI metadata was verified independently via Crossref. Automated responses do not establish account ownership or user access. |

The site loads same-origin fonts, images, CSS and JS. It has no HTML injection sinks, third-party runtime scripts, credentials or analytics. The fragment lookup uses element IDs and updates prewritten panels. External links open in the same tab. The HTML sets a restrictive meta CSP and referrer policy. No HTTP headers were configured. Controls such as CSP frame-ancestors require a server response header. Pages publishing settings and live headers were left untouched.

## Manual review before publication

- Check the five automated access restrictions and IEEE landing pages in a regular browser. Check permission to reuse the event photo, publisher artwork and existing peer quotes.
- Confirm the precise TryHackMe title history and transition dates if separate entries are wanted. Earlier titles are grouped as past responsibilities. Confirm the inherited 40+ event count and the thesis year and English title against the original records.
- No verified public repository was found at the expected Hack the Planet path. The public profile signature remains. No exact DragonJAR session date or location, standalone slides, or more specific participation details for InfoSec Jupyterthon and Code Your Future were added.
- Browser checks used desktop Chrome viewport emulation. Physical devices, Safari, Firefox, screen readers, production Pages behaviour and search-engine indexing remain untested. Automated checks cannot establish complete accessibility conformance.

## Files

- Updated `index.html`, `css/index.css`, `js/nav.js`.
- Added `README.md`, `REVIEW.md`, `robots.txt`, `sitemap.xml`.
- Added `fonts/{inter,space-grotesk,ibm-plex-mono}.woff2` and corresponding `-LICENSE.txt` files.
- Added `images/{field,arrow,agents,llm,ml,mcp}.svg` and `images/defcon-34.webp`.
- Added `images/projects/{phantom,weapon,break,shield,orion,fuzzer,mlbreak,privacy}.svg` and `images/projects/observatory.webp`.
- Added `images/books/{ciberseguridad,ciberseguridad-datos,ciberseguridad-datos-caos}.webp` and `images/archive/project-{enterprise-ai,mcp-agents,open-notebooks,spamshield-ai}.webp`.
- Added `_review/check.cjs`, `_review/academic-{1440,768,390}.png`, `_review/home-{1440,768,390}.png`, `_review/projects-1440.png`, `_review/talks-1440.png`. These are local review material. The page never loads them.
