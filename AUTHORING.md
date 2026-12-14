# Authoring notes · Data, Decoded

Working notes for writing and extending this handbook. Keep every phase consistent with these rules.

## Title

**Data, Decoded** — *The Practical Data Fundamentals Handbook: from "what is data?" to DP-900 and beyond.*
Brand mark: `DD`. Author line: "Written by Raushan Ranjan (MCT)".

## Who it is for

Anyone who wants to understand data, whatever brought them here: curiosity, a new role, an exam, an app to build or a team to lead. Write for goals, not demographics: never frame a page as "for students" or "for professionals" (except a student-only offer such as Azure for Students). DP-900 is one benefit, never the frame. The home page has a "Start where you are" section that routes readers by goal.

Assume **nothing**: no prior SQL, no Azure account, no command line. Every command says *where* to type it, *what* you should see, and *what to do if you don't*.

The book is complete: in reader-facing text, never say "Phase 1/2/3" (that is planning history below). Say "Chapter NN" or "Lab NN".

## Phases (maximum three)

| Phase | Chapters | Labs | Reference |
| --- | --- | --- | --- |
| **1 (done 2026-12-09)** | 00 Before You Begin · 01 What Is Data? · 02 Core Data Concepts and Workloads | Lab 01 · Lab 02 | Practice files, Glossary (phase 1 terms), Home page with the full map |
| 2 | 03 Relational Data and SQL · 04 Relational Data on Azure · 05 Non-Relational Data on Azure | Lab 03 · Lab 04 · Lab 05 | Glossary additions, SQL cheat sheet |
| 3 | 06 Analytics Workloads (warehouse, lake, lakehouse, Fabric, streaming) · 07 Data Visualisation and Power BI · 08 Beyond DP-900: career and certification paths (DP-300, DP-600, DP-700, DP-100, PL-300, DP-420) | Lab 06 · Lab 08 · Capstone | Concept map, exam-readiness checklist, references, facilitator notes |

DP-900 skills-measured domains (check the live study guide before each phase):
core data concepts · relational data on Azure · non-relational data on Azure · analytics workloads on Azure.

## Running example: Kettle & Co. (fictional)

A chain of 12 tea-and-snack cafés in four cities, plus a mobile ordering app and delivery partners. It is used in every chapter so learners meet the same data repeatedly.

| Data | Where it comes from | Type | Format used in the book |
| --- | --- | --- | --- |
| Orders | Point-of-sale (POS) tills and the mobile app | Structured | `orders.csv`, a SQL table |
| Menu / products | Head-office catalogue | Structured | `menu.csv` |
| App events | Mobile app (taps, add-to-cart, checkout) | Semi-structured | `app-events.json` (array), `app-events.jsonl` |
| Fridge temperatures | IoT sensors in each café, every minute | Semi-structured, streaming | `fridge-readings.jsonl` |
| Supplier price list | Supplier system export | Semi-structured | `supplier-prices.xml` |
| Customer reviews | App store, Google reviews, feedback form | Unstructured text | `customer-reviews.txt` |
| Web server log | Kettle & Co. website | Semi-structured text | `web-access.log` |
| Store list | Head office spreadsheet | Structured | `stores.csv` |
| Receipt photos, CCTV footfall, invoices (PDF) | Mentioned only | Unstructured | not supplied |

People at Kettle & Co. (use these names, never real people): **Anika** (operations manager), **Dev** (data engineer, new hire), **Meera** (data analyst), **Tomás** (database administrator), **Lin** (finance lead), **Sam** (store manager, Pune café).

Cities: Pune, Bengaluru, Delhi, Mumbai. Currency: ₹ (INR). Store ids `S01`–`S12`.

## Page anatomy (copy from existing pages)

- `<body data-base=".." data-page="read|practise|files|glossary|home">`, `#site-header`, `#site-footer`, `assets/js/site.js`.
- Chapter: `.page.has-toc > article.content > header.chapter-head` (crumbs, eyebrow, h1, lead, chips, `hr.rule`), `nav.toc-inline[data-auto]`, then `<section id>` with `<h2><span class="sec-num">01.1</span>Title</h2>`.
- Every chapter ends with: From the trainer (`.block.voice`), Self-check (`.quiz` + `.selfcheck details`), takeaway, `.block.next` pointing to its lab, `nav.page-nav`.
- Labs: `section.ex` with `.ex-head` + `.ex-step` numbered steps: **1 Goal · 2 Files · 3 Steps (with OS tabs via `.routes`) · 4 Commands · 5 Expected result (`details.reveal.expected`) · 6 If something goes wrong**.

