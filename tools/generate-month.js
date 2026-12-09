// Generates practice-files/orders-nov-2026.csv: a fictional month of clean Kettle & Co. orders.
// Deterministic (seeded), so every learner and every expected answer gets the same file.
// Run: node tools/generate-month.js
const fs = require('fs');
let seed = 20261101;
const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const pick = (arr, w) => { const t = w.reduce((a, b) => a + b, 0); let r = rnd() * t; for (let i = 0; i < arr.length; i++) { r -= w[i]; if (r < 0) return arr[i]; } return arr[arr.length - 1]; };
const rows = l => fs.readFileSync(l, 'utf8').trim().split('\n').slice(1).map(x => x.split(','));
const stores = rows('practice-files/stores.csv'), menu = rows('practice-files/menu.csv');
// busier stores (Mumbai, then Bengaluru) and a store that opened mid-2025 (S12) ramping up
const storeWeight = { S01: 9, S02: 6, S03: 11, S04: 8, S05: 6, S06: 12, S07: 8, S08: 5, S09: 12, S10: 13, S11: 8, S12: 7 };
const hours = [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
const hourW = [3, 9, 10, 7, 5, 6, 6, 4, 4, 6, 8, 8, 6, 4, 2];        // morning and evening peaks
const itemW = [16, 8, 4, 7, 9, 8, 10, 8, 6, 7];                       // masala chai most popular
const pad = n => String(n).padStart(2, '0');
const out = ['order_id,order_ts,store_id,channel,item_id,quantity,unit_price_inr,payment_method,customer_id'];
let id = 20001;
for (let day = 1; day <= 30; day++) {
  const dow = new Date(Date.UTC(2026, 10, day)).getUTCDay();          // 0 Sunday … 6 Saturday
  const weekend = dow === 0 || dow === 6;
  for (const [sid] of stores) {
    let n = Math.round(storeWeight[sid] * (weekend ? 1.35 : 1) * (0.8 + rnd() * 0.4));
    if (sid === 'S12') n = Math.round(n * (0.6 + day / 60));           // new café growing through the month
    const appShare = 0.22 + day * 0.004;                               // app adoption rising
    const evts = [];
    for (let k = 0; k < n; k++) {
      const h = pick(hours, hourW), mi = Math.floor(rnd() * 60), se = Math.floor(rnd() * 60);
      const ch = rnd() < appShare ? 'app' : (rnd() < 0.15 ? 'delivery' : 'till');
      const it = pick(menu, itemW);
      const q = pick([1, 2, 3, 4, 5, 6], [40, 32, 14, 8, 4, 2]);
      const pay = ch === 'till' ? pick(['UPI', 'cash', 'card'], [58, 24, 18]) : pick(['UPI', 'card'], [65, 35]);
      const cust = pay === 'cash' ? '' : 'C' + (1000 + Math.floor(rnd() * 4000));
      evts.push([`2026-11-${pad(day)} ${pad(h)}:${pad(mi)}:${pad(se)}`, sid, ch, it[0], q, it[3], pay, cust]);
    }
    evts.sort((a, b) => a[0] < b[0] ? -1 : 1);
    for (const e of evts) out.push([id++, ...e].join(','));
  }
}
// sort the whole month by time, keep ids in time order
const body = out.slice(1).map(l => l.split(',')).sort((a, b) => a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0);
body.forEach((r, i) => r[0] = 20001 + i);
fs.writeFileSync('practice-files/orders-nov-2026.csv', out[0] + '\n' + body.map(r => r.join(',')).join('\n') + '\n');
console.log('rows', body.length);
