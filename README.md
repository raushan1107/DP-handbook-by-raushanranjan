# Data, Decoded: The Practical Data Fundamentals Handbook

*From "what is data?" to DP-900 and beyond.*

Written by **Raushan Ranjan (MCT)**: [LinkedIn](https://www.linkedin.com/in/raushanranjan/) · [GitHub](https://github.com/raushan1107)

A free, practical handbook for college students, fresh graduates and working professionals who want to understand data from the ground up. It starts with what data is, the shapes it takes and where it comes from, builds up to how organisations store, move and analyse it, and uses Microsoft Azure as the worked example so it lines up with the **DP-900 Azure Data Fundamentals** exam. The last part shows the paths beyond it (DP-300, DP-600, DP-700, PL-300, DP-100).

Every idea has a diagram. Every lab gives you the files, the exact steps, the commands and the result you should see. The whole book follows one fictional business, **Kettle & Co.**, a chain of tea cafés, so the same data comes back chapter after chapter.

This is not a course advert and is not affiliated with Microsoft.

## How the handbook is organised

| Part | What it holds |
| --- | --- |
| **I · Read** | Chapters with plain-language explanations, diagrams, definitions, common traps and a self-check |
| **II · Practise** | A lab for each chapter: goal, files, steps for Windows and macOS, commands, expected result, and what to do if it goes wrong |
| **III · Keep** | Practice files, glossary, SQL cheat sheet, concept map, DP-900 readiness checklist, references |
| **Project Brewery** | 14 portfolio project briefs (mini, minor, major) with year-sized datasets; every lab ends with "Turn this lab into a portfolio project" |

## Release plan

| Phase | Status | Contents |
| --- | --- | --- |
| **1 · The ground** | ✅ released | 00 Before You Begin · 01 What Is Data? · 02 Core Data Concepts and Workloads · Labs 01–02 · Practice files · Glossary |
| **2 · Storing data** | ✅ released | 03 Relational Data and SQL · 04 Relational Data on Azure · 05 Non-Relational Data on Azure · Labs 03–05 · SQL cheat sheet |
| **3 · Using data** | ✅ released | 06 Analytics Workloads · 07 Visualising Data · 08 Beyond DP-900 · Labs 06–07 · Capstone · Concept map · Readiness checklist · References · Project Brewery |

## Tools used (all free)

- A text editor (VS Code recommended)
- A spreadsheet (Excel, LibreOffice Calc or Google Sheets)
- [DuckDB](https://duckdb.org/) CLI for SQL on local files (installed in Lab 01)
- An Azure free or student account, plus a Microsoft Fabric trial and Power BI Desktop for Labs 06–07 (Azure labs 04–05; every Azure lab starts with a budget alert and ends with clean-up)

## Maintaining

```bash
node tools/build-glossary.js "Phases 1–3"   # after editing tools/glossary-terms.json
node tools/build-concept-map.js             # after editing tools/concept-map-data.js
node tools/build-exam-readiness.js          # rebuild the DP-900 readiness checklist
node tools/generate-datasets.js             # regenerate practice-files/datasets (seeded, deterministic)
node tools/build-practice-files.js          # after adding a practice file
node tools/check-site.js                    # broken links, anchors, ids, tag balance, unlabelled diagrams
```

## Run locally

No build step. Serve the folder with any static server so copy buttons and downloads work:

```bash
python -m http.server 8000      # or: npx serve .
```

Open <http://localhost:8000>.

## Publish with GitHub Pages

1. Push this folder to a repository's `main` branch.
2. In **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.

## Folder map

```text
.
├── index.html                  # home: map of the handbook and career paths
├── modules/                    # Part I · Read
│   ├── 00-before-you-begin.html
│   ├── 01-what-is-data.html
│   ├── 02-core-concepts.html
│   ├── 03-relational-sql.html
│   ├── 04-relational-azure.html
│   ├── 05-non-relational-azure.html
│   ├── 06-analytics.html
│   ├── 07-visualising-data.html
│   └── 08-beyond-dp900.html
├── labs/                       # Part II · Practise
│   ├── lab-01.html … lab-07.html
│   └── capstone.html
├── practice-files/             # fictional Kettle & Co. data used in the labs
│   ├── sql/kettle-azure-sql.sql   # T-SQL script for Lab 04
│   └── datasets/               # year-sized .csv.gz / .jsonl.gz files for Project Brewery
├── projects.html               # Project Brewery: 14 portfolio project briefs
├── practice-files.html
├── glossary.html
├── sql-cheat-sheet.html        # printable SQL card (DuckDB and T-SQL)
├── concept-map.html · exam-readiness.html · references.html
├── tools/                      # node scripts: rebuild glossary / practice-files page, check links
├── AUTHORING.md                # style rules, running example and answer key for future phases
└── assets/
    ├── css/site.css
    ├── img/favicon.svg
    └── js/site.js
```

## Licence and citation

All practice data is fictional. Product names are trademarks of their owners.

Cite as: Ranjan, R. (2026). *Data, Decoded: The Practical Data Fundamentals Handbook.* https://raushan1107.github.io/DP-handbook-by-raushanranjan/
