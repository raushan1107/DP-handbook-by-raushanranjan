// Concept map data. Each concept names a glossary term (tools/glossary-terms.json) for its
// definition and "where it is taught" link, plus a short hint and a Kettle & Co. example.
// Families follow the chapters. Edit here, then run: node tools/build-concept-map.js
module.exports = [
 { id: 'data', label: ["Data itself"], name: 'Data itself', tone: 'blue', ch: 'Chapter 01', q: 'What is data and what shape is it in?', groups: [
  ['What data is', 'from facts to decisions', [
   ['Data', 'recorded facts', 'A till records “2 × Masala Chai, ₹60 each, S01, 08:05”.'],
   ['Information', 'data with context', '“S03 sold six chais between 9 and 10 am.”'],
   ['Data source', 'where it is born', 'Tills, the app, fridge sensors, reviews, supplier files, the website.'],
   ['Metadata', 'data about data', 'orders.csv has 9 columns, 31 rows and was exported on 2 November.']]],
  ['Shapes and types', 'how it is organised', [
   ['Structured data', 'fixed rows and columns', 'orders.csv: every row has the same nine fields.'],
   ['Semi-structured data', 'labelled but flexible', 'app-events.json: only checkouts carry a payment.'],
   ['Unstructured data', 'no fields at all', 'customer-reviews.txt and receipt photos.'],
   ['Schema', 'the plan of a table', 'orders.csv’s plan: nine named columns, each with its type. (Inside SQL Server, “schema” also means a named folder of tables, such as dbo.)'],
   ['Boolean', 'true or false', 'has_drive_thru in stores.csv: a café has a drive-thru, or it doesn’t.'],
   ['Data type', 'what a value can be', 'quantity is a whole number; order_ts a timestamp; has_drive_thru true/false.'],
   ['Quantitative data', 'numbers to calculate with', 'quantity, price_inr, temp_c.'],
   ['Qualitative data', 'words and categories', 'channel, payment_method, review text.']]],
  ['File formats', 'how it is stored on disk', [
   ['CSV', 'commas between columns', 'stores.csv, menu.csv, orders.csv.'],
   ['JSON', 'nested name–value pairs', 'app-events.json.'],
   ['JSON Lines (JSONL)', 'one JSON object per line', 'fridge-readings.jsonl, appended every minute.'],
   ['XML', 'tags around values', 'supplier-prices.xml.'],
   ['Parquet', 'compressed and columnar', 'Underneath every lakehouse table in Fabric.'],
   ['Column-oriented storage', 'read only the columns you need', '“Revenue by city” reads two columns out of nine.']]],
  ['Quality and care', 'can you trust it, may you use it?', [
   ['Data quality', 'fit for purpose', 'Six problems in orders.csv change revenue from ₹4,410 to ₹4,580.'],
   ['Five Vs', 'volume, velocity, variety, veracity, value', 'Sensors bring velocity; reviews bring variety.'],
   ['Personal data (PII)', 'identifies a person', 'Customer ids linked to phone numbers in the app.']]],
 ]},
 { id: 'work', label: ["Workloads","and roles"], name: 'Workloads and roles', tone: 'teal', ch: 'Chapter 02', q: 'What do organisations do with data, and who does it?', groups: [
  ['Where data lives', 'files or a database', [
   ['Database', 'an organised, searchable store', 'KettleLab on your laptop holds the orders you can search and change.'],
   ['Database management system (DBMS)', 'the software that runs it', 'SQL Server is the DBMS; KettleLab is one database inside it.']]],
  ['Running the business', 'transactional work', [
   ['Transactional workload (OLTP)', 'many small, fast changes', 'Every app checkout writes an order.'],
   ['Transaction', 'all or nothing', 'Payment taken and order created together, or neither.'],
   ['ACID', 'the four guarantees', 'A power cut mid-order leaves no half-written order.']]],
  ['Understanding the business', 'analytical work', [
   ['Analytical workload (OLAP)', 'big scans, few users', '“Revenue by city last month” for Lin.'],
   ['Aggregate', 'many rows to one value', 'SUM of quantity × price per city.']]],
  ['Moving data', 'from source to use', [
   ['Batch processing', 'collect, then process', 'Load yesterday’s sales at 2 am.'],
   ['Streaming', 'process as it arrives', 'Fridge readings every minute.'],
   ['Window (in streaming)', 'a slice of time', 'Average temperature per five minutes.'],
   ['Pipeline', 'automated steps', 'Tills → lake → cleaned tables → report.'],
   ['ETL', 'transform before loading', 'Clean orders on the way into the warehouse.'],
   ['ELT', 'load, then transform', 'Land raw files in the lake, clean them there.'],
   ['Data lifecycle', 'birth to deletion', 'An order is created, stored, reported on, archived.']]],
  ['People', 'who does what', [
   ['Database administrator (DBA)', 'keeps databases healthy', 'Tomás.'],
   ['Data engineer', 'builds the pipelines', 'Dev.'],
   ['Data analyst', 'answers the questions', 'Meera.']]],
 ]},
 { id: 'rel', label: ["Relational data","and SQL"], name: 'Relational data and SQL', tone: 'violet', ch: 'Chapter 03', q: 'How do tables fit together, and how do we ask them questions?', groups: [
  ['Tables and keys', 'the building blocks', [
   ['Relational data', 'related tables', 'stores, menu_items, orders and order_lines, linked by their keys.'],
   ['Row (record)', 'one entry', 'One order.'],
   ['Column (field, attribute)', 'one property', 'store_id.'],
   ['Primary key', 'identifies each row', 'order_id.'],
   ['Foreign key', 'points to another table', 'orders.store_id → stores.store_id.'],
   ['Composite key', 'several columns together', '(order_id, line_no).'],
   ['Surrogate key', 'a made-up id', 'store_key 3 in dim_store: a number the warehouse invents, so S03 can change name and keep its history.'],
   ['NULL', 'unknown or not applicable', 'customer_id for a walk-in cash sale.']]],
  ['Designing the model', 'shape before content', [
   ['Entity-relationship (ER) diagram', 'tables and links drawn', 'stores, menu_items, orders, order_lines.'],
   ['Junction table', 'resolves many-to-many', 'order_lines links orders and menu items.'],
   ['Normalisation', 'store each fact once', 'City lives in stores, not on every order.'],
   ['Denormalisation', 'repeat on purpose for speed', 'A wide gold table for a report.']]],
  ['Speaking SQL', 'the statements', [
   ['SQL', 'the standard language', 'SELECT city, SUM(...) FROM ...'],
   ['DDL', 'define structure', 'CREATE TABLE orders (...).'],
   ['DML', 'read and change rows', 'INSERT, UPDATE, DELETE, SELECT.'],
   ['DCL', 'grant permissions', 'GRANT SELECT to Meera.'],
   ['T-SQL (Transact-SQL)', 'Microsoft’s dialect', 'SELECT TOP 5, on your laptop and in Azure SQL.'],
   ['GROUP BY', 'piles for aggregates', 'Revenue per city.'],
   ['Join', 'combine on keys', 'orders JOIN stores for the city.']]],
  ['Guarding and speeding up', 'database objects', [
   ['Constraint', 'rules on every row', 'CHECK (quantity > 0) rejects order 10018.'],
   ['View', 'a saved query', 'v_revenue_by_city.'],
   ['Index', 'fast look-ups', 'On orders(store_id).'],
   ['Stored procedure', 'saved, named statements', 'A nightly clean-up routine.']]],
  ['Your own SQL Server', 'where the labs run', [
   ['SQL Server Developer edition', 'free, full, for learning', 'KettleLab on your laptop.'],
   ['Docker container', 'SQL Server on a Mac', 'kettle-sql, listening on port 1433 (the door number SQL Server answers on).'],
   ['sqlcmd', 'SQL from the terminal', 'sqlcmd -S localhost -E -i build.sql'],
   ['Staging table', 'land first, clean later', 'stg.orders, every column text.'],
   ['BULK INSERT', 'load a whole file', 'orders.csv into stg.orders in one statement.']]],
 ]},
 { id: 'azrel', label: ["Relational data","on Azure"], name: 'Relational data on Azure', tone: 'accent', ch: 'Chapter 04', q: 'Where do relational databases live in the cloud, and how are they kept safe?', groups: [
  ['Cloud basics', 'how Azure is organised', [
   ['Region', 'where datacentres are', 'Central India for Kettle.'],
   ['Availability zone', 'separate buildings in a region', 'Survive one datacentre failing.'],
   ['Subscription', 'the billing boundary', 'Kettle’s company subscription.'],
   ['Resource group', 'a box you can throw away', 'rg-data-decoded.'],
   ['IaaS, PaaS, SaaS', 'who manages what', 'SQL on a VM vs Azure SQL Database vs Power BI.']]],
  ['The services', 'choosing a database', [
   ['Azure SQL Database', 'fully managed', 'kettledb in Lab 04.'],
   ['Azure SQL Managed Instance', 'near-full SQL Server', 'Moving an old on-site server.'],
   ['SQL Server on Azure Virtual Machines', 'full control', 'Needs OS-level access.'],
   ['Elastic pool', 'shared compute', 'One database per city with different peaks.'],
   ['Serverless (compute tier)', 'scales and pauses', 'A dev database idle at night.'],
   ['vCore and DTU', 'two ways to buy', 'vCore: you pick the processors and memory, like ordering à la carte. DTU: one ready-made bundle, like a thali. Kettle starts small on the free offer in Lab 04.']]],
  ['Safe and available', 'security and recovery', [
   ['Firewall rule', 'allow listed addresses', 'Your laptop’s IP in Lab 04.'],
   ['Private endpoint', 'no public internet', 'The app reaches the database privately.'],
   ['Microsoft Entra ID', 'cloud identity', 'Sign in as yourself, not a shared login.'],
   ['Transparent data encryption (TDE)', 'encrypted at rest', 'On by default.'],
   ['Point-in-time restore', 'rewind to a moment', 'Undo yesterday’s bad UPDATE.'],
   ['RPO and RTO', 'loss and downtime targets', '“At most 5 minutes of orders lost.”'],
   ['Geo-replication', 'a copy in another region', 'Mumbai outage, Pune keeps selling.'],
   ['Connection string', 'how apps connect', 'server.database.windows.net, port 1433.'],
   ['Budget (Azure)', 'spending alerts', 'Set before Lab 04.']]],
 ]},
 { id: 'nosql', label: ["Non-relational","data on Azure"], name: 'Non-relational data on Azure', tone: 'amber', ch: 'Chapter 05', q: 'Where does data go when it does not fit tables?', groups: [
  ['NoSQL models', 'four other shapes', [
   ['Non-relational (NoSQL) data', 'not in related tables', 'App events: each one is a JSON document with its own fields.'],
   ['Key-value store', 'look up by key', 'Device settings per fridge.'],
   ['Document database', 'flexible JSON records', 'App events.'],
   ['Column-family database', 'wide, sparse rows at scale', 'Billions of sensor readings.'],
   ['Graph database', 'things and connections', 'Customers who refer friends.'],
   ['Schema-on-read', 'structure applied later', 'Raw files in the lake.']]],
  ['Azure Storage', 'files and objects', [
   ['Storage account', 'the container for it all', 'kettlelake… in Lab 05.'],
   ['Redundancy (LRS, ZRS, GRS, GZRS)', 'how many copies, where', 'LRS for a lab, GZRS for finance archives.'],
   ['Blob', 'any file as an object', 'Receipt photos.'],
   ['Access tier', 'hot to archive', 'Old CCTV clips move to archive.'],
   ['Shared access signature (SAS)', 'time-limited link', 'Let a supplier upload one file.'],
   ['Hierarchical namespace', 'real folders', 'raw/sales/2026/11/02.'],
   ['Azure Data Lake Storage Gen2', 'storage for lakes', 'The bronze layer.'],
   ['Azure Files', 'network drive', 'Head-office shared folder.'],
   ['Azure Table storage', 'simple key-value', 'Fridge configuration.']]],
  ['Azure Cosmos DB', 'global NoSQL', [
   ['Azure Cosmos DB', 'multi-model, global', 'The app’s event store.'],
   ['Container (Cosmos DB)', 'holds items', 'appEvents.'],
   ['Partition key', 'spreads the load', '/user/customer_id.'],
   ['Request unit (RU)', 'cost of each operation', 'Every Cosmos DB read or write costs RUs. In Lab 05, Query Stats shows the charge: filtering on the partition key reads one partition and costs less.'],
   ['Consistency level', 'how fresh reads are', 'Session for the app.']]],
 ]},
 { id: 'conn', label: ["Azure services,","connected"], name: 'Azure data services, connected', tone: 'green', ch: 'Chapter 07', q: 'How do all these services work together inside one real app?', groups: [
  ['Where things live', 'the Azure hierarchy', [
   ['Management group', 'rules for many subscriptions', 'Kettle’s production and test subscriptions under one policy.'],
   ['App Service plan', 'the servers you pay for', 'plan-kettle-prod hosts the API and the website.'],
   ['Azure App Service', 'runs your web code', 'app-kettle-api, the brain behind the app.']]],
  ['How services talk', 'safely, without passwords', [
   ['Managed identity', 'an ID for a service', 'The API signs in to Azure SQL with no password in code.'],
   ['Azure Key Vault', 'a safe for secrets', 'The payment gateway key lives here.']]],
  ['Inside one order', 'login to delivered chai', [
   ['Cache', 'remember it briefly', 'The menu, served a thousand times without asking the database.'],
   ['Azure Cache for Redis', 'in-memory key-value', 'One-time passwords that expire in five minutes.'],
   ['Azure Front Door', 'fast images everywhere', 'Menu photos from Blob Storage, cached near customers.'],
   ['Azure AI Search', 'search with typos', '“masla chai” still finds Masala Chai.'],
   ['Azure Service Bus', 'reliable messages', '“Order 1042 paid” handed to the kitchen system.']]],
  ['Data on the move', 'from the app to analytics', [
   ['Azure IoT Hub', 'knows every device', 'Each fridge sensor signs in with its own identity.'],
   ['Azure Synapse Link', 'operational to analytical', 'Cosmos DB app events analysed without slowing the app.'],
   ['Mirroring (Microsoft Fabric)', 'a live copy in OneLake', 'Azure SQL orders mirrored for the finance report.']]],
 ]},
 { id: 'ana', label: ["Analytics, visuals","and beyond"], name: 'Analytics, visualisation and beyond', tone: 'rose', ch: 'Chapters 06, 08, 09', q: 'How does data become decisions, and where do you go next?', groups: [
  ['Modelling for analysis', 'shape for questions', [
   ['Data warehouse', 'integrated history', 'Kettle’s sales history, cleaned.'],
   ['Star schema', 'facts in the middle', 'fact_sales with four dimensions.'],
   ['Fact', 'measurable events', 'One row per order line.'],
   ['Dimension', 'context to slice by', 'dim_store, dim_date.'],
   ['Grain', 'what one row means', 'One order line.'],
   ['Snowflake schema', 'dimensions split further', 'dim_store pointing to a city table, which points to a region table.'],
   ['Slowly changing dimension', 'history of changes', 'A café renamed in 2027.']]],
  ['Lakes and lakehouses', 'open files, warehouse behaviour', [
   ['Data lake', 'everything, as files', 'All raw exports.'],
   ['Lakehouse', 'lake + tables + SQL', 'lh_kettle in Lab 06.'],
   ['Delta Lake', 'transactions on Parquet', 'lh_kettle’s tables in Lab 06 are Delta tables: Parquet files plus a log, so a half-finished load never shows up in a report.'],
   ['Medallion architecture', 'bronze, silver, gold', 'The bronze, silver and gold layers in Lab 06.'],
   ['Apache Spark', 'parallel processing', 'Cleaning a year of orders.'],
   ['Notebook', 'code, results and notes together', 'The optional Lab 06 notebook asks “revenue by city” in PySpark.'],
   ['Orchestration', 'run the steps in order', 'At 2 am: copy orders to bronze, then build silver, then gold, then refresh the report.']]],
  ['Platforms and real time', 'Azure and Fabric services', [
   ['Microsoft Fabric', 'all-in-one analytics', 'Kettle’s future platform.'],
   ['OneLake', 'one lake for everyone', 'No copies per team.'],
   ['Azure Data Factory', 'pipelines', 'Nightly sales load.'],
   ['Azure Databricks', 'Spark lakehouse', 'If Kettle hires data scientists who already know Spark, they could build the lakehouse here instead of in Fabric.'],
   ['Azure Synapse Analytics', 'earlier integrated service', 'Kettle would only keep it if an older warehouse already ran there; new work goes to Fabric.'],
   ['Azure Event Hubs', 'event intake', 'Fridge readings arrive here.'],
   ['Azure Stream Analytics', 'SQL on a live stream', 'Average each fridge over 5 minutes; above 5 °C, raise an alert.'],
   ['KQL (Kusto Query Language)', 'fast queries on events', 'In Fabric: “show every fridge reading above 5 °C in the last hour”.'],
   ['Workspace (Fabric / Power BI)', 'a team’s shared area', 'The Kettle analytics workspace holds lh_kettle and the sales report.'],
   ['Real-Time Intelligence', 'streaming in Fabric', 'Fridge alert in seconds.'],
   ['Microsoft Purview', 'governance and lineage', 'Which report uses customer ids?'],
   ['Data lineage', 'where a number came from', 'Report total ← gold table ← silver ← orders.csv from the tills.']]],
  ['Visualising', 'from model to insight', [
   ['Power BI', 'reports and dashboards', 'Anika’s 8 am sales page.'],
   ['Power Query', 'clean data before the model', 'In Lab 08, every click on orders.csv is saved as an Applied Step and replayed at refresh.'],
   ['Semantic model', 'tables, relationships, measures', 'orders, stores, menu, Date.'],
   ['DAX', 'formula language', 'Total Revenue = SUMX(...)'],
   ['Measure', 'calculated on the fly', 'Avg Order Value ₹170.52.'],
   ['Calculated column', 'worked out row by row, then stored', 'A Weekday column on the Date table: Monday, Tuesday…'],
   ['Filter context', 'why numbers change', 'Click Mumbai, every visual updates.'],
   ['Row-level security (RLS)', 'see only your rows', 'Sam sees only Baner.'],
   ['Pre-attentive attributes', 'what the eye sees first', 'Bar length for comparing cities.'],
   ['Report and dashboard', 'pages vs pinned tiles', 'The Lab 08 report has pages to click through; a dashboard would pin its headline numbers on one screen for Anika at 8 am.']]],
  ['Your path', 'after DP-900', [
   ['Certification renewal', 'staying current', 'Free yearly assessment for associate certifications.'],
   ['Portfolio project', 'proof of skill', 'A Kettle lakehouse and report on GitHub.']]],
 ]},
];
