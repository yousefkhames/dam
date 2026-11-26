(function () {
  'use strict';
  var L = window.DamLogic, KEY = 'dam.v1';
  var I18N = {
    en: { brand: 'Dam', tabHome: 'Next', tabChart: 'Chart', tabLog: 'Log', tabSettings: 'Settings',
      mySet: 'Your blood type', pick: 'Pick yours to personalise the app', eligibleNow: 'You can donate now', daysToGo: 'days until eligible',
      dayToGo: 'day until eligible', nextOn: 'Next eligible', lastOn: 'Last donation', neverYet: 'No donation logged yet', every: 'every {n} days',
      overdue: 'Eligible for {n} days', today: 'Eligible from today', logToday: 'Log a donation', addCal: 'Add to calendar', notif: 'Remind me when I open the app',
      notifOn: 'Reminders on', notifDenied: 'Notifications are blocked in this browser', notifNote: 'Reminders only show when the app is opened. There is no server to push them.',
      allTypes: 'All donation types', whole: 'Whole blood', double: 'Double red cells', plasma: 'Plasma', platelets: 'Platelets', eligibleShort: 'Eligible', inDays: 'in {n} d',
      guide: 'The intervals are a general guideline and you can edit them in Settings. Your local blood service decides. This app is not medical advice.',
      chartTitle: 'Who can give to whom', red: 'Red cells', plasmaMode: 'Plasma', rowsDonor: 'Donor (rows)', colsRec: 'Recipient (columns)', canGiveTo: 'Can give to', canGetFrom: 'Can receive from',
      yes: 'Compatible', no: 'Not compatible', chartNote: 'Basic ABO and Rh rules only. Real transfusions also depend on cross-matching and clinical checks.', tapType: 'Tap a type to highlight it',
      logTitle: 'Donation log', add: 'Add donation', date: 'Date', kind: 'Type', place: 'Place (optional)', note: 'Note (optional)', save: 'Save', cancel: 'Cancel', edit: 'Edit', del: 'Delete',
      confirmDel: 'Delete this donation?', total: 'Donations', litres: 'Litres (approx.)', since: 'Since', emptyLog: 'Nothing logged yet. Add your first donation or load sample data in Settings.',
      exportCsv: 'Export CSV', exportJson: 'Backup JSON', importJson: 'Restore JSON', imported: 'Imported {n} donations', badFile: 'That file could not be read', badDate: 'Pick a valid date', futureDate: 'That date is in the future',
      saved: 'Saved', deleted: 'Deleted', intervals: 'Waiting time between donations (days)', reset: 'Restore defaults', sample: 'Load sample data', clear: 'Erase all my data', confirmClear: 'Erase everything stored in this browser?',
      cleared: 'All data erased', sampleOn: 'Sample data loaded', dataTitle: 'Your data', dataNote: 'Everything stays in this browser (localStorage). Nothing is uploaded. Clearing browser data erases it, so keep a backup.',
      lang: 'Language', calTitle: 'Dam: eligible to donate again', calDesc: 'Estimated from your own interval setting, not medical advice.', unit: 'd', mLabel: 'Approx. volumes: whole 450 ml, double red 360 ml, plasma 650 ml, platelets 250 ml.', other: 'Other' },
    ar: { brand: 'دم', tabHome: 'القادم', tabChart: 'الجدول', tabLog: 'السجل', tabSettings: 'الإعدادات',
      mySet: 'فصيلة دمك', pick: 'اختر فصيلتك لتخصيص التطبيق', eligibleNow: 'تقدر تتبرع الآن', daysToGo: 'يوم حتى تصبح مؤهلاً',
      dayToGo: 'يوم حتى تصبح مؤهلاً', nextOn: 'أقرب موعد للتبرع', lastOn: 'آخر تبرع', neverYet: 'لا يوجد تبرع مسجل بعد', every: 'كل {n} يوماً',
      overdue: 'مؤهل منذ {n} يوماً', today: 'مؤهل من اليوم', logToday: 'سجّل تبرعاً', addCal: 'أضف إلى التقويم', notif: 'ذكّرني عند فتح التطبيق',
      notifOn: 'التذكير مفعّل', notifDenied: 'الإشعارات محظورة في هذا المتصفح', notifNote: 'التذكير يظهر فقط عند فتح التطبيق، لأنه لا يوجد خادم لإرسال الإشعارات.',
      allTypes: 'كل أنواع التبرع', whole: 'دم كامل', double: 'خلايا حمراء مزدوجة', plasma: 'بلازما', platelets: 'صفائح دموية', eligibleShort: 'مؤهل', inDays: 'بعد {n} يوم',
      guide: 'المدد إرشاد عام ويمكنك تعديلها من الإعدادات. الجهة الصحية المحلية هي المرجع. هذا التطبيق ليس نصيحة طبية.',
      chartTitle: 'من يعطي من', red: 'خلايا حمراء', plasmaMode: 'بلازما', rowsDonor: 'المتبرع (الصفوف)', colsRec: 'المستقبل (الأعمدة)', canGiveTo: 'يعطي إلى', canGetFrom: 'يستقبل من',
      yes: 'متوافق', no: 'غير متوافق', chartNote: 'قواعد ABO وRh الأساسية فقط. نقل الدم الفعلي يحتاج فحص توافق وتقييماً طبياً.', tapType: 'اضغط على فصيلة لإبرازها',
      logTitle: 'سجل التبرعات', add: 'أضف تبرعاً', date: 'التاريخ', kind: 'النوع', place: 'المكان (اختياري)', note: 'ملاحظة (اختياري)', save: 'حفظ', cancel: 'إلغاء', edit: 'تعديل', del: 'حذف',
      confirmDel: 'حذف هذا التبرع؟', total: 'التبرعات', litres: 'اللترات (تقريباً)', since: 'منذ', emptyLog: 'لا يوجد شيء بعد. أضف أول تبرع أو حمّل بيانات تجريبية من الإعدادات.',
      exportCsv: 'تصدير CSV', exportJson: 'نسخة احتياطية JSON', importJson: 'استعادة JSON', imported: 'تم استيراد {n} تبرعاً', badFile: 'تعذّرت قراءة الملف', badDate: 'اختر تاريخاً صحيحاً', futureDate: 'هذا التاريخ في المستقبل',
      saved: 'تم الحفظ', deleted: 'تم الحذف', intervals: 'مدة الانتظار بين التبرعات (بالأيام)', reset: 'استعادة الافتراضي', sample: 'تحميل بيانات تجريبية', clear: 'مسح كل بياناتي', confirmClear: 'مسح كل ما هو مخزّن في هذا المتصفح؟',
      cleared: 'تم مسح كل البيانات', sampleOn: 'تم تحميل البيانات التجريبية', dataTitle: 'بياناتك', dataNote: 'كل شيء يبقى في هذا المتصفح (localStorage). لا يُرفع شيء. مسح بيانات المتصفح يحذفها، فاحتفظ بنسخة احتياطية.',
      lang: 'اللغة', calTitle: 'دم: يمكنك التبرع مجدداً', calDesc: 'تقدير مبني على المدة التي ضبطتها أنت وليس نصيحة طبية.', unit: 'ي', mLabel: 'أحجام تقريبية: دم كامل 450 مل، خلايا حمراء مزدوجة 360 مل، بلازما 650 مل، صفائح 250 مل.', other: 'أخرى' }
  };
  var S = load();
  function defaults() { return { lang: (navigator.language || 'ar').slice(0, 2) === 'en' ? 'en' : 'ar', myType: null, focus: 'whole', mode: 'red', sel: null,
    intervals: Object.assign({}, L.DEFAULT_INTERVALS), donations: [], notify: false, notified: '' }; }
  function load() {
    var d = defaults();
    try { var r = JSON.parse(localStorage.getItem(KEY)); if (r && typeof r === 'object') {
      if (r.lang === 'en' || r.lang === 'ar') d.lang = r.lang;
      if (L.TYPES.indexOf(r.myType) >= 0) d.myType = r.myType;
      if (L.KINDS.indexOf(r.focus) >= 0) d.focus = r.focus;
      if (r.mode === 'plasma') d.mode = 'plasma';
      L.KINDS.forEach(function (k) { d.intervals[k] = L.clampInterval(r.intervals && r.intervals[k], L.DEFAULT_INTERVALS[k]); });
      if (Array.isArray(r.donations)) d.donations = r.donations.map(L.sanitizeDonation).filter(Boolean);
      d.notify = !!r.notify; d.notified = typeof r.notified === 'string' ? r.notified : '';
    } } catch (e) {}
    return d;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Storage full or blocked'); } }
  function t(k, v) { var s = (I18N[S.lang][k] != null ? I18N[S.lang][k] : I18N.en[k]) || k; if (v) Object.keys(v).forEach(function (n) { s = s.replace('{' + n + '}', v[n]); }); return s; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function num(n) { return new Intl.NumberFormat(S.lang === 'ar' ? 'ar-EG' : 'en').format(n); }
  function dfmt(s) { if (!s) return ''; var p = s.split('-').map(Number); return new Intl.DateTimeFormat(S.lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(Date.UTC(p[0], p[1] - 1, p[2], 12)); }
  function tn() { return L.today(); }
  function toast(m) { var e = document.getElementById('toast'); e.textContent = m; e.className = 'show'; clearTimeout(toast.t); toast.t = setTimeout(function () { e.className = ''; }, 2200); }
  function ty(x) { return '<bdi dir="ltr">' + esc(x) + '</bdi>'; }

  function drop(p, cls) {
    var y = 114 - 108 * p;
    return '<svg class="drop ' + cls + '" viewBox="0 0 100 120" role="img" aria-label="' + Math.round(p * 100) + '%"><defs><clipPath id="dc"><path d="M50 6C50 6 14 52 14 78a36 36 0 0 0 72 0C86 52 50 6 50 6Z"/></clipPath></defs>' +
      '<path class="shell" d="M50 6C50 6 14 52 14 78a36 36 0 0 0 72 0C86 52 50 6 50 6Z"/><g clip-path="url(#dc)"><g class="liqg"><rect class="liq" x="0" y="' + y + '" width="100" height="130"/>' +
      '<path class="liq" d="M0 ' + y + 'q12 -6 25 0t25 0t25 0t25 0v6H0z" style="opacity:.0"/></g></g><path class="shine" d="M30 80a22 22 0 0 0 14 22"/></svg>';
  }
  function statusAll() { var td = tn(); var o = {}; L.KINDS.forEach(function (k) { o[k] = L.status(S.donations, k, S.intervals, td); }); return o; }

  function vHome() {
    var st = statusAll(), f = st[S.focus], h = '';
    h += '<section class="card"><h3>' + t('mySet') + '</h3>' + (S.myType ? '' : '<p class="muted small">' + t('pick') + '</p>') + '<div class="chips" role="group" aria-label="' + t('mySet') + '">' +
      L.TYPES.map(function (x) { return '<button class="chip" data-act="mytype" data-v="' + x + '" aria-pressed="' + (S.myType === x) + '">' + ty(x) + '</button>'; }).join('') + '</div></section>';
    var hero = f.eligible ? 'eligible' : '';
    h += '<section class="card hero ' + hero + '" aria-live="polite">' + drop(f.progress, '') + '<div class="muted small">' + t(S.focus) + '</div>';
    if (!f.last) h += '<div class="bigno">' + t('eligibleShort') + '</div><div class="muted">' + t('neverYet') + '</div>';
    else if (f.eligible) h += '<div class="bigno">' + t('eligibleNow') + '</div><div class="muted">' + (f.overdue ? t('overdue', { n: num(f.overdue) }) : t('today')) + '</div>';
    else h += '<div class="bigno">' + num(f.daysLeft) + '</div><div>' + (f.daysLeft === 1 ? t('dayToGo') : t('daysToGo')) + '</div><div class="muted">' + t('nextOn') + ': <b>' + dfmt(f.next) + '</b></div>';
    if (f.last) h += '<div class="muted small">' + t('lastOn') + ': ' + dfmt(f.last) + ' · ' + t('every', { n: num(f.interval) }) + '</div>';
    h += '<div class="row" style="justify-content:center;margin-top:8px"><button class="btn" data-act="add">' + t('logToday') + '</button>' +
      (f.next ? '<button class="btn alt" data-act="ics">' + t('addCal') + '</button>' : '') + '</div></section>';
    h += '<section class="card"><h3>' + t('allTypes') + '</h3><div class="kinds">' + L.KINDS.map(function (k) {
      var s = st[k]; return '<button class="kind ' + (s.eligible ? 'ok' : '') + '" data-act="focus" data-v="' + k + '" style="text-align:start;font:inherit;color:inherit;cursor:pointer;' + (S.focus === k ? 'border-color:var(--blood);border-width:2px' : '') + '" aria-pressed="' + (S.focus === k) + '"><b>' + t(k) + '</b><span class="tag">' +
        (s.eligible ? t('eligibleShort') : t('inDays', { n: num(s.daysLeft) })) + '</span><span class="bar"><i style="width:' + Math.round(s.progress * 100) + '%"></i></span></button>';
    }).join('') + '</div></section>';
    h += '<section class="card"><label class="row" style="font-weight:600;cursor:pointer"><input type="checkbox" id="notif" style="width:24px;min-height:24px" ' + (S.notify ? 'checked' : '') + '> ' + t('notif') + '</label><p class="muted small" style="margin:6px 0 0">' + t('notifNote') + '</p></section>';
    h += '<div class="note">' + t('guide') + '</div>';
    return h;
  }
  function vChart() {
    var m = S.mode, sel = S.sel, hlRow = sel, h = '<h1>' + t('chartTitle') + '</h1><div class="seg" role="group"><button data-act="mode" data-v="red" aria-pressed="' + (m === 'red') + '">' + t('red') + '</button><button data-act="mode" data-v="plasma" aria-pressed="' + (m === 'plasma') + '">' + t('plasmaMode') + '</button></div>';
    h += '<p class="muted small">' + t('tapType') + '</p><div class="chips" style="margin-bottom:14px">' + L.TYPES.map(function (x) { return '<button class="chip" data-act="sel" data-v="' + x + '" aria-pressed="' + (sel === x) + '">' + ty(x) + '</button>'; }).join('') + '</div>';
    if (sel) {
      h += '<div class="card"><h3>' + ty(sel) + ' · ' + t('canGiveTo') + '</h3><div class="chips">' + L.recipientsOf(m, sel).map(function (x) { return '<span class="chip static on">' + ty(x) + '</span>'; }).join('') + '</div>' +
        '<h3 style="margin-top:14px">' + t('canGetFrom') + '</h3><div class="chips">' + L.donorsFor(m, sel).map(function (x) { return '<span class="chip static on">' + ty(x) + '</span>'; }).join('') + '</div></div>';
    }
    h += '<div class="matwrap"><table class="mat"><caption class="sr">' + t('rowsDonor') + ' / ' + t('colsRec') + '</caption><thead><tr><th scope="col"><span class="sr">' + t('rowsDonor') + '</span></th>' +
      L.TYPES.map(function (c) { return '<th scope="col" class="' + (sel === c ? 'hl' : '') + '">' + ty(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      L.TYPES.map(function (r) { return '<tr><th scope="row" class="' + (sel === r ? 'hl' : '') + '">' + ty(r) + '</th>' + L.TYPES.map(function (c) {
        var ok = L.canGive(m, r, c), hl = sel && (sel === r || sel === c) ? ' hl' : '';
        return '<td class="' + (ok ? 'y' : 'n') + hl + '" aria-label="' + esc(r + ' → ' + c + ': ' + (ok ? t('yes') : t('no'))) + '">' + (ok ? '✓' : '·') + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    h += '<p class="muted small">' + t('rowsDonor') + ' → ' + t('colsRec') + '</p><div class="note">' + t('chartNote') + '</div>';
    return h;
  }
  function vLog() {
    var list = L.sortDesc(S.donations), s = L.stats(S.donations);
    var h = '<div class="row" style="justify-content:space-between;margin-bottom:12px"><h1 style="margin:0">' + t('logTitle') + '</h1><button class="btn" data-act="add">+ ' + t('add') + '</button></div>';
    h += '<div class="stats"><div class="stat"><b>' + num(s.count) + '</b><span>' + t('total') + '</span></div><div class="stat"><b>' + num(s.liters) + '</b><span>' + t('litres') + '</span></div><div class="stat"><b style="font-size:17px;padding-top:9px">' + (s.first ? dfmt(s.first) : '–') + '</b><span>' + t('since') + '</span></div></div>';
    if (!list.length) h += '<div class="card empty">' + t('emptyLog') + '</div>';
    else h += '<div class="card" style="padding:6px 18px">' + list.map(function (d) {
      return '<div class="entry"><span class="dot k-' + d.kind + '" aria-hidden="true"></span><div><b>' + t(d.kind) + '</b> <span class="muted">· ' + dfmt(d.date) + '</span>' +
        (d.place ? '<div class="small">' + esc(d.place) + '</div>' : '') + (d.note ? '<div class="small muted">' + esc(d.note) + '</div>' : '') + '</div>' +
        '<div class="acts"><button class="icon" data-act="edit" data-v="' + esc(d.id) + '" aria-label="' + t('edit') + '">✎</button><button class="icon" data-act="del" data-v="' + esc(d.id) + '" aria-label="' + t('del') + '">🗑</button></div></div>'; }).join('') + '</div>';
    h += '<p class="muted small">' + t('mLabel') + '</p><div class="row"><button class="btn ghost" data-act="csv">' + t('exportCsv') + '</button><button class="btn ghost" data-act="json">' + t('exportJson') + '</button><label class="btn ghost" style="margin:0;cursor:pointer">' + t('importJson') + '<input type="file" id="imp" accept="application/json,.json" class="sr"></label></div>';
    return h;
  }
  function vSettings() {
    var h = '<h1>' + t('tabSettings') + '</h1><section class="card"><h3>' + t('intervals') + '</h3><p class="muted small">' + t('guide') + '</p><div class="grid2">' +
      L.KINDS.map(function (k) { return '<div class="field"><label for="iv-' + k + '">' + t(k) + '</label><input id="iv-' + k + '" type="number" inputmode="numeric" min="1" max="730" value="' + S.intervals[k] + '" data-iv="' + k + '"></div>'; }).join('') +
      '</div><button class="btn ghost" data-act="resetiv">' + t('reset') + '</button></section>';
    h += '<section class="card"><h3>' + t('lang') + '</h3><div class="seg"><button data-act="lang" data-v="ar" aria-pressed="' + (S.lang === 'ar') + '">العربية</button><button data-act="lang" data-v="en" aria-pressed="' + (S.lang === 'en') + '">English</button></div></section>';
    h += '<section class="card"><h3>' + t('dataTitle') + '</h3><p class="muted small">' + t('dataNote') + '</p><div class="row"><button class="btn ghost" data-act="sample">' + t('sample') + '</button><button class="btn danger" data-act="clear">' + t('clear') + '</button></div></section>';
    return h;
  }
  var views = { home: vHome, chart: vChart, log: vLog, settings: vSettings };
  function route() { var r = (location.hash || '#home').slice(1); return views[r] ? r : 'home'; }
  function render(keepFocus) {
    var r = route(), v = document.getElementById('view');
    document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('langBtn').textContent = S.lang === 'ar' ? 'EN' : 'ع';
    document.getElementById('langBtn').setAttribute('aria-label', t('lang'));
    document.querySelectorAll('[data-i18n]').forEach(function (e) { e.textContent = t(e.getAttribute('data-i18n')); });
    document.querySelectorAll('.tabs a').forEach(function (a) { if (a.dataset.tab === r) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    var y = window.scrollY; v.innerHTML = views[r](); if (keepFocus) window.scrollTo(0, y);
  }
  function dialog(d) {
    var el = document.createElement('dialog'), isNew = !d; d = d || { date: tn(), kind: S.focus, place: '', note: '' };
    el.innerHTML = '<form method="dialog" id="df"><h2>' + t(isNew ? 'add' : 'edit') + '</h2><div class="field"><label for="f-date">' + t('date') + '</label><input id="f-date" type="date" required value="' + d.date + '" max="' + tn() + '"></div>' +
      '<div class="field"><label for="f-kind">' + t('kind') + '</label><select id="f-kind">' + L.KINDS.map(function (k) { return '<option value="' + k + '"' + (k === d.kind ? ' selected' : '') + '>' + t(k) + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="f-place">' + t('place') + '</label><input id="f-place" maxlength="80" value="' + esc(d.place) + '"></div><div class="field"><label for="f-note">' + t('note') + '</label><input id="f-note" maxlength="200" value="' + esc(d.note) + '"></div>' +
      '<div class="row"><button class="btn" type="submit" value="ok">' + t('save') + '</button><button class="btn ghost" type="button" id="f-cancel">' + t('cancel') + '</button></div></form>';
    document.body.appendChild(el); el.showModal();
    el.querySelector('#f-cancel').onclick = function () { el.close(); };
    el.addEventListener('close', function () { el.remove(); });
    el.querySelector('#df').onsubmit = function (e) {
      var date = el.querySelector('#f-date').value;
      if (!L.validDate(date)) { e.preventDefault(); toast(t('badDate')); return; }
      if (date > tn()) { e.preventDefault(); toast(t('futureDate')); return; }
      var rec = L.sanitizeDonation({ id: isNew ? null : d.id, date: date, kind: el.querySelector('#f-kind').value, place: el.querySelector('#f-place').value.trim(), note: el.querySelector('#f-note').value.trim() });
      if (isNew) S.donations.push(rec); else S.donations = S.donations.map(function (x) { return x.id === d.id ? rec : x; });
      S.focus = rec.kind; save(); render(true); toast(t('saved'));
    };
    setTimeout(function () { var i = el.querySelector('#f-date'); if (i) i.focus(); }, 30);
  }
  function download(name, text, type) {
    var a = document.createElement('a'), u = URL.createObjectURL(new Blob([text], { type: type }));
    a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 1000);
  }
  function sample() {
    var td = tn(), d = function (n) { return L.addDays(td, -n); };
    S.donations = [['whole', 160, 'Alexandria Blood Bank'], ['whole', 104, 'Alexandria Blood Bank'], ['plasma', 77, 'Red Crescent Center'], ['whole', 40, 'University Hospital drive'], ['platelets', 3, 'Red Crescent Center']]
      .map(function (x, i) { return L.sanitizeDonation({ id: 'sample' + i, date: d(x[1]), kind: x[0], place: x[2], note: i === 3 ? 'Campus drive' : '' }); });
    S.myType = S.myType || 'O+'; S.focus = 'whole'; save(); render(); toast(t('sampleOn'));
  }
  function checkNotify() {
    if (!S.notify || !('Notification' in window) || Notification.permission !== 'granted') return;
    var td = tn(); if (S.notified === td) return; var st = statusAll();
    var due = L.KINDS.filter(function (k) { return st[k].last && st[k].eligible; });
    if (due.length) { try { new Notification(t('calTitle'), { body: due.map(function (k) { return t(k); }).join(' · '), icon: 'logo.svg' }); S.notified = td; save(); } catch (e) {} }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return; var a = b.dataset.act, v = b.dataset.v;
    if (a === 'mytype') { S.myType = S.myType === v ? null : v; S.sel = S.myType || S.sel; save(); render(true); }
    else if (a === 'focus') { S.focus = v; save(); render(true); }
    else if (a === 'add') dialog();
    else if (a === 'edit') dialog(S.donations.filter(function (x) { return x.id === v; })[0]);
    else if (a === 'del') { if (confirm(t('confirmDel'))) { S.donations = S.donations.filter(function (x) { return x.id !== v; }); save(); render(true); toast(t('deleted')); } }
    else if (a === 'mode') { S.mode = v; save(); render(true); }
    else if (a === 'sel') { S.sel = S.sel === v ? null : v; save(); render(true); }
    else if (a === 'lang') { S.lang = v; save(); render(true); }
    else if (a === 'resetiv') { S.intervals = Object.assign({}, L.DEFAULT_INTERVALS); save(); render(true); }
    else if (a === 'sample') sample();
    else if (a === 'clear') { if (confirm(t('confirmClear'))) { S = defaults(); localStorage.removeItem(KEY); render(); toast(t('cleared')); } }
    else if (a === 'csv') download('dam-donations.csv', L.toCSV(S.donations), 'text/csv');
    else if (a === 'json') download('dam-backup.json', JSON.stringify({ app: 'dam', v: 1, donations: S.donations, intervals: S.intervals }, null, 2), 'application/json');
    else if (a === 'ics') { var f = statusAll()[S.focus]; if (f.next) download('dam-next-donation.ics', L.toICS(f.next, t('calTitle') + ' (' + t(S.focus) + ')', t('calDesc'), f.next + '-' + S.focus + '@dam'), 'text/calendar'); }
  });
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (el.id === 'notif') {
      if (!el.checked) { S.notify = false; save(); return; }
      if (!('Notification' in window)) { el.checked = false; toast(t('notifDenied')); return; }
      Notification.requestPermission().then(function (p) { if (p === 'granted') { S.notify = true; save(); toast(t('notifOn')); checkNotify(); } else { S.notify = false; el.checked = false; save(); toast(t('notifDenied')); } });
    } else if (el.dataset && el.dataset.iv) { S.intervals[el.dataset.iv] = L.clampInterval(el.value, L.DEFAULT_INTERVALS[el.dataset.iv]); el.value = S.intervals[el.dataset.iv]; save(); toast(t('saved')); }
    else if (el.id === 'imp' && el.files[0]) {
      var rd = new FileReader(); rd.onload = function () {
        try { var o = JSON.parse(rd.result), arr = (Array.isArray(o) ? o : o.donations).map(L.sanitizeDonation).filter(Boolean); if (!Array.isArray(arr)) throw 0;
          var have = {}; S.donations.forEach(function (x) { have[x.date + x.kind] = 1; }); var add = arr.filter(function (x) { return !have[x.date + x.kind]; });
          S.donations = S.donations.concat(add); if (o.intervals) L.KINDS.forEach(function (k) { if (o.intervals[k]) S.intervals[k] = L.clampInterval(o.intervals[k], S.intervals[k]); });
          save(); render(); toast(t('imported', { n: num(add.length) })); } catch (err) { toast(t('badFile')); }
      }; rd.readAsText(el.files[0]);
    }
  });
  document.getElementById('langBtn').addEventListener('click', function () { S.lang = S.lang === 'ar' ? 'en' : 'ar'; save(); render(true); });
  window.addEventListener('hashchange', function () { render(); window.scrollTo(0, 0); });
  render(); checkNotify();
  window.__dam = { state: function () { return S; } };
})();