### Callout blocks
`.block.def` Definitions · `.block.plain` In plain words · `.block.imagine` Imagine this · `.block.trap` Common trap · `.block.tip` Tip · `.block.safe` Safe practice · `.block.takeaway` · `.try` Try it now (30-second mini task) · `.block.voice` From the trainer.

### Commands
```html
<div class="prompt cmd"><div class="prompt-bar"><span class="shell">PowerShell · Windows</span><span class="pb-actions"><button class="copy-btn" type="button">Copy</button></span></div>
<pre><span class="c"># comment</span>
<span class="p">PS&gt; </span>duckdb
<span class="o">output line (not copied)</span></pre></div>
```
`.p` (prompt symbol) and `.o` (output) are excluded from the copied text. Expected output goes in `.output > .out-bar + pre`.

### Figures
- Inline SVG only, numbered per chapter: `Figure 1.4 · Title.` in `figcaption`, followed by one or two sentences that teach.
- Use the SVG classes from `site.css`: boxes `b-accent b-teal b-amber b-blue b-violet b-rose b-green b-surface b-soft`, text `t-head t-muted t-mono t-accent t-teal …`, lines `ln ln-accent ln-dash`, `arrow-fill`/`arrow-accent` markers, illustrations `ill-paper ill-line ill-skin ill-agent ill-bubble`.
- Marker ids must be unique per page (prefix with figure number, e.g. `f13a`).
- "Screenshots" are drawn as SVG mock windows (Excel grid, VS Code, terminal) so they stay accurate, light/dark friendly and never go stale.
- Every SVG has `role="img"` and an `aria-label` describing the picture in one sentence.
- Wide figures: add `scroll` to `.fig` so they swipe on phones.

## Tone

- British spelling (organisation, analyse, colour), as in the other handbooks.
- Short sentences. Explain the idea in plain words first, then the term, then the Azure service.
- Never promote a course or vendor. Azure is the worked example because DP-900 uses it; say what the general idea is called elsewhere when it helps (e.g. "AWS calls this S3").
- No unverifiable numbers. Prices, free-tier amounts and exam details: say "check the current page" and link to Microsoft Learn.
- No assumptions in steps: name the app, the menu, the button, the exact text to type, and what you should see.

## Tools used in labs (all free)

- **A text editor**: VS Code (recommended) or Notepad / TextEdit.
- **A spreadsheet**: Excel, LibreOffice Calc or Google Sheets.
- **DuckDB CLI**: one small program that runs SQL on CSV, JSON and Parquet files on your laptop. Install with `winget install DuckDB.cli` (Windows) or `brew install duckdb` (macOS); Linux: download from duckdb.org.
- **Azure free account**: optional in phase 1, needed from phase 2.

## Practice-file answer key (computed from the files; keep labs consistent with it)

`orders.csv` — 31 data rows, 30 distinct `order_id`s. Deliberate problems:

| Row (order_id) | Problem | Quality dimension |
| --- | --- | --- |
| 10016 (twice) | exact duplicate row | uniqueness |
| 10018 | `quantity` = -2 | validity |
| 10020 | `order_ts` = `02/11/2026 09:55` (other rows `2026-11-02 08:05:12`) | consistency / format |
| 10022 | `unit_price_inr` blank | completeness |
| 10023 | `store_id` = S13, not in `stores.csv` | integrity / accuracy |
| 10029 | `payment_method` = `Upi` (others `UPI`) | consistency |
| many | `customer_id` blank on cash orders | *not* an error: walk-in cash customers have no id (teach "missing for a reason") |

Because of row 10020, a type-detecting tool (DuckDB, Excel import) reads `order_ts` as **text (VARCHAR)**, not a timestamp: one odd value changes the whole column's type.

Counts: channel till 18 · app 9 · delivery 4. Payment UPI 15 · card 9 · cash 6 · Upi 1.

Revenue = quantity × unit_price_inr:
- Raw, all 31 rows, blank price ignored: **₹4,580** (includes the duplicate +140, the negative −130 and S13 +160).
- Cleaned (drop duplicate, negative quantity, blank price, unknown store): **27 rows, ₹4,410**.
- Cleaned by city: Mumbai ₹1,950 · Bengaluru ₹1,150 · Delhi ₹720 · Pune ₹590.
- Cleaned by menu category: Snacks ₹1,480 · Tea ₹1,410 · Cold drinks ₹1,280 · Coffee ₹240.

