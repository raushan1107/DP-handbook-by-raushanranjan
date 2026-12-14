/* =====================================================================
   Data, Decoded · Lab 03 · kettlemodel, rebuilt in one go (MySQL)
   ---------------------------------------------------------------------
   What it does: drops and recreates the kettlemodel database, creates the
   four tables with named rules (Exercise 3.2), and loads the three clean
   CSV files through a staging area (Exercise 3.3, box A).
   Written for MySQL 8.4. MySQL has no schemas inside a database, so the
   staging tables are called stg_stores, stg_menu_items and stg_orders.

   Before you run it:
   1. Put stores.csv, menu.csv and orders-clean.csv in your working folder.
   2. The server may only read files from the folder named in its
      secure_file_priv setting (the setup page sets it to your kettle folder).
      Check with:  SELECT @@secure_file_priv;
   3. Windows: the paths below use C:/kettle/ (forward slashes). Nothing to change.
      macOS:   replace  'C:/kettle/  with  '/Users/<you>/kettle/  (three places)
      Linux:   replace it with  '/home/<you>/kettle/
      Docker:  replace it with  '/kettle/
   4. Open the file in MySQL Workbench (File > Open SQL Script) and run all
      of it with the lightning-bolt Execute button, or in a terminal:
      mysql -h 127.0.0.1 -u root -p < lab03-model-mysql.sql

   Expected at the end: stores 12 · menu_items 10 · orders 27 · order_lines 27
   All data is fictional.
   ===================================================================== */

DROP DATABASE IF EXISTS kettlemodel;
CREATE DATABASE kettlemodel;
USE kettlemodel;

-- ---------- Exercise 3.2 · the four tables ----------
CREATE TABLE stores (
    store_id        VARCHAR(10)   NOT NULL,
    store_name      VARCHAR(60)   NOT NULL,
    city            VARCHAR(40)   NOT NULL,
    opened_on       DATE          NOT NULL,
    seats           INT           NOT NULL,
    has_drive_thru  BOOLEAN       NOT NULL,
    CONSTRAINT pk_stores       PRIMARY KEY (store_id),
    CONSTRAINT ck_stores_seats CHECK (seats > 0)
);

CREATE TABLE menu_items (
    item_id    VARCHAR(10)   NOT NULL,
    item_name  VARCHAR(60)   NOT NULL,
    category   VARCHAR(40)   NOT NULL,
    price_inr  DECIMAL(8,2)  NOT NULL,
    is_veg     BOOLEAN       NOT NULL,
    CONSTRAINT pk_menu_items PRIMARY KEY (item_id),
    CONSTRAINT ck_menu_price CHECK (price_inr >= 0)
);

CREATE TABLE orders (
    order_id        INT           NOT NULL,
    order_ts        DATETIME      NOT NULL,
    store_id        VARCHAR(10)   NOT NULL,
    channel         VARCHAR(10)   COLLATE utf8mb4_0900_as_cs NOT NULL,
    payment_method  VARCHAR(10)   COLLATE utf8mb4_0900_as_cs NOT NULL,
    customer_id     VARCHAR(10)   NULL,
    CONSTRAINT pk_orders         PRIMARY KEY (order_id),
    CONSTRAINT fk_orders_store   FOREIGN KEY (store_id) REFERENCES stores (store_id),
    CONSTRAINT ck_orders_channel CHECK (channel IN ('till', 'app', 'delivery')),
    CONSTRAINT ck_orders_payment CHECK (payment_method IN ('UPI', 'card', 'cash'))
);

CREATE TABLE order_lines (
    order_id        INT           NOT NULL,
    line_no         INT           NOT NULL,
    item_id         VARCHAR(10)   NOT NULL,
    quantity        INT           NOT NULL,
    unit_price_inr  DECIMAL(8,2)  NOT NULL,
    CONSTRAINT pk_order_lines    PRIMARY KEY (order_id, line_no),
    CONSTRAINT fk_lines_order    FOREIGN KEY (order_id) REFERENCES orders (order_id),
    CONSTRAINT fk_lines_item     FOREIGN KEY (item_id)  REFERENCES menu_items (item_id),
    CONSTRAINT ck_lines_quantity CHECK (quantity > 0)
);

-- ---------- Exercise 3.3 · staging area (stg_ prefix instead of a schema) ----------
CREATE TABLE stg_stores (
    store_id VARCHAR(20), store_name VARCHAR(100), city VARCHAR(50),
    opened_on VARCHAR(20), seats VARCHAR(10), has_drive_thru VARCHAR(10));
CREATE TABLE stg_menu_items (
    item_id VARCHAR(20), item_name VARCHAR(100), category VARCHAR(50),
    price_inr VARCHAR(20), is_veg VARCHAR(10));
CREATE TABLE stg_orders (
    order_id VARCHAR(20), order_ts VARCHAR(30), store_id VARCHAR(20),
    channel VARCHAR(20), item_id VARCHAR(20), quantity VARCHAR(10),
    unit_price_inr VARCHAR(20), payment_method VARCHAR(20), customer_id VARCHAR(20));

LOAD DATA INFILE 'C:/kettle/stores.csv' INTO TABLE stg_stores
FIELDS TERMINATED BY ',' OPTIONALLY ENCLOSED BY '"' LINES TERMINATED BY '\n' IGNORE 1 LINES;
LOAD DATA INFILE 'C:/kettle/menu.csv' INTO TABLE stg_menu_items
FIELDS TERMINATED BY ',' OPTIONALLY ENCLOSED BY '"' LINES TERMINATED BY '\n' IGNORE 1 LINES;
LOAD DATA INFILE 'C:/kettle/orders-clean.csv' INTO TABLE stg_orders
FIELDS TERMINATED BY ',' OPTIONALLY ENCLOSED BY '"' LINES TERMINATED BY '\n' IGNORE 1 LINES;

-- ---------- staging → real tables, parents first ----------
INSERT INTO stores (store_id, store_name, city, opened_on, seats, has_drive_thru)
SELECT store_id, store_name, city, STR_TO_DATE(opened_on, '%Y-%m-%d'), CAST(seats AS SIGNED),
       CASE has_drive_thru WHEN 'true' THEN TRUE WHEN 'false' THEN FALSE END
FROM stg_stores;

INSERT INTO menu_items (item_id, item_name, category, price_inr, is_veg)
SELECT item_id, item_name, category, CAST(price_inr AS DECIMAL(8,2)),
       CASE is_veg WHEN 'true' THEN TRUE WHEN 'false' THEN FALSE END
FROM stg_menu_items;

INSERT INTO orders (order_id, order_ts, store_id, channel, payment_method, customer_id)
SELECT CAST(order_id AS SIGNED), STR_TO_DATE(order_ts, '%Y-%m-%d %H:%i:%s'),
       store_id, channel, payment_method, NULLIF(customer_id, '')
FROM stg_orders;

INSERT INTO order_lines (order_id, line_no, item_id, quantity, unit_price_inr)
SELECT CAST(order_id AS SIGNED), 1, item_id, CAST(quantity AS SIGNED), CAST(unit_price_inr AS DECIMAL(8,2))
FROM stg_orders;

-- ---------- check: 12 · 10 · 27 · 27 ----------
SELECT (SELECT COUNT(*) FROM stores)      AS stores,
       (SELECT COUNT(*) FROM menu_items)  AS menu_items,
       (SELECT COUNT(*) FROM orders)      AS orders,
       (SELECT COUNT(*) FROM order_lines) AS order_lines;
