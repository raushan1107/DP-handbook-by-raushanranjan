# Kettle & Co. practice files (fictional)

Training data for *Data, Decoded*. Every café, person, customer, supplier and number is invented.
IP addresses in `web-access.log` come from ranges reserved for documentation (RFC 5737).

| File | Shape | Used in |
| --- | --- | --- |
| orders.csv | structured (contains deliberate quality problems) | Labs 01, 02 |
| stores.csv | structured | Labs 01, 02 |
| menu.csv | structured | Labs 01, 02 |
| app-events.json | semi-structured | Lab 01 |
| fridge-readings.jsonl | semi-structured, streaming | Labs 01, 02 |
| supplier-prices.xml | semi-structured | Lab 01 |
| customer-reviews.txt | unstructured | Lab 01 |
| web-access.log | semi-structured text | Lab 01 |

Prepared for Phase 2 (generated from the files above; do not hand-edit the numbers):

| File | What it is | Used in |
| --- | --- | --- |
| orders-clean.csv | the 27 orders that pass every quality check (₹4,410) | Lab 03 |
| sql/kettle-azure-sql.sql | T-SQL: creates and loads the four Kettle tables in Azure SQL Database | Lab 04 |
| app-events-cosmos.json | app events with the `id` property Azure Cosmos DB requires | Lab 05 |
| orders-nov-2026.csv | a generated month of clean orders (3,466 rows) for analytics and Power BI | Labs 06, 08, capstone |

## Loading these files into SQL Server

The labs run on a local SQL Server (Developer edition on Windows, a Docker container on macOS).
SQL Server reads files as its own service account, so copy a file into the database's working
folder before loading it: `C:\kettle` on Windows, `~/kettle` on macOS (seen inside the
container as `/kettle`). The SQL cheat sheet (`sql-cheat-sheet.html#load`) shows the
`BULK INSERT` and `OPENJSON` patterns.

Year-sized datasets for portfolio projects are in `datasets/`. The big ones are `.zip` files with one
file inside: unzip them first, because SQL Server cannot read compressed files.