`app-events.json` — 8 events: app_open ×2, add_to_cart ×2, remove_from_cart ×1, checkout ×3. Fields vary by event (only checkouts have `payment`; one has `promo_code`, one `rating_prompt_shown`): the reason it is semi-structured.

`fridge-readings.jsonl` — 20 readings, 2 devices, one per minute 09:00–09:09. S03 door open 09:02–09:06, readings above 5 °C at 09:04 (5.4), 09:05 (6.3), 09:06 (7.1), 09:07 (6.2), 09:08 (5.1). S03 average 5.09 °C, max 7.1. S06 average 3.57, max 3.7. Review 6 in `customer-reviews.txt` mentions S03's fridge open around 9 am: structured, semi-structured and unstructured data telling one story.

`web-access.log` — 7 lines; status codes 200 ×4, 201 ×1, 404 ×1, 500 ×1.

DuckDB commands in the labs have **not yet been run live**: re-run every command and paste real output before publishing a phase.

## Phase 2 additions

Naming: always **Chapter NN** (never "Module"). Figures in Chapter 03 are `Figure 3.n`, etc. Files: `modules/03-relational-sql.html`, `modules/04-relational-azure.html`, `modules/05-non-relational-azure.html`, `labs/lab-03.html`, `labs/lab-04.html`, `labs/lab-05.html`, `sql-cheat-sheet.html`.

### The Kettle & Co. relational model (use everywhere in phase 2)

| Table | Columns (PK **bold**, FK *italic*) |
| --- | --- |
| `stores` | **store_id** CHAR(3), store_name, city, opened_on DATE, seats INT (>0), has_drive_thru BOOLEAN/BIT |
| `menu_items` | **item_id** CHAR(3), item_name, category, price_inr DECIMAL(8,2), is_veg |
| `orders` | **order_id** INT, order_ts TIMESTAMP/DATETIME2 NOT NULL, *store_id* → stores, channel CHECK IN (till, app, delivery), payment_method CHECK IN (UPI, card, cash), customer_id NULL (walk-in cash customers have none) |
| `order_lines` | **(order_id, line_no)**, *order_id* → orders, *item_id* → menu_items, quantity INT CHECK > 0, unit_price_inr NOT NULL |

Relationships: stores 1–N orders · orders 1–N order_lines · menu_items 1–N order_lines (orders ↔ menu_items is many-to-many *through* order_lines). In the practice data each order has exactly one line (`line_no` = 1), but the design allows many: explain why (a real basket has several items).

### New practice files (generated from the phase 1 files; do not hand-edit numbers)

- `orders-clean.csv`: the 27 clean rows. Duplicate, negative quantity, blank price and S13 removed; 10020 timestamp fixed to `2026-11-02 09:55:00`; 10029 `Upi` → `UPI`. Revenue ₹4,410.
- `sql/kettle-azure-sql.sql`: T-SQL script (no `GO` separators, so it runs in the Azure portal query editor). Drops and creates the four tables with PK/FK/CHECK constraints and inserts 12 stores, 10 menu items, 27 orders, 27 order lines. Ends with a check query: stores 12 · menu_items 10 · orders 27 · order_lines 27 · revenue_inr 4410.00.
- `app-events-cosmos.json`: `app-events.json` with an `id` property (= `event_id`) added to each item, because Azure Cosmos DB requires `id`. Upload in Data Explorer with **Upload Item**.

### Answers to reuse (clean data)

Revenue by city: Mumbai 1,950 · Bengaluru 1,150 · Delhi 720 · Pune 590. By category: Snacks 1,480 · Tea 1,410 · Cold drinks 1,280 · Coffee 240. Orders by channel (clean 27): compute from `orders-clean.csv` if used.

### Azure facts: hedge and link, never state amounts as permanent

