/* =========================================================
   Kettle & Co. sample database for Azure Database for MySQL
   flexible server (MySQL 8.4) · Data, Decoded · Lab 04
   Fictional training data. The MySQL twin of kettle-azure-sql.sql.

   In MySQL a "schema" and a "database" are the same thing, so this
   script creates the database kettledb itself and switches to it.
   Safe to run more than once: it drops and recreates the tables.
   ========================================================= */

CREATE DATABASE IF NOT EXISTS kettledb;
USE kettledb;

DROP TABLE IF EXISTS order_lines;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS menu_items;
DROP TABLE IF EXISTS stores;

CREATE TABLE stores (
    store_id        CHAR(3)        NOT NULL PRIMARY KEY,
    store_name      VARCHAR(100)   NOT NULL,
    city            VARCHAR(50)    NOT NULL,
    opened_on       DATE           NOT NULL,
    seats           INT            NOT NULL CHECK (seats > 0),
    has_drive_thru  BOOLEAN        NOT NULL
);

CREATE TABLE menu_items (
    item_id    CHAR(3)       NOT NULL PRIMARY KEY,
    item_name  VARCHAR(100)  NOT NULL,
    category   VARCHAR(30)   NOT NULL,
    price_inr  DECIMAL(8,2)  NOT NULL CHECK (price_inr >= 0),
    is_veg     BOOLEAN       NOT NULL
);

-- MySQL ignores REFERENCES written next to a column, so the foreign keys
-- are written as separate FOREIGN KEY lines at the end of each table.
CREATE TABLE orders (
    order_id        INT           NOT NULL PRIMARY KEY,
    order_ts        DATETIME      NOT NULL,
    store_id        CHAR(3)       NOT NULL,
    channel         VARCHAR(10)   NOT NULL CHECK (channel IN ('till', 'app', 'delivery')),
    payment_method  VARCHAR(10)   NOT NULL CHECK (payment_method IN ('UPI', 'card', 'cash')),
    customer_id     VARCHAR(10)   NULL,     -- walk-in cash customers have no id
    FOREIGN KEY (store_id) REFERENCES stores (store_id)
);

CREATE TABLE order_lines (
    order_id        INT           NOT NULL,
    line_no         INT           NOT NULL,
    item_id         CHAR(3)       NOT NULL,
    quantity        INT           NOT NULL CHECK (quantity > 0),
    unit_price_inr  DECIMAL(8,2)  NOT NULL,
    CONSTRAINT pk_order_lines PRIMARY KEY (order_id, line_no),
    FOREIGN KEY (order_id) REFERENCES orders (order_id),
    FOREIGN KEY (item_id)  REFERENCES menu_items (item_id)
);

INSERT INTO stores (store_id, store_name, city, opened_on, seats, has_drive_thru) VALUES
    ('S01', 'Kettle & Co. Koregaon Park', 'Pune', '2019-04-12', 48, 0),
    ('S02', 'Kettle & Co. Baner', 'Pune', '2021-08-01', 36, 1),
    ('S03', 'Kettle & Co. Indiranagar', 'Bengaluru', '2020-01-20', 52, 0),
    ('S04', 'Kettle & Co. Whitefield', 'Bengaluru', '2022-11-05', 40, 1),
    ('S05', 'Kettle & Co. HSR Layout', 'Bengaluru', '2023-06-18', 30, 0),
    ('S06', 'Kettle & Co. Connaught Place', 'Delhi', '2018-09-30', 60, 0),
    ('S07', 'Kettle & Co. Saket', 'Delhi', '2021-02-14', 44, 0),
    ('S08', 'Kettle & Co. Dwarka', 'Delhi', '2024-03-09', 38, 1),
    ('S09', 'Kettle & Co. Bandra', 'Mumbai', '2019-12-01', 42, 0),
    ('S10', 'Kettle & Co. Andheri', 'Mumbai', '2020-10-10', 50, 1),
    ('S11', 'Kettle & Co. Powai', 'Mumbai', '2023-01-25', 34, 0),
    ('S12', 'Kettle & Co. Lower Parel', 'Mumbai', '2025-07-07', 46, 0);

INSERT INTO menu_items (item_id, item_name, category, price_inr, is_veg) VALUES
    ('M01', 'Masala Chai', 'Tea', 60, 1),
    ('M02', 'Ginger Lemon Tea', 'Tea', 70, 1),
    ('M03', 'Kashmiri Kahwa', 'Tea', 110, 1),
    ('M04', 'Iced Peach Tea', 'Cold drinks', 120, 1),
    ('M05', 'Filter Coffee', 'Coffee', 80, 1),
    ('M06', 'Cold Coffee', 'Cold drinks', 140, 1),
    ('M07', 'Vada Pav', 'Snacks', 50, 1),
    ('M08', 'Paneer Puff', 'Snacks', 65, 1),
    ('M09', 'Chicken Sandwich', 'Snacks', 150, 0),
    ('M10', 'Bun Maska', 'Snacks', 45, 1);

