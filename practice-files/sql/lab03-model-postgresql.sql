/* =====================================================================
   Data, Decoded · Lab 03 · kettlemodel, rebuilt in one go (PostgreSQL)
   ---------------------------------------------------------------------
   What it does: empties the kettlemodel database, creates the four
   tables with named rules (Exercise 3.2), and loads the three clean
   CSV files through a staging area (Exercise 3.3, box A).
   Written for PostgreSQL 17. Safe to run more than once.

   Before you run it:
   1. Put stores.csv, menu.csv and orders-clean.csv in your working folder.
   2. The database kettlemodel must exist. If it doesn't, connect to the
      postgres database and run:   CREATE DATABASE kettlemodel;
      Then connect to kettlemodel (PostgreSQL has no USE: in VS Code pick
      kettlemodel in the connection, or type  \c kettlemodel  in psql).
   3. Windows: the paths below use C:/kettle/ . Nothing to change.
      macOS:   replace  'C:/kettle/  with  '/Users/<you>/kettle/  (three places)
      Linux:   replace it with  '/home/<you>/kettle/
      Docker:  replace it with  '/kettle/
      The server itself reads the files, so it needs read access to the
      folder (the setup page covers this).
   4. Run the whole file in VS Code while connected to kettlemodel, or:
      psql -U postgres -d kettlemodel -f lab03-model-postgresql.sql

   Expected at the end: stores 12 · menu_items 10 · orders 27 · order_lines 27
   All data is fictional.
   ===================================================================== */

-- ---------- start clean (CASCADE also removes views built on the tables) ----------
DROP TABLE IF EXISTS order_lines, orders, menu_items, stores CASCADE;
DROP SCHEMA IF EXISTS stg CASCADE;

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
    price_inr  NUMERIC(8,2)  NOT NULL,
    is_veg     BOOLEAN       NOT NULL,
    CONSTRAINT pk_menu_items PRIMARY KEY (item_id),
    CONSTRAINT ck_menu_price CHECK (price_inr >= 0)
);

-- PostgreSQL compares text case-sensitively by default: no COLLATE needed
CREATE TABLE orders (
    order_id        INT           NOT NULL,
    order_ts        TIMESTAMP(0)  NOT NULL,
    store_id        VARCHAR(10)   NOT NULL,
    channel         VARCHAR(10)   NOT NULL,
    payment_method  VARCHAR(10)   NOT NULL,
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
    unit_price_inr  NUMERIC(8,2)  NOT NULL,
    CONSTRAINT pk_order_lines    PRIMARY KEY (order_id, line_no),
    CONSTRAINT fk_lines_order    FOREIGN KEY (order_id) REFERENCES orders (order_id),
    CONSTRAINT fk_lines_item     FOREIGN KEY (item_id)  REFERENCES menu_items (item_id),
    CONSTRAINT ck_lines_quantity CHECK (quantity > 0)
);

-- ---------- Exercise 3.3 · staging area ----------
CREATE SCHEMA stg;
CREATE TABLE stg.stores (
    store_id TEXT, store_name TEXT, city TEXT,
    opened_on TEXT, seats TEXT, has_drive_thru TEXT);
CREATE TABLE stg.menu_items (
    item_id TEXT, item_name TEXT, category TEXT,
    price_inr TEXT, is_veg TEXT);
CREATE TABLE stg.orders (
    order_id TEXT, order_ts TEXT, store_id TEXT,
    channel TEXT, item_id TEXT, quantity TEXT,
    unit_price_inr TEXT, payment_method TEXT, customer_id TEXT);

COPY stg.stores     FROM 'C:/kettle/stores.csv'       WITH (FORMAT csv, HEADER true);
COPY stg.menu_items FROM 'C:/kettle/menu.csv'         WITH (FORMAT csv, HEADER true);
COPY stg.orders     FROM 'C:/kettle/orders-clean.csv' WITH (FORMAT csv, HEADER true);

-- ---------- staging → real tables, parents first ----------
INSERT INTO stores (store_id, store_name, city, opened_on, seats, has_drive_thru)
SELECT store_id, store_name, city, CAST(opened_on AS date), CAST(seats AS int),
       CASE has_drive_thru WHEN 'true' THEN true WHEN 'false' THEN false END
FROM stg.stores;

INSERT INTO menu_items (item_id, item_name, category, price_inr, is_veg)
SELECT item_id, item_name, category, CAST(price_inr AS numeric(8,2)),
       CASE is_veg WHEN 'true' THEN true WHEN 'false' THEN false END
FROM stg.menu_items;

INSERT INTO orders (order_id, order_ts, store_id, channel, payment_method, customer_id)
SELECT CAST(order_id AS int), CAST(order_ts AS timestamp(0)),
       store_id, channel, payment_method, NULLIF(customer_id, '')
FROM stg.orders;

INSERT INTO order_lines (order_id, line_no, item_id, quantity, unit_price_inr)
SELECT CAST(order_id AS int), 1, item_id, CAST(quantity AS int), CAST(unit_price_inr AS numeric(8,2))
FROM stg.orders;

-- ---------- check: 12 · 10 · 27 · 27 ----------
SELECT (SELECT COUNT(*) FROM stores)      AS stores,
       (SELECT COUNT(*) FROM menu_items)  AS menu_items,
       (SELECT COUNT(*) FROM orders)      AS orders,
       (SELECT COUNT(*) FROM order_lines) AS order_lines;