- Azure SQL Database **free offer** (a monthly allowance of vCore seconds and storage per database, a limited number of free databases per subscription): link to https://learn.microsoft.com/azure/azure-sql/database/free-offer and say "check current limits".
- Azure Cosmos DB **free tier** (a fixed throughput and storage allowance, one account per subscription) and **Try Azure Cosmos DB free** (no subscription, time-limited): link https://learn.microsoft.com/azure/cosmos-db/free-tier and https://learn.microsoft.com/azure/cosmos-db/try-free.
- **Azure Data Studio was retired (28 February 2026)**: recommend VS Code with the **SQL Server (mssql)** extension, SSMS, or the portal **Query editor**.
- **Azure Database for MariaDB was retired (September 2025)**: mention only as "retired; MariaDB workloads move to Azure Database for MySQL".
- Azure SQL Edge is retired: do not teach it.
- Name the open-source services **Azure Database for PostgreSQL flexible server** and **Azure Database for MySQL flexible server**.
- Prices: never quote numbers; point to the Azure pricing calculator.
- Every Azure lab: create a dedicated resource group (`rg-data-decoded`), set a **budget alert** first (Lab 04 teaches it), and finish with **Clean up: delete the resource group**, including how to check it has gone.

## Phase 3 additions

Files: `modules/06-analytics.html`, `modules/08-visualising-data.html`, `modules/09-beyond-dp900.html`, `labs/lab-06.html`, `labs/lab-08.html`, `labs/capstone.html`; Keep pages `concept-map.html`, `exam-readiness.html`, `references.html`.

### orders-nov-2026.csv (generated: `node tools/generate-month.js`, seeded, never hand-edit)

3,466 clean orders, 1–30 November 2026, same columns as `orders-clean.csv`, order_id 20001–23466 in time order, one line per order. Revenue ₹5,91,020 · average order ₹170.52 · 187,528 bytes.
By city: Mumbai 2,21,240 · Delhi 1,41,120 · Bengaluru 1,41,060 · Pune 87,600. By category: Snacks 2,08,170 · Tea 1,67,610 · Cold drinks 1,57,320 · Coffee 57,920. By channel: till 3,61,150 · app 1,69,855 · delivery 60,015. Weekday 3,82,960 · weekend 2,08,060 (9 weekend days: Sat 7, 14, 21, 28 and Sun 1, 8, 15, 22, 29). Any other figure: compute it with node from the file.
Write Indian amounts in the lakh style used here (₹5,91,020) in prose, plain digits in query output.

### Phase 3 facts: hedge and link

- **Microsoft Fabric**: SaaS analytics platform; **OneLake** (one logical lake per tenant, Delta Parquet tables), workloads: Data Factory, Data Engineering (lakehouse, notebooks, Spark), Data Warehouse, Data Science, Real-Time Intelligence (eventstreams, eventhouses, KQL), Power BI, Databases (SQL database in Fabric). Capacity-based (F SKUs). **Fabric trial**: time-limited free trial capacity; needs a work or school (Microsoft Entra) account, not a personal Gmail/Outlook address — link https://learn.microsoft.com/fabric/fundamentals/fabric-trial and say "check current eligibility".
- Lakehouse → automatic **SQL analytics endpoint** (read-only T-SQL) and default semantic model behaviour has changed over time: hedge.
- **Azure Synapse Analytics**: still exists; Microsoft positions Fabric for new analytics projects. **Azure Databricks**: Apache Spark lakehouse platform, Delta Lake.
- **Delta Lake**: open table format over Parquet files adding transactions (ACID), versioning/time travel.
- **Power BI Desktop** is free and Windows-only (Microsoft Store or download). Publishing and sharing needs a Power BI account and, for sharing, usually a Pro/PPU licence or Fabric capacity: hedge. macOS users: Windows VM/cloud PC, or build the report in the Power BI service / Fabric trial in the browser; Excel PivotCharts as a last-resort substitute.
- DAX basics only: `SUM`, `SUMX`, `DIVIDE`, `COUNTROWS`, `DISTINCTCOUNT`, `CALCULATE` with a simple filter.
- Certifications (Chapter 09): DP-300 Azure Database Administrator Associate · DP-700 Fabric Data Engineer Associate (DP-203 retired 2025) · DP-600 Fabric Analytics Engineer Associate · PL-300 Power BI Data Analyst Associate · DP-100 Azure Data Scientist Associate · DP-420 Azure Cosmos DB Developer Specialty. Associate/specialty certifications need yearly free online renewal; Fundamentals do not expire. Always: "Microsoft updates and retires exams: check Learn". Never quote prices or passing details beyond "score 700 or more out of 1000" (true across Microsoft role-based exams; still say check).

## The voice: Raushan teaching in the room (applies to EVERY page)

The handbook must read as if **Raushan Ranjan (MCT) is personally teaching the reader**, not like a neutral textbook. Readers should feel they are sitting in his class.

