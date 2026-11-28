/* =====================================================================
   Cooper's custody rules — used by Family Hub (the thin bar + day details)
   and by custody.html (the full custody calendar).

   ►► To change the custody calendar, ask Claude, e.g.
      "Update custody: for Dec 2026/Jan 2027 Paul has Cooper 9am 20 Dec to 9am 27 Dec …"
      Claude edits THIS file (usually the AGREED ARRANGEMENTS list just below),
      checks it, and you upload custody.js into the custody folder of the Family-Hub repo on GitHub.

   Layers, lowest to highest (higher wins):
     1. Base pattern  — school terms (Week 1 / Week 2) and school holidays
     2. Special days  — birthdays, Easter, Mother's/Father's Day, Christmas
     3. AGREED        — longer-term agreements written into this file
     4. One-off swaps — added in the app (⚙️ or the custody view), shared via the Google Sheet
   This is a planning guide for Becc and Aaron, not a legal document.
   ===================================================================== */

/* ---------- AGREED ARRANGEMENTS (edit here) ----------
   Each entry: who has Cooper from start to end. Times are 24-hour "HH:MM".
   who: "mum" or "dad". place (optional): "School", "Mum's home", "Dad's home"; leave "" to work it out.
   Example:
   { startDate: "2026-12-20", startTime: "09:00", endDate: "2026-12-27", endTime: "09:00", who: "dad", place: "Mum's home", note: "Agreed summer 2026/27" },
*/
const AGREED = [
];

/* ---------- date helpers (day index = days since 1970-01-01, time = minutes) ---------- */
const DAY = 1440;
const pad = n => String(n).padStart(2, "0");
const di = (y, m, d) => Math.round(Date.UTC(y, m - 1, d) / 864e5);
const ymd = i => { const d = new Date(i * 864e5); return [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()]; };
const dow = i => new Date(i * 864e5).getUTCDay(); // 0 = Sunday
const iso = i => { const [y, m, d] = ymd(i); return `${y}-${pad(m)}-${pad(d)}`; };
const fromIso = s => { const [y, m, d] = s.split("-").map(Number); return di(y, m, d); };
const T = (i, h, mi = 0) => i * DAY + h * 60 + mi;
const MON = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DOW = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const fmtTime = m => { m = ((m % DAY) + DAY) % DAY; let h = Math.floor(m / 60), mi = m % 60; const ap = h >= 12 ? "pm" : "am"; h = h % 12 || 12; return `${h}:${pad(mi)}${ap}`; };
const fmtDay = i => { const [y, m, d] = ymd(i); return `${DOW[dow(i)]} ${d} ${MON[m - 1].slice(0, 3)}`; };
const fmtDayY = i => { const [y] = ymd(i); return `${fmtDay(i)} ${y}`; };
const NAME = { mum: "Mum", dad: "Dad" };

/* ---------- NSW term dates, Eastern division, student days ---------- */
const TERMS = [
  { y: 2025, n: 4, start: "2025-10-14", end: "2025-12-19" },
  { y: 2026, n: 1, start: "2026-02-02", end: "2026-04-02" },
  { y: 2026, n: 2, start: "2026-04-22", end: "2026-07-03" },
  { y: 2026, n: 3, start: "2026-07-21", end: "2026-09-25" },
  { y: 2026, n: 4, start: "2026-10-13", end: "2026-12-17" },
  { y: 2027, n: 1, start: "2027-02-03", end: "2027-04-09" },
  { y: 2027, n: 2, start: "2027-04-29", end: "2027-07-02" },
  { y: 2027, n: 3, start: "2027-07-20", end: "2027-09-24" },
  { y: 2027, n: 4, start: "2027-10-11", end: "2027-12-17" },
  { y: 2028, n: 1, start: "2028-02-02", end: "2028-04-07", prov: true },
  { y: 2028, n: 2, start: "2028-04-25", end: "2028-07-07", prov: true },
  { y: 2028, n: 3, start: "2028-07-25", end: "2028-09-29", prov: true },
  { y: 2028, n: 4, start: "2028-10-17", end: "2028-12-21", prov: true },
];
const AFTER_LAST_HOLIDAY_END = "2029-01-28"; // provisional Sunday, until 2029 dates are out
const RANGE_START = fromIso("2026-01-01");
const RANGE_END = fromIso("2028-12-31");

