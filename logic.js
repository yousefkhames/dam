(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.DamLogic = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var TYPES = ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'];
  var DEFAULT_INTERVALS = { whole: 56, double: 112, plasma: 28, platelets: 7 };
  var KINDS = ['whole', 'double', 'plasma', 'platelets'];

  function antigens(t) {
    var abo = t.replace(/[+-]$/, '');
    return { A: abo.indexOf('A') >= 0, B: abo.indexOf('B') >= 0, D: t.slice(-1) === '+' };
  }
  // Red cells: donor antigens must be a subset of recipient antigens.
  function canGiveRed(donor, rec) {
    var d = antigens(donor), r = antigens(rec);
    return (!d.A || r.A) && (!d.B || r.B) && (!d.D || r.D);
  }
  // Plasma: recipient's ABO antigens must be a subset of donor's (Rh ignored).
  function canGivePlasma(donor, rec) {
    var d = antigens(donor), r = antigens(rec);
    return (!r.A || d.A) && (!r.B || d.B);
  }
  function canGive(mode, donor, rec) {
    return mode === 'plasma' ? canGivePlasma(donor, rec) : canGiveRed(donor, rec);
  }
  function recipientsOf(mode, donor) { return TYPES.filter(function (t) { return canGive(mode, donor, t); }); }
  function donorsFor(mode, rec) { return TYPES.filter(function (t) { return canGive(mode, t, rec); }); }

  function validDate(s) {
    if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    var p = s.split('-').map(Number), d = new Date(Date.UTC(p[0], p[1] - 1, p[2], 12));
    return d.getUTCFullYear() === p[0] && d.getUTCMonth() === p[1] - 1 && d.getUTCDate() === p[2];
  }
  function toUTC(s) { var p = s.split('-').map(Number); return Date.UTC(p[0], p[1] - 1, p[2], 12); }
  function fmt(ms) {
    var d = new Date(ms);
    return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
  }
  function addDays(s, n) { return fmt(toUTC(s) + n * 86400000); }
  function diffDays(a, b) { return Math.round((toUTC(b) - toUTC(a)) / 86400000); }
  function today(now) {
    var d = now || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function clampInterval(n, fallback) {
    n = Math.round(Number(n));
    if (!isFinite(n) || n < 1) return fallback;
    return Math.min(n, 730);
  }
  function lastOf(donations, kind) {
    var best = null;
    donations.forEach(function (x) {
      if (kind && x.kind !== kind) return;
      if (!best || x.date > best.date) best = x;
    });
    return best;
  }
  // Status for one kind: based on the latest donation of that kind.
  function status(donations, kind, intervals, todayStr) {
    var last = lastOf(donations, kind);
    var iv = clampInterval(intervals[kind], DEFAULT_INTERVALS[kind]);
    if (!last) return { kind: kind, interval: iv, last: null, next: null, daysLeft: 0, elapsed: null, progress: 1, eligible: true };
    var next = addDays(last.date, iv);
    var daysLeft = diffDays(todayStr, next);
    var elapsed = Math.max(0, diffDays(last.date, todayStr));
    return { kind: kind, interval: iv, last: last.date, next: next, daysLeft: Math.max(daysLeft, 0), overdue: Math.max(-daysLeft, 0),
      elapsed: elapsed, progress: Math.max(0, Math.min(1, elapsed / iv)), eligible: daysLeft <= 0 };
  }
  function stats(donations) {
    var vol = { whole: 450, double: 360, plasma: 650, platelets: 250 }; // rough mL, illustrative
    var by = {}, ml = 0;
    KINDS.forEach(function (k) { by[k] = 0; });
    donations.forEach(function (d) { by[d.kind] = (by[d.kind] || 0) + 1; ml += vol[d.kind] || 0; });
    var first = donations.length ? donations.reduce(function (a, b) { return a.date < b.date ? a : b; }).date : null;
    return { count: donations.length, by: by, liters: Math.round(ml / 100) / 10, first: first };
  }
  function sortDesc(list) { return list.slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; }); }
  function sanitizeDonation(x) {
    if (!x || !validDate(x.date) || KINDS.indexOf(x.kind) < 0) return null;
    return { id: String(x.id || ('d' + Math.random().toString(36).slice(2, 10))), date: x.date, kind: x.kind,
      place: String(x.place || '').slice(0, 80), note: String(x.note || '').slice(0, 200) };
  }
  function csvCell(v) {
    v = String(v == null ? '' : v);
    if (/^[=+\-@]/.test(v)) v = "'" + v; // spreadsheet formula guard
    return '"' + v.replace(/"/g, '""') + '"';
  }
  function toCSV(donations) {
    var rows = ['date,type,place,note'];
    sortDesc(donations).forEach(function (d) { rows.push([d.date, d.kind, d.place, d.note].map(csvCell).join(',')); });
    return rows.join('\r\n');
  }
  function toICS(next, title, desc, uid) {
    var d = next.replace(/-/g, ''), e = addDays(next, 1).replace(/-/g, '');
    function esc(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Dam//EN', 'BEGIN:VEVENT', 'UID:' + (uid || d + '@dam'),
      'DTSTAMP:' + d + 'T000000Z', 'DTSTART;VALUE=DATE:' + d, 'DTEND;VALUE=DATE:' + e, 'SUMMARY:' + esc(title),
      'DESCRIPTION:' + esc(desc), 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(title), 'TRIGGER:-P1D', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  }
  return { TYPES: TYPES, KINDS: KINDS, DEFAULT_INTERVALS: DEFAULT_INTERVALS, antigens: antigens, canGiveRed: canGiveRed,
    canGivePlasma: canGivePlasma, canGive: canGive, recipientsOf: recipientsOf, donorsFor: donorsFor, validDate: validDate,
    addDays: addDays, diffDays: diffDays, today: today, clampInterval: clampInterval, lastOf: lastOf, status: status,
    stats: stats, sortDesc: sortDesc, sanitizeDonation: sanitizeDonation, toCSV: toCSV, toICS: toICS };
});