- **First person, talking to "you".** "Let me show you…", "In my classes, this is where people get stuck…", "Here's the trick I use…", "Try this with me." Use "we" when doing something together.
- **Simple words first.** Everyday vocabulary; the technical term comes *after* the idea, introduced like "and this has a name: …". Short sentences. One idea per paragraph.
- **Warm, encouraging, a little fun.** Light humour, chai-and-café metaphors, "don't worry, everyone gets this wrong the first time". Never sarcastic, never hype, no emojis.
- **Classroom moments.** Occasional "a student once asked me…", "when I teach this, I draw…". Keep them plausible and generic: no invented names of real people, no invented companies.
- **Signposting like a trainer.** Open each section with why it matters ("Why should you care? Because…"); close important sections with a one-line recap ("So, in one line: …").
- **Keep it accurate.** Voice never changes facts, numbers, commands, ids, links, figures or quiz answers.
- Keep British spelling and the existing callout boxes.

Before → after example:

> *Before:* A transaction is a group of changes treated as one unit: either all of them succeed or none of them do.
>
> *After:* Picture this. You tap “Pay” in the Kettle app. Three things must happen: the money leaves your account, the order is created, your loyalty points go up. Now imagine the power goes out after step one. Money gone, no chai. Not fun! So databases wrap those steps in a **transaction**: either *all* of them happen, or *none* of them do. All or nothing. That's it.

Rewrites are checked with `node tools/voice-guard.js <copy-of-original> <edited>`: SVGs, `<pre>`, `<code>`, ids, links, quiz answers and table numbers must be unchanged.

## Project Brewery (portfolio projects for students and career-switchers)

Page: `projects.html` ("Project Brewery · Brew Your Portfolio"). Nav label "Project Brewery". Audience: students and career-switchers who need resume-worthy, enterprise-style projects.

Levels: **Mini** (1–3 days, one skill), **Minor** (1–2 weeks, several skills, a small pipeline or report), **Major** (3–6 weeks, end-to-end platform with a write-up).

Each project brief: the business problem as a short memo from a Kettle & Co. person · the dataset(s) · what you will build · milestones with hints (doable, not step-by-step) · "done when" acceptance checks · stretch goals · tools (free first) · how to present it (repo layout, README sections, screenshots, a 2-minute demo) · two resume bullets (action + tool + measurable result).

Every lab and the capstone ends with a section `id="portfolio"` titled **"Turn this lab into a portfolio project"**: a project name, the real problem it solves, 4–6 steps to extend it into a repo, the repo layout, and resume bullets. It links to the matching Project Brewery brief.

### The Project Brewery datasets (practice-files/datasets/, `node tools/generate-datasets.js`, seeded; never hand-edit)

| File | Rows (incl. header) | What it is |
| --- | --- | --- |
| `stores-2026.csv` | 16 | 15 cafés; S13 Hitech City (Hyderabad) opens 2026-03-02, S14 Anna Nagar (Chennai) 2026-06-15, S15 Banjara Hills (Hyderabad) 2026-10-05 |
| `menu-price-history.csv` | 24 | 12 items, type 2 price history: most prices rise on 2026-07-01 (`valid_from`, `valid_to`, `is_current`) |
| `customers.csv.gz` | 24,001 | synthetic customers with **fake PII** (names from generic lists, `@example.com` emails, invalid `+91-0…` phones), tier, opt-in |
| `orders-2026.csv.gz` | 106,559 | order headers for all of 2026 (106,161 orders + 397 duplicate rows); status completed/refunded/cancelled; promo codes |
| `order-lines-2026.csv.gz` | 181,328 | order lines with quantity, unit price (a few blank), discount |
| `app-events-2026-q4.jsonl.gz` | 270,355 events | app sessions Oct–Dec: app_open, view_menu, add/remove_from_cart, checkout_started/completed/failed, app_crash |
| `fridge-telemetry-2026-11.jsonl.gz` | 259,092 readings | 30 fridges (2 per café, 15 cafés) × every 5 minutes for November |
| `reviews-2026.jsonl.gz` | 5,487 reviews | free-text reviews with stars and source |
| `supplier-deliveries-2026.csv.gz` | 4,734 | purchase orders: ordered vs delivered quantity, promised vs delivered date |
| `staff-shifts-2026-q4.csv.gz` | 4,129 | staff on each shift, per café per day, Oct–Dec |