INSERT INTO orders (order_id, order_ts, store_id, channel, payment_method, customer_id) VALUES
    (10001, '2026-11-02 08:05:12', 'S01', 'till', 'UPI', 'C1042'),
    (10002, '2026-11-02 08:07:40', 'S01', 'till', 'cash', NULL),
    (10003, '2026-11-02 08:15:03', 'S03', 'app', 'card', 'C2210'),
    (10004, '2026-11-02 08:21:55', 'S06', 'till', 'UPI', 'C3307'),
    (10005, '2026-11-02 08:22:10', 'S09', 'delivery', 'card', 'C4120'),
    (10006, '2026-11-02 08:30:41', 'S02', 'app', 'UPI', 'C1043'),
    (10007, '2026-11-02 08:31:02', 'S04', 'till', 'cash', NULL),
    (10008, '2026-11-02 08:45:19', 'S06', 'till', 'card', 'C3301'),
    (10009, '2026-11-02 08:52:33', 'S10', 'app', 'UPI', 'C4188'),
    (10010, '2026-11-02 09:01:07', 'S07', 'till', 'UPI', 'C3315'),
    (10011, '2026-11-02 09:03:58', 'S03', 'till', 'UPI', 'C2210'),
    (10012, '2026-11-02 09:10:12', 'S11', 'delivery', 'card', 'C4402'),
    (10013, '2026-11-02 09:12:44', 'S05', 'app', 'UPI', 'C2299'),
    (10014, '2026-11-02 09:20:00', 'S12', 'till', 'cash', NULL),
    (10015, '2026-11-02 09:25:31', 'S08', 'till', 'UPI', 'C3390'),
    (10016, '2026-11-02 09:31:15', 'S01', 'app', 'card', 'C1077'),
    (10017, '2026-11-02 09:40:09', 'S09', 'till', 'UPI', 'C4121'),
    (10019, '2026-11-02 09:50:27', 'S04', 'app', 'UPI', 'C2305'),
    (10020, '2026-11-02 09:55:00', 'S06', 'till', 'cash', NULL),
    (10021, '2026-11-02 10:02:18', 'S10', 'delivery', 'card', 'C4190'),
    (10024, '2026-11-02 10:15:59', 'S03', 'app', 'UPI', 'C2234'),
    (10025, '2026-11-02 10:20:20', 'S11', 'till', 'UPI', 'C4403'),
    (10026, '2026-11-02 10:26:08', 'S05', 'till', 'cash', NULL),
    (10027, '2026-11-02 10:31:44', 'S08', 'app', 'card', 'C3392'),
    (10028, '2026-11-02 10:40:13', 'S12', 'delivery', 'UPI', 'C4510'),
    (10029, '2026-11-02 10:44:37', 'S09', 'till', 'UPI', 'C4122'),
    (10030, '2026-11-02 10:50:01', 'S02', 'till', 'UPI', 'C1044');

INSERT INTO order_lines (order_id, line_no, item_id, quantity, unit_price_inr) VALUES
    (10001, 1, 'M01', 2, 60),
    (10002, 1, 'M07', 3, 50),
    (10003, 1, 'M05', 1, 80),
    (10004, 1, 'M02', 2, 70),
    (10005, 1, 'M06', 2, 140),
    (10006, 1, 'M01', 1, 60),
    (10007, 1, 'M10', 4, 45),
    (10008, 1, 'M09', 1, 150),
    (10009, 1, 'M04', 2, 120),
    (10010, 1, 'M08', 2, 65),
    (10011, 1, 'M01', 6, 60),
    (10012, 1, 'M03', 1, 110),
    (10013, 1, 'M05', 2, 80),
    (10014, 1, 'M07', 2, 50),
    (10015, 1, 'M02', 1, 70),
    (10016, 1, 'M06', 1, 140),
    (10017, 1, 'M01', 3, 60),
    (10019, 1, 'M04', 1, 120),
    (10020, 1, 'M10', 2, 45),
    (10021, 1, 'M09', 2, 150),
    (10024, 1, 'M03', 1, 110),
    (10025, 1, 'M07', 5, 50),
    (10026, 1, 'M02', 2, 70),
    (10027, 1, 'M06', 1, 140),
    (10028, 1, 'M04', 3, 120),
    (10029, 1, 'M08', 2, 65),
    (10030, 1, 'M01', 2, 60);


/* Check: expect 12 stores, 10 menu items, 27 orders, 27 order lines, revenue 4410.00 */
SELECT (SELECT COUNT(*) FROM stores)      AS stores,
       (SELECT COUNT(*) FROM menu_items)  AS menu_items,
       (SELECT COUNT(*) FROM orders)      AS orders,
       (SELECT COUNT(*) FROM order_lines) AS order_lines,
       (SELECT SUM(quantity * unit_price_inr) FROM order_lines) AS revenue_inr;
