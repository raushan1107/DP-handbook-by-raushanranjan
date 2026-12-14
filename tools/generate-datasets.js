// Generates the year-sized Kettle & Co. datasets in practice-files/datasets/ (each big file zipped, so Windows
// Explorer and macOS Finder can extract it with a double-click; SQL Server cannot read compressed files).
// Fictional, deterministic (seeded): every learner gets identical files.
// Run from the repo root:  node tools/generate-datasets.js
//
// Hidden "stories" learners can discover (documented for trainers in datasets/README.md):
//  1. Seasonality: cold drinks peak Apr–May, chai peaks in the monsoon (Jun–Sep), a Diwali spike (8 Nov 2026).
//  2. Expansion: S13 (Hyderabad) opens 2026-03-02, S14 (Chennai) 2026-06-15, S15 (Hyderabad) 2026-10-05.
//  3. Price change: most menu prices rise on 2026-07-01 (menu-price-history.csv, a type 2 history).
//  4. App bug: release 3.5.0 on iOS (2026-11-03 → 2026-11-19) makes ~18% of checkouts fail; fixed in 3.5.1.
//  5. Failing fridge: FR-S06-02 drifts warmer from 2026-11-12 and fails on 2026-11-24; FR-S10-01 goes offline 2026-11-17 for 9 hours;
//     FR-S04-02 is "stuck" at 4.0 °C from 2026-11-20.
//  6. Late supplier: "Deccan Dairy Co." deliveries get later through the year; short deliveries in the monsoon.
//  7. Under-staffing: S06 Connaught Place weekend evenings have too few staff for demand (reviews complain about waits).
//  8. Data quality: ~0.4% duplicate order rows, some blank prices, mixed timestamp formats from two old tills,
//     stray spaces and lower-case codes, a handful of future-dated orders.
const fs = require('fs'), zlib = require('zlib'), path = require('path');
const OUT = 'practice-files/datasets';
fs.mkdirSync(OUT, { recursive: true });