function easter(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4,
    f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30,
    i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
    month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return di(y, month, day);
}
function nthDow(y, m, wd, n) { let i = di(y, m, 1); while (dow(i) !== wd) i++; return i + 7 * (n - 1); }

const PH = new Map();
for (let y = 2026; y <= 2029; y++) {
  const add = (i, n) => PH.set(i, n);
  let ny = di(y, 1, 1); add(ny, "New Year's Day"); if (dow(ny) === 6) add(ny + 2, "New Year's Day (additional)"); if (dow(ny) === 0) add(ny + 1, "New Year's Day (additional)");
  let au = di(y, 1, 26); if (dow(au) === 6) add(au + 2, "Australia Day (observed)"); else if (dow(au) === 0) add(au + 1, "Australia Day (observed)"); else add(au, "Australia Day");
  const e = easter(y); add(e - 2, "Good Friday"); add(e - 1, "Easter Saturday"); add(e, "Easter Sunday"); add(e + 1, "Easter Monday");
  add(di(y, 4, 25), "Anzac Day");
  add(nthDow(y, 6, 1, 2), "King's Birthday");
  add(nthDow(y, 10, 1, 1), "Labour Day");
  const xm = di(y, 12, 25); add(xm, "Christmas Day"); add(xm + 1, "Boxing Day");
  if (dow(xm) === 6) { add(xm + 2, "Christmas (additional)"); add(xm + 3, "Boxing Day (additional)"); }
  if (dow(xm) === 0) add(xm + 2, "Christmas (additional)");
}

/* ---------- build terms, holidays, school days ---------- */
TERMS.forEach(t => { t.S = fromIso(t.start); t.L = fromIso(t.end); t.W = t.S - ((dow(t.S) + 6) % 7); });
const isSchool = i => { const w = dow(i); if (w === 0 || w === 6 || PH.has(i)) return false; return TERMS.some(t => i >= t.S && i <= t.L); };
const HOLS = TERMS.map((t, j) => {
  const next = TERMS[j + 1];
  const endDay = next ? next.W - 1 : fromIso(AFTER_LAST_HOLIDAY_END);
  return { y: t.y, n: t.n, lastDay: t.L, endDay, s: T(t.L, 15), e: T(endDay, 17), prov: !next || t.prov || (next && next.prov) };
});
const holidayOf = i => HOLS.find(h => i > h.lastDay && i <= h.endDay);

/* ---------- custody layers ---------- */
let BASE = [], SPECIAL = [], CHANGES = [];
const NOTES = new Map(); // day -> [{k,text}]
const note = (i, k, text) => { if (!NOTES.has(i)) NOTES.set(i, []); NOTES.get(i).push({ k, text }); };

function carer(t, level = 3) {
  if (level >= 3) for (let j = CHANGES.length - 1; j >= 0; j--) { const c = CHANGES[j]; if (t >= c.s && t < c.e) return c.who; }
  if (level >= 2) for (let j = SPECIAL.length - 1; j >= 0; j--) { const c = SPECIAL[j]; if (t >= c.s && t < c.e) return c.who; }
  for (let j = BASE.length - 1; j >= 0; j--) { const c = BASE[j]; if (t >= c.s && t < c.e) return c.who; }
  return "mum";
}

