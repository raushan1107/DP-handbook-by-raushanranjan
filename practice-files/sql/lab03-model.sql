/* =====================================================================
   Data, Decoded · Lab 03 · KettleModel, rebuilt in one go
   ---------------------------------------------------------------------
   What it does: drops and recreates the KettleModel database, creates the
   four tables with named rules (Exercise 3.2), and loads the three clean
   CSV files through a staging area (Exercise 3.3, box A).

   Before you run it:
   1. Put stores.csv, menu.csv and orders-clean.csv in your working folder.
   2. Windows: the paths below use C:\kettle\ . Nothing to change.
      macOS (Docker): replace  'C:\kettle\  with  '/kettle/  (three places)
      and delete the three  , CODEPAGE = '65001'  parts.
   3. Run the whole file (Ctrl/Cmd + Shift + E in VS Code), or:
      sqlcmd -S localhost -E -i lab03-model.sql              (Windows)
      sqlcmd -S localhost,1433 -U sa -i lab03-model.sql      (Docker)

   Expected at the end: stores 12 · menu_items 10 · orders 27 · order_lines 27
   All data is fictional.
   ===================================================================== */

USE master;
GO
IF DB_ID('KettleModel') IS NOT NULL
BEGIN
    ALTER DATABASE KettleModel SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
    DROP DATABASE KettleModel;
END
GO
CREATE DATABASE KettleModel;
GO
USE KettleModel;
GO

-- ---------- Exercise 3.2 · the four tables ----------
CREATE TABLE dbo.stores (
    store_id        VARCHAR(10)   NOT NULL,
    store_name      NVARCHAR(60)  NOT NULL,
    city            NVARCHAR(40)  NOT NULL,
    opened_on       DATE          NOT NULL,
    seats           INT           NOT NULL,
    has_drive_thru  BIT           NOT NULL,
    CONSTRAINT pk_stores       PRIMARY KEY (store_id),
    CONSTRAINT ck_stores_seats CHECK (seats > 0)
);

CREATE TABLE dbo.menu_items (
    item_id    VARCHAR(10)   NOT NULL,
    item_name  NVARCHAR(60)  NOT NULL,
    category   NVARCHAR(40)  NOT NULL,
    price_inr  DECIMAL(8,2)  NOT NULL,
    is_veg     BIT           NOT NULL,
    CONSTRAINT pk_menu_items PRIMARY KEY (item_id),
    CONSTRAINT ck_menu_price CHECK (price_inr >= 0)
);

CREATE TABLE dbo.orders (
    order_id        INT           NOT NULL,
    order_ts        DATETIME2(0)  NOT NULL,
    store_id        VARCHAR(10)   NOT NULL,
    channel         VARCHAR(10)   COLLATE Latin1_General_CS_AS NOT NULL,
    payment_method  VARCHAR(10)   COLLATE Latin1_General_CS_AS NOT NULL,
    customer_id     VARCHAR(10)   NULL,
    CONSTRAINT pk_orders         PRIMARY KEY (order_id),
    CONSTRAINT fk_orders_store   FOREIGN KEY (store_id) REFERENCES dbo.stores (store_id),
    CONSTRAINT ck_orders_channel CHECK (channel IN ('till', 'app', 'delivery')),
    CONSTRAINT ck_orders_payment CHECK (payment_method IN ('UPI', 'card', 'cash'))
);

CREATE TABLE dbo.order_lines (
    order_id        INT           NOT NULL,
    line_no         INT           NOT NULL,
    item_id         VARCHAR(10)   NOT NULL,
    quantity        INT           NOT NULL,
    unit_price_inr  DECIMAL(8,2)  NOT NULL,
    CONSTRAINT pk_order_lines    PRIMARY KEY (order_id, line_no),
    CONSTRAINT fk_lines_order    FOREIGN KEY (order_id) REFERENCES dbo.orders (order_id),
    CONSTRAINT fk_lines_item     FOREIGN KEY (item_id)  REFERENCES dbo.menu_items (item_id),
    CONSTRAINT ck_lines_quantity CHECK (quantity > 0)
);
GO

-- ---------- Exercise 3.3 · staging area ----------
CREATE SCHEMA stg;
GO
CREATE TABLE stg.stores (
    store_id NVARCHAR(20), store_name NVARCHAR(100), city NVARCHAR(50),
    opened_on NVARCHAR(20), seats NVARCHAR(10), has_drive_thru NVARCHAR(10));
CREATE TABLE stg.menu_items (
    item_id NVARCHAR(20), item_name NVARCHAR(100), category NVARCHAR(50),
    price_inr NVARCHAR(20), is_veg NVARCHAR(10));
CREATE TABLE stg.orders (
    order_id NVARCHAR(20), order_ts NVARCHAR(30), store_id NVARCHAR(20),
    channel NVARCHAR(20), item_id NVARCHAR(20), quantity NVARCHAR(10),
    unit_price_inr NVARCHAR(20), payment_method NVARCHAR(20), customer_id NVARCHAR(20));

BULK INSERT stg.stores     FROM 'C:\kettle\stores.csv'
WITH (FORMAT = 'CSV', FIRSTROW = 2, FIELDQUOTE = '"', ROWTERMINATOR = '0x0a', CODEPAGE = '65001');
BULK INSERT stg.menu_items FROM 'C:\kettle\menu.csv'
WITH (FORMAT = 'CSV', FIRSTROW = 2, FIELDQUOTE = '"', ROWTERMINATOR = '0x0a', CODEPAGE = '65001');
BULK INSERT stg.orders     FROM 'C:\kettle\orders-clean.csv'
WITH (FORMAT = 'CSV', FIRSTROW = 2, FIELDQUOTE = '"', ROWTERMINATOR = '0x0a', CODEPAGE = '65001');
GO

-- ---------- staging → real tables, parents first ----------
INSERT INTO dbo.stores (store_id, store_name, city, opened_on, seats, has_drive_thru)
SELECT store_id, store_name, city, CONVERT(date, opened_on, 23), CONVERT(int, seats),
       CASE has_drive_thru WHEN 'true' THEN 1 WHEN 'false' THEN 0 END
FROM stg.stores;

INSERT INTO dbo.menu_items (item_id, item_name, category, price_inr, is_veg)
SELECT item_id, item_name, category, CONVERT(decimal(8,2), price_inr),
       CASE is_veg WHEN 'true' THEN 1 WHEN 'false' THEN 0 END
FROM stg.menu_items;

INSERT INTO dbo.orders (order_id, order_ts, store_id, channel, payment_method, customer_id)
SELECT CONVERT(int, order_id), CONVERT(datetime2(0), order_ts, 120),
       store_id, channel, payment_method, NULLIF(customer_id, '')
FROM stg.orders;

INSERT INTO dbo.order_lines (order_id, line_no, item_id, quantity, unit_price_inr)
SELECT CONVERT(int, order_id), 1, item_id, CONVERT(int, quantity), CONVERT(decimal(8,2), unit_price_inr)
FROM stg.orders;
GO

-- ---------- check: 12 · 10 · 27 · 27 ----------
SELECT (SELECT COUNT(*) FROM dbo.stores)      AS stores,
       (SELECT COUNT(*) FROM dbo.menu_items)  AS menu_items,
       (SELECT COUNT(*) FROM dbo.orders)      AS orders,
       (SELECT COUNT(*) FROM dbo.order_lines) AS order_lines;
GO