Hidden stories (verified from the files): iOS app **3.5.0** checkout failure **18.2%** vs ~1.5% elsewhere (3–19 Nov) · **FR-S06-02** drifts from ~4 °C to ~7 °C (12–23 Nov) then fails at ~11.7 °C · **FR-S10-01** offline 9 hours on 17 Nov · **FR-S04-02** stuck at 4.0 from 20 Nov · **Deccan Dairy Co.** average delay Q1 0.56 → Q2 1.32 → Q3 2.35 → Q4 3.20 days, plus short deliveries in the monsoon · **S06** weekend reviews 2.80 stars vs 4.05 weekdays, with evening shifts fixed at 2 staff · seasonality (cold drinks Apr–May, chai/vada pav monsoon, Diwali spike 8 Nov) · data quality: 397 duplicate order rows, 1,902 `dd/mm/yyyy hh:mm` timestamps from S01/S07 tills in Jan–Mar, ~200 store ids with stray space/lower case, 38 future-dated (2027) orders, ~0.15% blank prices. Monthly orders range ≈7,400 (Feb) to ≈10,600 (Nov). DuckDB reads `.csv.gz` / `.jsonl.gz` directly.

## Phase 4 changes (December 2026): SQL Server labs, new Chapter 07, Project Brewery as a gift

### Renumbering (done)
Visualising Data is now **Chapter 08** (`modules/08-visualising-data.html`), Beyond DP-900 is **Chapter 09** (`modules/09-beyond-dp900.html`), the Power BI lab is **Lab 08** (`labs/lab-08.html`). Element ids inside those files were deliberately left unchanged (e.g. `ex-7-1`); only visible numbers changed.
Reading order: Ch 06 → Lab 06 → **Ch 07 (new)** → **Lab 07 (new)** → Ch 08 → Lab 08 → Ch 09.

### New Chapter 07 · Azure Data Services, Connected
File `modules/07-azure-data-services.html`. Section ids (other pages may link to them): `#gives-you`, `#hierarchy` (tenant → management group → subscription → resource group → resources, regions, App Service plan → App Services), `#how-they-talk` (connection strings vs managed identity, Key Vault, networking/private endpoints, SDK/API calls), `#service-map` (every DP-900 storage/data service on one map), `#workflow-order` (Kettle & Co. app: login to delivered chai), `#workflow-coldchain` (fridge sensors to alerts), `#workflow-reporting` (transactions to the monthly board report), `#confusing-pairs` (Synapse Link vs Fabric mirroring vs Data Factory, Stream Analytics vs Event Hubs vs IoT Hub, Blob vs ADLS Gen2 vs Files, Azure SQL Database vs Managed Instance vs SQL Server on VM, Cosmos DB vs Table storage, Redis cache vs database…), `#choose` (decision guide), `#activity` (activity packs), `#self-check`.
New lab `labs/lab-07.html` · **The Architect's Desk**: exercises ids `ex-7a-1`… (avoid clashing with Lab 08's old `ex-7-*` ids).

### Local practice database: SQL Server (replaces DuckDB everywhere)
- **Edition**: SQL Server **Developer** edition (free, full features, not for production). Recent installers may label it *Standard Developer* or *Enterprise Developer*: either is fine. Express is an acceptable fallback (10 GB limit).
- **Windows**: install from the official SQL Server downloads page, *Basic* installation, default instance `MSSQLSERVER`, connect to `localhost` with Windows authentication.
- **macOS / Linux**: Docker Desktop + the official image. Working folder mounted into the container:
  `docker run -e "ACCEPT_EULA=Y" -e "MSSQL_SA_PASSWORD=Kettle#Chai2026" -p 1433:1433 --name kettle-sql -v ~/kettle:/kettle -d mcr.microsoft.com/mssql/server:2022-latest`
  Connect to `localhost,1433` as `sa`. On Apple silicon, Docker Desktop must have Rosetta (x86/amd64 emulation) turned on (hedge: "at the time of writing"). Always say the password is for a local practice container only.