function buildBase() {
  BASE = []; SPECIAL = []; NOTES.clear();
  // term weeks
  TERMS.forEach(t => {
    note(t.S, "red", `Term ${t.n} starts${t.prov ? " (provisional)" : ""}`);
    note(t.L, "red", `Last day of Term ${t.n}. Holidays start after school`);
    for (let i = t.W; i < t.S; i++) if (dow(i) > 0 && dow(i) < 6 && !PH.has(i)) note(i, "info", "School development day (no school)");
    for (let k = 0; ; k++) {
      const mon = t.W + 7 * k; if (mon > t.L) break;
      const wk = k % 2 === 0 ? 1 : 2;
      note(mon, "week", `Week ${wk}`);
      if (wk === 1) {
        // Week 1 Monday: Dad picks up 3pm and has Cooper overnight, drops at school Tuesday.
        // First Monday of term only counts if it is a school day (otherwise it is still holidays).
        if (k > 0 || (t.S === mon && isSchool(mon))) {
          BASE.push({ s: T(mon, 15), e: T(mon + 1, 9), who: "dad", why: "Week 1 Monday overnight" });
          if (k === 0) note(mon, "info", "First school day is a Monday, so Dad has the overnight");
          if (PH.has(mon)) note(mon, "info", "Public holiday. 3:00pm pick-up from Mum's home shown; times can be arranged");
        }
        const fri = mon + 4;
        if (fri < t.L) BASE.push({ s: T(fri, 15), e: T(mon + 7, 19), who: "dad", why: "Week 1 weekend" });
      }
    }
  });
  // holidays
  HOLS.forEach(h => {
    const even = h.y % 2 === 0;
    note(h.endDay, "red", `Holidays end 5:00pm (as per orders)${h.prov ? ", provisional" : ""}`);
    if (h.n < 4) {
      const mid = (h.s + h.e) / 2, cd = Math.floor(mid / DAY), c = T(cd, 9);
      if (even) BASE.push({ s: h.s, e: c, who: "dad", hol: true }), BASE.push({ s: c, e: h.e, who: "mum", hol: true });
      else BASE.push({ s: h.s, e: c, who: "mum", hol: true }), BASE.push({ s: c, e: h.e, who: "dad", hol: true });
      note(cd, "red", `Holiday changeover: ${even ? "Mum" : "Dad"}'s half starts`);
    } else {
      const bounds = [h.s];
      for (let k = 1; T(h.lastDay + 7 * k, 9) < h.e; k++) bounds.push(T(h.lastDay + 7 * k, 9));
      bounds.push(h.e);
      for (let k = 0; k < bounds.length - 1; k++) {
        const who = (k % 2 === 0) === even ? "dad" : "mum";
        BASE.push({ s: bounds[k], e: bounds[k + 1], who, hol: true });
        if (k > 0) note(Math.floor(bounds[k] / DAY), "red", `Summer week ${k + 1}: ${NAME[who]}'s week starts`);
      }
    }
  });
  // special occasions (applied on top; "if not already in care" = no change when already there)
  const sp = (who, s, e, label) => {
    const already = carer(s - 1, 2) === who && carer(s, 2) === who && carer(e - 1, 2) === who;
    note(Math.floor(s / DAY), "sp", already ? `${label} (already with ${NAME[who]})` : `${label}: ${NAME[who]} ${fmtTime(s % DAY)} to ${Math.floor(e / DAY) !== Math.floor(s / DAY) ? fmtDay(Math.floor(e / DAY)) + " " : ""}${fmtTime(e % DAY)}`);
    SPECIAL.push({ s, e, who, why: label });
  };
  for (let y = 2026; y <= 2028; y++) {
    const even = y % 2 === 0;
    // Dad's birthday 22 Jan, Mum's birthday 6 Mar
    sp("dad", T(di(y, 1, 22), 9), T(di(y, 1, 22), 16), "Dad's birthday");
    sp("mum", T(di(y, 3, 6), 9), T(di(y, 3, 6), 16), "Mum's birthday");
    // Easter
    const e = easter(y);
    if (even) { sp("dad", T(e - 1, 16), T(e, 12), "Easter (Dad)"); sp("mum", T(e, 12), T(e + 1, 16), "Easter (Mum)"); }
    else { sp("mum", T(e - 1, 16), T(e, 12), "Easter (Mum)"); sp("dad", T(e, 12), T(e + 1, 16), "Easter (Dad)"); }
    // Mother's Day, Father's Day
    const md = nthDow(y, 5, 0, 2); sp("mum", T(md, 9), T(md, 16), "Mother's Day");
    const fd = nthDow(y, 9, 0, 1); sp("dad", T(fd, 9), T(fd, 16), "Father's Day");
    // Cooper's birthday 15 Dec
    const b = di(y, 12, 15), sch = isSchool(b);
    const morning = [T(b - 1, 17), sch ? T(b, 9) : T(b, 12)], arvo = [sch ? T(b, 15) : T(b, 14), T(b, 19)];
    if (even) { sp("mum", morning[0], morning[1], "Night before Cooper's birthday"); sp("dad", arvo[0], arvo[1], "Cooper's birthday"); }
    else { sp("dad", morning[0], morning[1], "Night before Cooper's birthday"); sp("mum", arvo[0], arvo[1], "Cooper's birthday"); }
    // Christmas
    const x = di(y, 12, 25);
    if (even) { sp("mum", T(x - 1, 16), T(x, 12), "Christmas Eve (Mum)"); sp("dad", T(x, 12), T(x + 1, 12), "Christmas (Dad)"); }
    else { sp("dad", T(x - 1, 16), T(x, 12), "Christmas Eve (Dad)"); sp("mum", T(x, 12), T(x + 1, 12), "Christmas (Mum)"); }
  }
}

