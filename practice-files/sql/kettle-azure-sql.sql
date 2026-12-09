/* =========================================================
   Kettle & Co. sample database for Azure SQL Database (T-SQL)
   Data, Decoded · Lab 04 · fictional training data
   Safe to run more than once: it drops and recreates the tables.
   ========================================================= */

DROP TABLE IF EXISTS dbo.order_lines;
DROP TABLE IF EXISTS dbo.orders;
DROP TABLE IF EXISTS dbo.menu_items;
DROP TABLE IF EXISTS dbo.stores;

CREATE TABLE dbo.stores (
    store_id        CHAR(3)        NOT NULL PRIMARY KEY,
    store_name      NVARCHAR(100)  NOT NULL,
    city            NVARCHAR(50)   NOT NULL,
    opened_on       DATE           NOT NULL,
    seats           INT            NOT NULL CHECK (seats > 0),
    has_drive_thru  BIT            NOT NULL
);

CREATE TABLE dbo.menu_items (
    item_id    CHAR(3)       NOT NULL PRIMARY KEY,
    item_name  NVARCHAR(100) NOT NULL,
    category   NVARCHAR(30)  NOT NULL,
    price_inr  DECIMAL(8,2)  NOT NULL CHECK (price_inr >= 0),
    is_veg     BIT           NOT NULL
);

CREATE TABLE dbo.orders (
    order_id        INT           NOT NULL PRIMARY KEY,
    order_ts        DATETIME2(0)  NOT NULL,
    store_id        CHAR(3)       NOT NULL REFERENCES dbo.stores (store_id),
    channel         VARCHAR(10)   NOT NULL CHECK (channel IN ('till', 'app', 'delivery')),
    payment_method  VARCHAR(10)   NOT NULL CHECK (payment_method IN ('UPI', 'card', 'cash')),
    customer_id     VARCHAR(10)   NULL      -- walk-in cash customers have no id
);

CREATE TABLE dbo.order_lines (
    order_id        INT           NOT NULL REFERENCES dbo.orders (order_id),
    line_no         INT           NOT NULL,
    item_id         CHAR(3)       NOT NULL REFERENCES dbo.menu_items (item_id),
    quantity        INT           NOT NULL CHECK (quantity > 0),
    unit_price_inr  DECIMAL(8,2)  NOT NULL,
    CONSTRAINT pk_order_lines PRIMARY KEY (order_id, line_no)
);

INSERT INTO dbo.stores (store_id, store_name, city, opened_on, seats, has_drive_thru) VALUES
    ('S01', N'Kettle & Co. Koregaon Park', N'Pune', '2019-04-12', 48, 0),
    ('S02', N'Kettle & Co. Baner', N'Pune', '2021-08-01', 36, 1),
    ('S03', N'Kettle & Co. Indiranagar', N'Bengaluru', '2020-01-20', 52, 0),
    ('S04', N'Kettle & Co. Whitefield', N'Bengaluru', '2022-11-05', 40, 1),
    ('S05', N'Kettle & Co. HSR Layout', N'Bengaluru', '2023-06-18', 30, 0),
    ('S06', N'Kettle & Co. Connaught Place', N'Delhi', '2018-09-30', 60, 0),
    ('S07', N'Kettle & Co. Saket', N'Delhi', '2021-02-14', 44, 0),
    ('S08', N'Kettle & Co. Dwarka', N'Delhi', '2024-03-09', 38, 1),
    ('S09', N'Kettle & Co. Bandra', N'Mumbai', '2019-12-01', 42, 0),
    ('S10', N'Kettle & Co. Andheri', N'Mumbai', '2020-10-10', 50, 1),
    ('S11', N'Kettle & Co. Powai', N'Mumbai', '2023-01-25', 34, 0),
    ('S12', N'Kettle & Co. Lower Parel', N'Mumbai', '2025-07-07', 46, 0);

INSERT INTO dbo.menu_items (item_id, item_name, category, price_inr, is_veg) VALUES
    ('M01', N'Masala Chai', N'Tea', 60, 1),
    ('M02', N'Ginger Lemon Tea', N'Tea', 70, 1),
    ('M03', N'Kashmiri Kahwa', N'Tea', 110, 1),
    ('M04', N'Iced Peach Tea', N'Cold drinks', 120, 1),
    ('M05', N'Filter Coffee', N'Coffee', 80, 1),
    ('M06', N'Cold Coffee', N'Cold drinks', 140, 1),
    ('M07', N'Vada Pav', N'Snacks', 50, 1),
    ('M08', N'Paneer Puff', N'Snacks', 65, 1),
    ('M09', N'Chicken Sandwich', N'Snacks', 150, 0),
    ('M10', N'Bun Maska', N'Snacks', 45, 1);

INSERT INTO dbo.orders (order_id, order_ts, store_id, channel, payment_method, customer_id) VALUES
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

INSERT INTO dbo.order_lines (order_id, line_no, item_id, quantity, unit_price_inr) VALUES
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
SELECT (SELECT COUNT(*) FROM dbo.stores)      AS stores,
       (SELECT COUNT(*) FROM dbo.menu_items)  AS menu_items,
       (SELECT COUNT(*) FROM dbo.orders)      AS orders,
       (SELECT COUNT(*) FROM dbo.order_lines) AS order_lines,
       (SELECT SUM(quantity * unit_price_inr) FROM dbo.order_lines) AS revenue_inr;