- **Working folder**: Windows `C:\kettle`, macOS `~/kettle` (seen inside the container as `/kettle`). Show path differences with `.routes` tabs (Windows / macOS).
- **Client tools**: **VS Code + the "SQL Server (mssql)" extension** as the main tool on every OS; SSMS is optional on Windows. Command line: **sqlcmd** (go-sqlcmd: `winget install sqlcmd`, `brew install sqlcmd`). Azure Data Studio is retired: never recommend it.
- **Databases**: Labs 01–02 use `KettleLab`; Lab 03 creates `KettleModel`; Lab 06 local part uses `KettleLakehouse` with schemas `bronze`, `silver`, `gold`; Projects use `KettleBrewery`.
- **Loading CSV**: load messy files into an all-`NVARCHAR` staging table first, then clean with `TRY_CONVERT` / `TRY_CAST`:
  `BULK INSERT stg.orders FROM 'C:\kettle\orders.csv' WITH (FORMAT = 'CSV', FIRSTROW = 2, FIELDQUOTE = '"', ROWTERMINATOR = '0x0a', CODEPAGE = '65001');`
  Dates: `TRY_CONVERT(date, x, 23)` for `yyyy-mm-dd`, style `103` for `dd/mm/yyyy`.
- **Loading JSON**: whole file `OPENROWSET(BULK 'C:\kettle\app-events.json', SINGLE_CLOB) AS j` + `OPENJSON`. JSON Lines: `BULK INSERT` into a one-column `NVARCHAR(MAX)` table with `FIELDTERMINATOR = '0x0b', ROWTERMINATOR = '0x0a'`, then `JSON_VALUE` / `OPENJSON` / `ISJSON`.
- **Big datasets** are now `.zip` (one file inside each). Unzip with a double-click (Explorer / Finder) into the working folder; SQL Server cannot read compressed files.
- **Common errors to cover**: `Operating system error 5 (Access is denied)` on Windows → `icacls C:\kettle /grant "NT Service\MSSQLSERVER":(OI)(CI)R`; file not found inside Docker → the file must be under `~/kettle`; login failed for `sa` → password policy or container still starting (`docker logs kettle-sql`).
- **Online, free**: the Azure SQL Database free offer (hedge the limits) for projects; Lab 04 still uses Azure SQL Database.
- Every expected output must be recomputed (with node) from the data; outputs not verified on a live server must be written so small formatting differences don't matter.

### Project Brewery is a gift, not a headline
Home page: only a one- or two-line teaser. Top nav: a small gift-style link. `projects.html` is the hub: how to use this book to build projects and a résumé, then the briefs. In chapters/labs: short pointers only (the existing "Turn this lab into a portfolio project" sections stay).

## Lab clarity rules (December 2026)

Every lab and Project Brewery brief must work for a reader who lands on it directly, **and stay short**. Clarity comes from precise steps, not from more paragraphs.