/* ---------- per-day derivation ---------- */
let BOUNDS = new Map();
function indexBounds() {
  BOUNDS = new Map();
  const put = t => { const d = Math.floor(t / DAY); if (!BOUNDS.has(d)) BOUNDS.set(d, new Set()); BOUNDS.get(d).add(t); };
  [...BASE, ...SPECIAL, ...CHANGES].forEach(c => { put(c.s); put(c.e); });
}
function placeFor(t, from, to) {
  const ch = CHANGES.find(c => (c.s === t || c.e === t) && c.place);
  if (ch) return ch.place;
  const d = Math.floor(t / DAY), m = t % DAY;
  if (isSchool(d) && ((m === 15 * 60 && to === "dad") || (m === 9 * 60 && from === "dad"))) return "School";
  return "Mum's home";
}
function changeoverText(c) {
  const p = c.place, at = fmtTime(c.t % DAY);
  if (c.to === "dad") return p === "School" ? `Dad picks Cooper up from school (${at})` : `Dad picks Cooper up from ${p} at ${at}`;
  return p === "School" ? `Dad drops Cooper at school (${at})` : `Dad drops Cooper at ${p} at ${at}`;
}
function dayInfo(i) {
  const times = [...(BOUNDS.get(i) || [])].sort((a, b) => a - b);
  const trans = [];
  for (const t of times) { const from = carer(t - 1), to = carer(t); if (from !== to) trans.push({ t, from, to, place: placeFor(t, from, to) }); }
  const segs = []; let cur = T(i, 0), who = carer(cur);
  for (const tr of trans) { segs.push({ s: cur, e: tr.t, who }); cur = tr.t; who = tr.to; }
  segs.push({ s: cur, e: T(i + 1, 0), who });
  const night = carer(T(i, 23, 59));
  const hol = holidayOf(i);
  const inRange = i >= RANGE_START && i <= RANGE_END;
  let run = null;
  if (isSchool(i)) run = { am: carer(T(i, 8, 30)), pm: carer(T(i, 15, 30)) };
  const mumPickup = !!run && trans.some(t => t.t % DAY === 540 && t.from === "dad" && t.place === "School");
  return { i, trans, segs, night, hol, inRange, run, mumPickup, notes: NOTES.get(i) || [], ph: PH.get(i) };
}
const toMin = s => { const [h, m] = (s || "00:00").split(":").map(Number); return h * 60 + (m || 0); };
/* userChanges = one-off swaps from the app. AGREED (above) always applies first, so app swaps win over it. */
function rebuild(userChanges) {
  buildBase();
  CHANGES = AGREED.concat(userChanges || []).map(c => ({ s: fromIso(c.startDate) * DAY + toMin(c.startTime), e: fromIso(c.endDate) * DAY + toMin(c.endTime), who: c.who, place: c.place || "", why: c.note || "Agreed change", id: c.id, agreed: !c.id })).filter(c => c.e > c.s);
  indexBounds();
}
rebuild([]);

/* For Family Hub (index.html) */
var Custody = { rebuild, dayInfo, di, iso, fromIso, fmtTime, fmtDay, changeoverText, carer, T, DAY, NAME, holidayOf, RANGE_START, RANGE_END };
if (typeof module !== "undefined") module.exports = Object.assign({ TERMS, HOLS, AGREED, isSchool }, Custody);