let seed = 2026;
const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pick = (arr, w) => { if (!w) return arr[Math.floor(rnd() * arr.length)]; const t = w.reduce((a, b) => a + b, 0); let r = rnd() * t; for (let i = 0; i < arr.length; i++) { r -= w[i]; if (r < 0) return arr[i]; } return arr[arr.length - 1]; };
const normal = () => { let u = 0; for (let i = 0; i < 6; i++) u += rnd(); return u - 3; };
const pad = (n, l = 2) => String(n).padStart(l, '0');
const day0 = Date.UTC(2026, 0, 1), DAY = 86400000;
const iso = ms => { const d = new Date(ms); return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`; };
const isoTs = ms => { const d = new Date(ms); return `${iso(ms)} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`; };
const csvCell = v => v === null || v === undefined ? '' : /[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v);
// Minimal deterministic .zip writer: one deflated file per archive, fixed timestamp.
const writeZip = (name, lines) => {
  const inner = name.replace(/\.gz$/, ''); const zipName = inner.replace(/\.(csv|jsonl)$/, '.zip');
  const data = Buffer.from(lines.join('\n') + '\n'); const comp = zlib.deflateRawSync(data, { level: 9 });
  const crc = zlib.crc32(data) >>> 0; const fn = Buffer.from(inner); const T = 0, D = ((2026 - 1980) << 9) | (12 << 5) | 1;
  const lh = Buffer.alloc(30); lh.writeUInt32LE(0x04034b50,0); lh.writeUInt16LE(20,4); lh.writeUInt16LE(0,6); lh.writeUInt16LE(8,8); lh.writeUInt16LE(T,10); lh.writeUInt16LE(D,12); lh.writeUInt32LE(crc,14); lh.writeUInt32LE(comp.length,18); lh.writeUInt32LE(data.length,22); lh.writeUInt16LE(fn.length,26); lh.writeUInt16LE(0,28);
  const ch = Buffer.alloc(46); ch.writeUInt32LE(0x02014b50,0); ch.writeUInt16LE(20,4); ch.writeUInt16LE(20,6); ch.writeUInt16LE(0,8); ch.writeUInt16LE(8,10); ch.writeUInt16LE(T,12); ch.writeUInt16LE(D,14); ch.writeUInt32LE(crc,16); ch.writeUInt32LE(comp.length,20); ch.writeUInt32LE(data.length,24); ch.writeUInt16LE(fn.length,28); ch.writeUInt32LE(0,42);
  const cdOff = 30 + fn.length + comp.length; const cd = Buffer.concat([ch, fn]);
  const end = Buffer.alloc(22); end.writeUInt32LE(0x06054b50,0); end.writeUInt16LE(1,8); end.writeUInt16LE(1,10); end.writeUInt32LE(cd.length,12); end.writeUInt32LE(cdOff,16);
  const buf = Buffer.concat([lh, fn, comp, cd, end]); fs.writeFileSync(path.join(OUT, zipName), buf);
  return { name: zipName, contains: inner, rows: lines.length, bytes: buf.length, unzipped_bytes: data.length };
};
const writePlain = (name, lines) => { fs.writeFileSync(path.join(OUT, name), lines.join('\n') + '\n'); return { name, rows: lines.length, bytes: fs.statSync(path.join(OUT, name)).size }; };
const report = [];

// ---------- stores ----------
const stores = [
  ['S01', 'Koregaon Park', 'Pune', '2019-04-12', 48, false, 9], ['S02', 'Baner', 'Pune', '2021-08-01', 36, true, 6],
  ['S03', 'Indiranagar', 'Bengaluru', '2020-01-20', 52, false, 11], ['S04', 'Whitefield', 'Bengaluru', '2022-11-05', 40, true, 8],
  ['S05', 'HSR Layout', 'Bengaluru', '2023-06-18', 30, false, 6], ['S06', 'Connaught Place', 'Delhi', '2018-09-30', 60, false, 12],
  ['S07', 'Saket', 'Delhi', '2021-02-14', 44, false, 8], ['S08', 'Dwarka', 'Delhi', '2024-03-09', 38, true, 5],
  ['S09', 'Bandra', 'Mumbai', '2019-12-01', 42, false, 12], ['S10', 'Andheri', 'Mumbai', '2020-10-10', 50, true, 13],
  ['S11', 'Powai', 'Mumbai', '2023-01-25', 34, false, 8], ['S12', 'Lower Parel', 'Mumbai', '2025-07-07', 46, false, 8],
  ['S13', 'Hitech City', 'Hyderabad', '2026-03-02', 44, false, 9], ['S14', 'Anna Nagar', 'Chennai', '2026-06-15', 40, true, 8],
  ['S15', 'Banjara Hills', 'Hyderabad', '2026-10-05', 36, false, 7],
];
report.push(writePlain('stores-2026.csv', ['store_id,store_name,city,opened_on,seats,has_drive_thru', ...stores.map(s => [s[0], 'Kettle & Co. ' + s[1], s[2], s[3], s[4], s[5]].join(','))]));

// ---------- menu and price history (type 2) ----------
const menu = [ // id, name, category, price H1, price H2, veg, base weight, season
  ['M01', 'Masala Chai', 'Tea', 60, 65, true, 16, 'monsoon'], ['M02', 'Ginger Lemon Tea', 'Tea', 70, 75, true, 8, 'monsoon'],
  ['M03', 'Kashmiri Kahwa', 'Tea', 110, 120, true, 4, 'winter'], ['M04', 'Iced Peach Tea', 'Cold drinks', 120, 120, true, 7, 'summer'],
  ['M05', 'Filter Coffee', 'Coffee', 80, 85, true, 9, ''], ['M06', 'Cold Coffee', 'Cold drinks', 140, 150, true, 8, 'summer'],
  ['M07', 'Vada Pav', 'Snacks', 50, 55, true, 10, 'monsoon'], ['M08', 'Paneer Puff', 'Snacks', 65, 70, true, 8, ''],
  ['M09', 'Chicken Sandwich', 'Snacks', 150, 160, false, 6, ''], ['M10', 'Bun Maska', 'Snacks', 45, 50, true, 7, ''],
  ['M11', 'Rose Milk', 'Cold drinks', 90, 95, true, 4, 'summer'], ['M12', 'Samosa (2 pcs)', 'Snacks', 40, 45, true, 7, 'monsoon'],
];
report.push(writePlain('menu-price-history.csv', ['item_id,item_name,category,is_veg,price_inr,valid_from,valid_to,is_current',
  ...menu.flatMap(m => m[3] === m[4] ? [[m[0], m[1], m[2], m[5], m[3], '2026-01-01', '', true].join(',')] :
    [[m[0], m[1], m[2], m[5], m[3], '2026-01-01', '2026-06-30', false].join(','), [m[0], m[1], m[2], m[5], m[4], '2026-07-01', '', true].join(',')])]));
const priceOn = (m, ms) => ms >= Date.UTC(2026, 6, 1) ? m[4] : m[3];

// ---------- customers (synthetic PII: names from generic lists, example.com emails, invalid +91-0 phones) ----------
const first = ['Aarav', 'Vivaan', 'Aditya', 'Ishaan', 'Kabir', 'Arjun', 'Rohan', 'Dev', 'Sameer', 'Rahul', 'Ananya', 'Diya', 'Saanvi', 'Meera', 'Isha', 'Kavya', 'Priya', 'Neha', 'Riya', 'Fatima', 'Zoya', 'Imran', 'Joseph', 'Maria', 'Harpreet', 'Gurpreet', 'Lakshmi', 'Karthik', 'Venkat', 'Anika', 'Tara', 'Nikhil', 'Pooja', 'Sana', 'Aisha', 'Vikram', 'Sneha', 'Arnav', 'Tanvi', 'Yash'];
const last = ['Sharma', 'Verma', 'Iyer', 'Nair', 'Reddy', 'Rao', 'Patel', 'Shah', 'Mehta', 'Gupta', 'Singh', 'Kaur', 'Khan', 'Ali', 'Das', 'Bose', 'Menon', 'Pillai', 'Joshi', 'Kulkarni', 'Deshpande', 'Fernandes', "D'Souza", 'Mukherjee', 'Chatterjee', 'Banerjee', 'Agarwal', 'Jain', 'Malhotra', 'Kapoor'];
const cities = ['Pune', 'Bengaluru', 'Delhi', 'Mumbai', 'Hyderabad', 'Chennai'];
const NCUST = 24000; const customers = [];
const custLines = ['customer_id,first_name,last_name,email,phone,city,birth_year,signup_date,loyalty_tier,marketing_opt_in'];
for (let i = 0; i < NCUST; i++) {
  const id = 'C' + pad(10001 + i, 5), f = pick(first), l = pick(last), city = pick(cities, [14, 20, 20, 26, 12, 8]);
  const signup = day0 - ri(0, 900) * DAY + (i % 3 === 0 ? ri(0, 330) * DAY : 0);
  const tier = pick(['None', 'Silver', 'Gold', 'Platinum'], [55, 28, 13, 4]);
  let email = `${f}.${l}${ri(1, 99)}`.toLowerCase().replace(/[^a-z0-9.]/g, '') + '@example.com';
  if (rnd() < 0.01) email = email.toUpperCase();             // messy casing
  const phone = rnd() < 0.03 ? '' : `+91-0${ri(1000, 9999)}-${ri(100000, 999999)}`;
  customers.push({ id, city, signup: Math.min(signup, day0 + 364 * DAY) });
  custLines.push([id, f, csvCell(l), email, phone, city, ri(1962, 2007), iso(Math.min(signup, day0 + 364 * DAY)), tier, rnd() < 0.42].join(','));
}
report.push(writeZip('customers.csv.gz', custLines));
const custByCity = {}; customers.forEach(c => (custByCity[c.city] = custByCity[c.city] || []).push(c.id));

// ---------- orders and order lines, full year ----------
const hourW = { 7: 3, 8: 9, 9: 10, 10: 7, 11: 5, 12: 6, 13: 6, 14: 4, 15: 4, 16: 6, 17: 8, 18: 8, 19: 6, 20: 4, 21: 2 };
const hours = Object.keys(hourW).map(Number), hw = hours.map(h => hourW[h]);
const seasonMult = (m, month) => {
  if (m[7] === 'summer') return [0.7, 0.8, 1.1, 1.6, 1.7, 1.2, 0.9, 0.9, 0.9, 0.9, 0.8, 0.7][month];
  if (m[7] === 'monsoon') return [1, 1, 0.9, 0.8, 0.8, 1.3, 1.45, 1.45, 1.3, 1, 1, 1.05][month];
  if (m[7] === 'winter') return [1.6, 1.4, 1, 0.6, 0.5, 0.6, 0.8, 0.8, 0.8, 1, 1.3, 1.7][month];
  return 1;
};
const diwali = Date.UTC(2026, 10, 8);
const orderLines = ['order_id,order_ts,store_id,channel,payment_method,customer_id,promo_code,status'];
const lineLines = ['order_id,line_no,item_id,quantity,unit_price_inr,discount_inr'];
let oid = 500001, nOrders = 0, nLines = 0;
for (let d = 0; d < 365; d++) {
  const ms = day0 + d * DAY, date = new Date(ms), month = date.getUTCMonth(), dow = date.getUTCDay();
  const weekend = dow === 0 || dow === 6;
  const festive = Math.abs(ms - diwali) <= 2 * DAY ? 1.6 : (month === 11 && date.getUTCDate() >= 24 ? 1.25 : 1);
  const monsoonDip = month >= 5 && month <= 8 ? 0.93 : 1;               // rain keeps some people home…
  const appShare = 0.18 + d * 0.0005;                                     // …and pushes the app up all year
  for (const s of stores) {
    const opened = Date.parse(s[3] + 'T00:00:00Z'); if (opened > ms) continue;
    const age = (ms - opened) / DAY, ramp = age < 120 ? 0.45 + 0.55 * age / 120 : 1;
    const n = Math.max(1, Math.round(s[6] * 2.3 * (weekend ? 1.3 : 1) * festive * monsoonDip * ramp * (0.85 + rnd() * 0.3)));
    for (let k = 0; k < n; k++) {
      let h = pick(hours, hw);
      if (s[0] === 'S06' && weekend && rnd() < 0.25) h = pick([17, 18, 19, 20]);  // weekend evening rush at Connaught Place
      const t = ms + h * 3600000 + ri(0, 3599) * 1000;
      const ch = rnd() < appShare ? 'app' : rnd() < 0.14 ? 'delivery' : 'till';
      const pay = ch === 'till' ? pick(['UPI', 'cash', 'card'], [60, 22, 18]) : pick(['UPI', 'card'], [68, 32]);
      const cityC = custByCity[s[2]] || custByCity.Mumbai;
      const cust = pay === 'cash' && rnd() < 0.9 ? '' : cityC[Math.floor(Math.pow(rnd(), 1.6) * cityC.length)];
      const promo = ch === 'app' && rnd() < 0.12 ? pick(['WELCOME20', 'MONSOON10', 'FESTIVE15', 'CHAI2FOR1']) : '';
      const status = rnd() < 0.012 ? 'refunded' : rnd() < 0.008 ? 'cancelled' : 'completed';
      let tsOut = isoTs(t);
      if ((s[0] === 'S01' || s[0] === 'S07') && month < 3 && rnd() < 0.5) { const dd = new Date(t); tsOut = `${pad(dd.getUTCDate())}/${pad(dd.getUTCMonth() + 1)}/${dd.getUTCFullYear()} ${pad(dd.getUTCHours())}:${pad(dd.getUTCMinutes())}`; } // two old tills
      let storeOut = s[0]; if (rnd() < 0.002) storeOut = ' ' + s[0].toLowerCase();       // stray space and case
      if (rnd() < 0.0003) tsOut = isoTs(t + 400 * DAY);                                     // future-dated clock error
      const row = [oid, tsOut, storeOut, ch, pay, cust, promo, status].join(',');
      orderLines.push(row); nOrders++;
      if (rnd() < 0.004) orderLines.push(row);                                              // duplicate export
      const nItems = pick([1, 2, 3, 4], [52, 30, 13, 5]); const used = new Set();
      for (let li = 1; li <= nItems; li++) {
        let m; do { m = pick(menu, menu.map(x => x[6] * seasonMult(x, month))); } while (used.has(m[0]) && used.size < menu.length); used.add(m[0]);
        const q = pick([1, 2, 3, 4], [62, 27, 8, 3]); let price = priceOn(m, t);
        const disc = promo ? Math.round(price * q * (promo === 'WELCOME20' ? 0.2 : promo === 'FESTIVE15' ? 0.15 : promo === 'MONSOON10' ? 0.1 : 0) ) : 0;
        lineLines.push([oid, li, m[0], q, rnd() < 0.0015 ? '' : price, disc].join(',')); nLines++;
      }
      oid++;
    }
  }
}
report.push(writeZip('orders-2026.csv.gz', orderLines));
report.push(writeZip('order-lines-2026.csv.gz', lineLines));

// ---------- app events, Q4 (JSON Lines) ----------
const evLines = []; let eid = 1;
const qStart = Date.UTC(2026, 9, 1);
for (let d = 0; d < 92; d++) {
  const ms = qStart + d * DAY, sessions = 700 + Math.round(d * 3 + normal() * 40) + (Math.abs(ms - diwali) <= DAY ? 350 : 0);
  for (let si = 0; si < sessions; si++) {
    const cust = customers[Math.floor(Math.pow(rnd(), 1.5) * NCUST)];
    const os = rnd() < 0.38 ? 'iOS' : 'Android';
    let ver = os === 'iOS' ? (ms < Date.UTC(2026, 10, 3) ? '3.4.2' : ms < Date.UTC(2026, 10, 20) ? '3.5.0' : '3.5.1') : (ms < Date.UTC(2026, 10, 10) ? '3.4.2' : '3.5.1');
    if (rnd() < 0.08) ver = '3.3.9';                                                           // stragglers on old versions
    const sid = `s-${d}-${si}`; let t = ms + pick(hours, hw) * 3600000 + ri(0, 3500) * 1000;
    const store = pick(stores.filter(s => Date.parse(s[3] + 'T00:00:00Z') <= ms && (s[2] === cust.city || rnd() < 0.05)).map(s => s[0]).concat(['S10']));
    const base = { session_id: sid, user: { customer_id: cust.id, city: cust.city }, device: { os, app_version: ver } };
    const ev = (type, extra = {}) => { evLines.push(JSON.stringify({ event_id: 'e-' + pad(eid++, 7), event_type: type, ts: new Date(t).toISOString().replace('.000', ''), ...base, ...extra })); t += ri(5, 90) * 1000; };
    ev('app_open');
    if (rnd() < 0.55) ev('view_menu', { store_id: store });
    if (rnd() < 0.62) {
      const items = []; const k = pick([1, 2, 3], [60, 30, 10]);
      for (let i = 0; i < k; i++) { const m = pick(menu, menu.map(x => x[6])); items.push({ item_id: m[0], qty: pick([1, 2], [75, 25]) }); ev('add_to_cart', { cart: { store_id: store, items: [...items] } }); }
      if (rnd() < 0.12) { items.pop(); ev('remove_from_cart', { cart: { store_id: store, items: [...items] } }); }
      if (items.length && rnd() < 0.78) {
        const amount = items.reduce((a, i) => a + i.qty * priceOn(menu.find(m => m[0] === i.item_id), t), 0);
        ev('checkout_started', { cart: { store_id: store, items }, amount_inr: amount });
        const bug = ver === '3.5.0' && os === 'iOS' && rnd() < 0.18;
        if (bug) { ev('checkout_failed', { error_code: 'PAY_TIMEOUT', amount_inr: amount }); if (rnd() < 0.35) ev('app_crash', { screen: 'payment' }); }
        else if (rnd() < 0.015) ev('checkout_failed', { error_code: pick(['CARD_DECLINED', 'UPI_PENDING', 'NETWORK']), amount_inr: amount });
        else ev('checkout_completed', { cart: { store_id: store, items }, payment: { method: pick(['UPI', 'card'], [70, 30]), amount_inr: amount } });
      }
    }
  }
}
report.push(writeZip('app-events-2026-q4.jsonl.gz', evLines));

// ---------- fridge telemetry, November, every 5 minutes ----------
const fr = [];
const fStart = Date.UTC(2026, 10, 1), STEP = 300000, N = 30 * 288;
for (const s of stores) {
  if (Date.parse(s[3] + 'T00:00:00Z') > fStart) continue;
  for (const unit of ['01', '02']) {
    const dev = `FR-${s[0]}-${unit}`; let temp = 3.6 + rnd() * 0.4, doorUntil = 0;
    for (let i = 0; i < N; i++) {
      const t = fStart + i * STEP, hr = new Date(t).getUTCHours();
      if (dev === 'FR-S10-01' && t >= Date.UTC(2026, 10, 17, 6) && t < Date.UTC(2026, 10, 17, 15)) continue;   // offline 9 hours
      const busy = hr >= 7 && hr <= 21;
      if (busy && rnd() < 0.035) doorUntil = i + ri(1, 3);
      const door = i < doorUntil;
      let target = 3.8;
      if (dev === 'FR-S06-02' && t >= Date.UTC(2026, 10, 12)) target += (t - Date.UTC(2026, 10, 12)) / DAY * 0.28;  // compressor drifting
      if (dev === 'FR-S06-02' && t >= Date.UTC(2026, 10, 24)) target = 11 + rnd();                                   // failed
      temp += (target - temp) * 0.25 + (door ? 0.9 : 0) + normal() * 0.05;
      let out = Math.round(temp * 10) / 10;
      if (dev === 'FR-S04-02' && t >= Date.UTC(2026, 10, 20)) out = 4.0;                                               // stuck sensor
      fr.push(`{"device_id":"${dev}","store_id":"${s[0]}","ts":"${new Date(t).toISOString().replace('.000', '')}","temp_c":${out},"door_open":${door}}`);
    }
  }
}
report.push(writeZip('fridge-telemetry-2026-11.jsonl.gz', fr));

// ---------- customer reviews (JSON Lines, templated free text) ----------
const good = { taste: ['The masala chai tastes just like home.', 'Best filter coffee in the area.', 'Bun maska was soft and fresh.', 'Loved the iced peach tea on a hot day.'], staff: ['Staff were friendly and quick.', 'The team remembered my usual order!', 'Very polite counter staff.'], app: ['App order was ready when I arrived.', 'Ordering on the app is super easy.'], place: ['Clean place, nice music.', 'Great spot to work for an hour.'] };
const bad = { wait: ['Waited 25 minutes on a Saturday evening.', 'Only one person at the counter, huge queue.', 'Too slow at peak time, not worth the wait.'], taste: ['Cold coffee was far too sweet.', 'Paneer puff was cold.', 'Tea was watery today.'], app: ['App crashed at payment and charged me twice!', 'Payment failed three times on my iPhone.', 'App keeps timing out at checkout.'], price: ['Prices went up again, getting expensive.', 'Small portions for the price.'], place: ['Tables were dirty.', 'Fridge door was left open, snacks were not cold.'] };
const revLines = []; let rid = 1;
for (let d = 0; d < 365; d++) {
  const ms = day0 + d * DAY, dow = new Date(ms).getUTCDay(), weekend = dow === 0 || dow === 6;
  const nRev = 10 + ri(0, 10);
  for (let r = 0; r < nRev; r++) {
    const s = pick(stores.filter(x => Date.parse(x[3] + 'T00:00:00Z') <= ms)); const parts = [];
    let score = 4 + normal() * 0.8;
    if (s[0] === 'S06' && weekend && rnd() < 0.6) { parts.push(pick(bad.wait)); score -= 2; }
    const appBugWindow = ms >= Date.UTC(2026, 10, 3) && ms < Date.UTC(2026, 10, 20);
    if (appBugWindow && rnd() < 0.3) { parts.push(pick(bad.app)); score -= 2.2; }
    if (ms >= Date.UTC(2026, 6, 1) && ms < Date.UTC(2026, 7, 15) && rnd() < 0.15) { parts.push(pick(bad.price)); score -= 1; }
    if (s[0] === 'S06' && ms >= Date.UTC(2026, 10, 20) && ms < Date.UTC(2026, 10, 28) && rnd() < 0.4) { parts.push(bad.place[1]); score -= 1.5; }
    if (score >= 3.5) { parts.push(pick(good[pick(['taste', 'staff', 'app', 'place'])])); if (rnd() < 0.4) parts.push(pick(good[pick(['taste', 'staff'])])); }
    else if (parts.length === 0) parts.push(pick(bad[pick(['taste', 'place', 'wait'])]));
    const stars = Math.max(1, Math.min(5, Math.round(score)));
    revLines.push(JSON.stringify({ review_id: 'R' + pad(rid++, 6), source: pick(['app_store', 'google', 'feedback_form'], [35, 45, 20]), store_id: rnd() < 0.04 ? null : s[0], review_date: iso(ms), stars, text: parts.join(' ') }));
  }
}
report.push(writeZip('reviews-2026.jsonl.gz', revLines));

// ---------- supplier deliveries ----------
const suppliers = [['SUP1', 'Nilgiri Leaf Traders', ['TEA-ASSAM-1KG', 'TEA-KAHWA-500G'], 0.2], ['SUP2', 'Deccan Dairy Co.', ['MILK-UHT-1L', 'PANEER-1KG'], 0], ['SUP3', 'Spice Route Wholesale', ['SPICE-GINGER-1KG', 'SPICE-CARDAMOM-250G'], 0.1], ['SUP4', 'Mumbai Bakery Supplies', ['BUN-PACK-12', 'PUFF-PASTRY-2KG'], 0.15], ['SUP5', 'CoolPack Beverages', ['PEACH-SYRUP-1L', 'COFFEE-BEANS-1KG'], 0.1]];
const cost = { 'TEA-ASSAM-1KG': 420, 'TEA-KAHWA-500G': 610, 'MILK-UHT-1L': 68, 'PANEER-1KG': 380, 'SPICE-GINGER-1KG': 380, 'SPICE-CARDAMOM-250G': 720, 'BUN-PACK-12': 210, 'PUFF-PASTRY-2KG': 340, 'PEACH-SYRUP-1L': 450, 'COFFEE-BEANS-1KG': 980 };
const delLines = ['po_id,supplier_id,supplier_name,sku,store_id,ordered_qty,delivered_qty,unit_cost_inr,ordered_on,promised_on,delivered_on'];
let po = 70001;
for (let w = 0; w < 52; w++) {
  for (const s of stores) {
    const opened = Date.parse(s[3] + 'T00:00:00Z');
    for (const [sid, sname, skus, lateBase] of suppliers) {
      const orderedOn = day0 + w * 7 * DAY + ri(0, 1) * DAY; if (opened > orderedOn) continue;
      for (const sku of skus) {
        if (sid !== 'SUP2' && rnd() < 0.4) continue;
        const qty = sku.startsWith('MILK') ? ri(80, 160) : ri(4, 30);
        const promised = orderedOn + (sid === 'SUP2' ? 2 : 4) * DAY;
        let late = rnd() < lateBase ? ri(1, 2) : 0;
        if (sid === 'SUP2') late = Math.max(0, Math.round(w / 14 + normal() * 0.8));      // getting later all year
        const month = new Date(orderedOn).getUTCMonth();
        const short = sid === 'SUP2' && month >= 5 && month <= 8 && rnd() < 0.3 ? Math.round(qty * (0.6 + rnd() * 0.3)) : qty;
        const price = Math.round(cost[sku] * (1 + (sid === 'SUP3' && orderedOn >= Date.UTC(2026, 11, 1) ? 0.08 : 0)) * 100) / 100;
        delLines.push([po++, sid, sname, sku, s[0], qty, short, price.toFixed(2), iso(orderedOn), iso(promised), rnd() < 0.005 ? '' : iso(promised + late * DAY)].join(','));
      }
    }
  }
}
report.push(writeZip('supplier-deliveries-2026.csv.gz', delLines));

// ---------- staff shifts, Q4 ----------
const shiftLines = ['shift_date,store_id,shift,start_time,end_time,staff_on_shift'];
for (let d = 0; d < 92; d++) {
  const ms = qStart + d * DAY, dow = new Date(ms).getUTCDay(), weekend = dow === 0 || dow === 6;
  for (const s of stores) {
    if (Date.parse(s[3] + 'T00:00:00Z') > ms) continue;
    const base = Math.max(2, Math.round(s[6] / 3.2));
    for (const [sh, st, en, f] of [['morning', '07:00', '12:00', 1], ['afternoon', '12:00', '16:00', 0.8], ['evening', '16:00', '22:00', 1]]) {
      let staff = Math.max(2, Math.round(base * f + (weekend ? 1 : 0) + normal() * 0.4));
      if (s[0] === 'S06' && weekend && sh === 'evening') staff = 2;                      // the under-staffing story
      shiftLines.push([iso(ms), s[0], sh, st, en, staff].join(','));
    }
  }
}
report.push(writeZip('staff-shifts-2026-q4.csv.gz', shiftLines));

fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(report.map(r => ({ file: r.name, ...(r.contains ? { contains: r.contains } : {}), rows_including_header: r.rows, bytes: r.bytes, ...(r.unzipped_bytes ? { unzipped_bytes: r.unzipped_bytes } : {}) })), null, 2) + '\n');
console.table(report);
console.log('orders', nOrders, 'lines', nLines, 'total MB', (report.reduce((a, r) => a + r.bytes, 0) / 1048576).toFixed(2));