- **Shared habits live once, in the Workbook hub** (`labs.html#workbench`): working folder (`#wb-folder`), start SQL Server and connect (`#wb-connect`), run a box and read Results/Messages (`#wb-run`), databases from earlier labs and how to get them back (`#wb-databases`), Azure habits (`#wb-azure`). Never repeat these in a lab: link to them.
- **Before you start** = one sentence of context, a **Ready?** box (`.ready > ul`, 3–4 one-line checks, each linking to the workbench or the exact earlier exercise), a **Files for this lab** box, and only what is specific to this lab (e.g. Lab 03's new `KettleModel`).
- **Files box rows are one line**: `name · what it is · from Lab NN · used in N.N`, with a `download` button. No per-box "where to save" paragraph.
- **Read it like this** is a closed `<details class="sql-why"><summary>Read it like this</summary>` after every SQL, Cosmos SQL, KQL or DAX statement a learner runs: clause → plain words, plus `p.think` (question → table → filter → group → sort). Readers try first, then open it.
- **Optional extras are closed by default**: "Optional · see it on Azure" walkthroughs use `details.reveal.cloud`.
- **Azure**: Labs 04, 05 and 07 Part A stay full Azure labs; each exercise that needs the cloud carries `<span class="chip cloud">Needs Azure account</span>` (or `Needs Fabric trial`).
- **Length budget**: a lab's always-visible text should stay within about 25% of a plain step list. Before adding a callout, ask whether a step can say it in one clause instead.
- **Tick-off and progress** are automatic: `site.js` appends "I have finished Exercise N" to every `section.ex` on `data-page="practise"` pages and a progress chip to the header (localStorage key `dd-done:<lab-file>:<exercise-id>`). `labs.html` reads the same keys: when you add or rename an exercise id, update that lab's `data-exercises` list there.
- **Glossary**: `node tools/build-glossary.js` rebuilds it with a live search box and "Used in: Lab NN" links found by scanning the labs' text. Re-run it after editing labs.

## Fresher rules and fixed facts (December 2026)

From the full fresher review, which was read as a complete beginner. Keep every page consistent with these:

- **One working folder.** Use `C:\kettle` on Windows and `~/kettle` on macOS and Linux. Inside Docker it appears as `/kettle`. Every practice file goes there. `Documents/data-decoded` is only for the learning log.
- **Setup promise.** Say about 10 GB free disk space, administrator rights, an internet connection and about 45 minutes for the Lab 01 installs. Readers run their first SQL in Lab 01; Chapter 03 then teaches SQL properly.
- **Kettle facts:**
  - There are 12 cafés (S01–S12), each with 2 fridges, so 24 fridges.
  - Project Brewery's 2026 dataset grows the chain to 15 cafés.
  - The fridge alert is "average above 5 °C over a 5-minute window". Where a figure's numbers need another window length, say "the window length is a business choice".
  - Sam is the Pune store manager. S03 alerts go to the Indiranagar store manager.
  - Priya orders from S01 Koregaon Park.
  - There is no samosa on the menu.
- **Define at first use.** Give one plain sentence and one Kettle picture, and link the first use of the term to `glossary.html#slug`. If a word has two meanings (schema, consistency, server, container, partition), say so where the second meaning first appears.
- **Never show an answer next to its question.** Put it in a `details.reveal`. Every key concept gets one short sort or predict check.
- **Split SQL boxes.** A box introduces two or three new ideas at most, and each run has its own expected message.
- **Navigation order.** A chapter's "Next" goes to its own lab. A lab's "Next" goes to the following chapter.
- **Generated pages.** These are built by scripts: `glossary.html`, `practice-files.html`, `concept-map.html` and `exam-readiness.html`. Edit the script or its data in `tools/` and rebuild. Never edit the HTML directly.

## Three databases (December 2026)

- **Every step that uses a real database offers SQL Server, PostgreSQL and MySQL.** Readers pick one database and follow it through the whole book.
  - Tab labels must be exactly `SQL Server`, `PostgreSQL` and `MySQL`.
  - `site.js` remembers the reader's choice (`dd-engine`) and their operating system (`dd-os`), and keeps every tab group in step. Tab groups may be nested: OS tabs can sit inside a database tab.
  - Keep step text and shared expected results outside the tabs. Only the code, its "Read it like this" and any per-engine results go inside.
- **Tools:**
  - SQL Server: VS Code with the mssql extension.
  - PostgreSQL: VS Code with Microsoft's PostgreSQL extension.
  - MySQL: **MySQL Workbench 26**. Oracle discontinued MySQL Shell for VS Code. Never name Workbench keyboard shortcuts; say "the lightning-bolt Execute button".
- **Installs live only in `setup.html`.** Its anchors are `#pick`, `#vs-code`, `#sql-server`, `#postgresql`, `#mysql`, `#load-files`, `#trouble` and `#switching`. A lab only says "Not installed yet? Follow Set up your database › … then come back."
- **Conventions:**
  - Containers: `kettle-sql`, `kettle-pg`, `kettle-mysql`.
  - Practice password: `Kettle#Chai2026`.
  - MySQL host: `127.0.0.1`.
  - Database names: lowercase for PostgreSQL and MySQL (`kettlelab`, `kettlemodel`, `kettlelakehouse`).
  - File loading: PostgreSQL uses `COPY … FROM`; MySQL uses `LOAD DATA INFILE` with `secure_file_priv` set to the kettle folder.
  - MySQL has no schemas inside a database, so `stg.orders` becomes `stg_orders`, `bronze.x` becomes `bronze_x`, and so on.
- **Lab 04 follows the reader's database:**
  - SQL Server → Azure SQL Database;
  - PostgreSQL → Azure Database for PostgreSQL flexible server;
  - MySQL → Azure Database for MySQL flexible server.
  - The scripts are in `practice-files/sql/`: `kettle-azure-sql.sql`, `kettle-azure-postgresql.sql`, `kettle-azure-mysql.sql`. The Lab 03 rebuild scripts sit next to them.
- **Every lab and project starts with "This lab at a glance".** It gives the aim, what you'll do, **where you work** (paper / your own database / Azure / Power BI) and what you need. Say plainly when data moves from the laptop to Azure.
- **Run every PostgreSQL and MySQL box before publishing it.** When an engine behaves differently (case sensitivity, dates, transactions), explain the difference instead of hiding it.
