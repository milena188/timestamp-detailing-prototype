(function () {
  'use strict';

  var CLASSES = [
    { id: 'compact', name: 'Компакт', ex: 'напр. Audi A3, BMW 1' },
    { id: 'sedan', name: 'Седан або універсал', ex: 'напр. Audi A6, BMW 5' },
    { id: 'suv', name: 'SUV', ex: 'напр. Audi Q7, BMW X5' },
    { id: 'coupe', name: 'Купе або спорткар', ex: 'напр. Porsche 911' }
  ];
  var PKG = [
    { id: 'restore', name: 'Відновити вживане авто', price: 1070, days: '2–3 дні', d: 3, extra: 'окремо — 1 187 €' },
    { id: 'lease', name: 'Здати лізинг або продати', price: 460, days: '≈ 1 день', d: 1, extra: 'окремо — 508 €' },
    { id: 'protect', name: 'Захистити нове авто', price: 1970, days: '≈ 3 дні', d: 3, extra: 'окремо — 2 188 €' }
  ];
  var SVC = [
    { id: 'salon', name: 'Хімчистка салону', price: 159, days: '≈ 6 годин', d: 0 },
    { id: 'pol1', name: 'Полірування в 1 крок', price: 349, days: '≈ 1 день', d: 1 },
    { id: 'corr', name: 'Корекція лаку (2 кроки)', price: 629, days: '≈ 2 дні', d: 2 },
    { id: 'cer', name: 'Кераміка', price: 399, days: '≈ 2 дні', d: 2 },
    { id: 'film', name: 'Плівка на перед', price: 1700, days: '1–2 дні', d: 2 },
    { id: 'glass', name: 'Покриття скла', price: 89, days: 'у межах дня', d: 0 }
  ];
  var LEVELS = {
    interior: [['low', 'Легкий', 'пил, крихти'], ['mid', 'Середній', 'плями на сидіннях, бруд на килимах'], ['high', 'Сильний', 'запах, глибокі плями, шерсть тварин']],
    body: [['low', 'Легкий', 'поодинокі дрібні подряпини'], ['mid', 'Середній', 'павутинка по всьому кузову'], ['high', 'Сильний', 'подряпини, які відчуваються нігтем']]
  };
  var MSG = {
    cls: 'Оберіть клас авто.',
    model: 'Вкажіть марку і модель — від них залежить ціна.',
    pick: 'Оберіть пакет або хоча б одну послугу.',
    date: 'Оберіть дату, коли привезете авто.',
    name: 'Напишіть, як до вас звертатися.',
    phone: 'Перевірте номер: потрібен код країни, напр. +49 …',
    email: 'Схоже, в адресі помилка. Приклад: name@mail.de'
  };
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var PHONE_RE = /^\+\d[\d\s]{6,}$/;

  var root = document.getElementById('calc-root');
  var inDays = function (n) { return new Date(Date.now() + n * 864e5).toISOString().slice(0, 10); };
  var s = { step: 1, cls: '', model: '', mode: 'pkg', pkg: '', svc: {}, interior: 'mid', body: 'mid', date: '', time: 'зранку', deadline: '', name: '', phone: '', email: '', comment: '', err: {}, showSave: false, saveEmail: '', saved: false, calAdded: false };

  var state = new URLSearchParams(location.search).get('state');
  var filled = { cls: 'sedan', model: 'Audi A6', mode: 'pkg', pkg: 'restore', date: inDays(3) };
  if (state === 'error') {
    Object.assign(s, filled, { step: 6, phone: '0151 234', email: 'name@mail', err: { name: MSG.name, phone: MSG.phone, email: MSG.email } });
  } else if (state === 'thanks') {
    Object.assign(s, filled, { step: 7, name: 'Lukas', phone: '+49 151 234 567', email: 'lukas@mail.de' });
  }

  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function num(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function fmtShort(iso) { return iso ? new Date(iso + 'T12:00:00').toLocaleDateString('uk-UA', { day: 'numeric', month: 'long' }) : '[дата]'; }
  function fmtDate(iso) { return iso ? new Date(iso + 'T12:00:00').toLocaleDateString('uk-UA', { weekday: 'long', day: 'numeric', month: 'long' }) : '[дата]'; }

  function calc() {
    var pkg = PKG.filter(function (p) { return p.id === s.pkg; })[0];
    var svcs = SVC.filter(function (x) { return s.svc[x.id]; });
    var isPkg = s.mode === 'pkg';
    var sum = isPkg ? (pkg ? pkg.price : 0) : svcs.reduce(function (a, x) { return a + x.price; }, 0);
    var days = isPkg ? (pkg ? pkg.d : 1) : Math.max(1, svcs.reduce(function (a, x) { return a + x.d; }, 0));
    var pick = s.date ? new Date(new Date(s.date + 'T12:00:00').getTime() + (days - 1) * 864e5).toISOString().slice(0, 10) : '';
    var chosen = isPkg ? (pkg ? 'пакет «' + pkg.name + '»' : '') : svcs.map(function (x) { return x.name.toLowerCase(); }).join(', ');
    var cls = (CLASSES.filter(function (c) { return c.id === s.cls; })[0] || {}).name || '';
    var to = Math.round(sum * 1.3 / 10) * 10;
    return {
      isPkg: isPkg, sum: sum, to: to, pick: pick,
      deadlineIssue: !!(s.deadline && pick && s.deadline < pick),
      summary: [cls, s.model, chosen, sum ? 'від ' + num(sum) + ' до ' + num(to) + ' €' : '', s.date ? 'привезти ' + fmtDate(s.date) : ''].filter(Boolean).join(' · ')
    };
  }

  function validate(step) {
    var e = {}, c = calc();
    if (step === 1) { if (!s.cls) e.cls = MSG.cls; if (!s.model.trim()) e.model = MSG.model; }
    if (step === 2 && !c.sum) e.pick = MSG.pick;
    if (step === 4 && !s.date) e.date = MSG.date;
    if (step === 6) {
      if (!s.name.trim()) e.name = MSG.name;
      if (!PHONE_RE.test(s.phone.trim())) e.phone = MSG.phone;
      if (!EMAIL_RE.test(s.email.trim())) e.email = MSG.email;
    }
    return e;
  }

  function err(k) { return s.err[k] ? '<p class="err" role="alert" id="err-' + k + '">⚠ ' + esc(s.err[k]) + '</p>' : ''; }
  function choice(attrs, selected, title, sub, extra) {
    return '<button type="button" class="choice" ' + attrs + ' aria-pressed="' + selected + '"><strong>' + (selected ? '● ' : '○ ') + esc(title) + '</strong>' + (sub ? '<span>' + esc(sub) + '</span>' : '') + (extra ? '<span class="muted" style="font-size: 14px">' + esc(extra) + '</span>' : '') + '</button>';
  }
  function input(id, key, label, type, ph, hint) {
    var bad = !!s.err[key];
    return '<div class="field"><label for="' + id + '">' + label + '</label><input id="' + id + '" data-k="' + key + '" type="' + (type || 'text') + '" value="' + esc(s[key]) + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + ' aria-invalid="' + bad + '"' + (bad ? ' aria-describedby="err-' + key + '"' : '') + '>' + (hint ? '<span class="muted" style="font-size: 14px">' + hint + '</span>' : '') + err(key) + '</div>';
  }

  function render() {
    var c = calc(), h = '';
    var stepNo = s.step === 6 ? 5 : Math.min(s.step, 4);
    if (s.step <= 6) {
      h += '<div style="display: flex; flex-direction: column; gap: 6px"><h2>Порахуйте ціну — і побачите свій день з Timestamp</h2><p class="muted">' + (s.step === 5 ? 'Розрахунок готовий' : 'Крок ' + stepNo + ' з 5') + '</p><div class="progress" aria-hidden="true"><div style="width: ' + (s.step === 5 ? 90 : stepNo * 20) + '%"></div></div></div>';
    }
    if (s.step === 1) {
      h += '<fieldset style="border: 0; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 12px"><legend style="font-size: 20px; font-weight: 700; padding: 0; margin-bottom: 12px">Яке у вас авто?</legend><div class="choices">';
      CLASSES.forEach(function (x) { h += choice('data-cls="' + x.id + '"', s.cls === x.id, x.name, '', x.ex); });
      h += '</div>' + err('cls') + input('calc-model', 'model', 'Марка і модель *', 'text', 'напр. Audi A6') + '</fieldset>';
    }
    if (s.step === 2) {
      h += '<fieldset style="border: 0; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 12px"><legend style="font-size: 20px; font-weight: 700; padding: 0; margin-bottom: 12px">Що зробити?</legend>';
      h += '<div class="tabs" role="tablist"><button type="button" role="tab" data-mode="pkg" aria-selected="' + c.isPkg + '">Пакет</button><button type="button" role="tab" data-mode="svc" aria-selected="' + !c.isPkg + '">Окремі послуги</button></div><div class="choices">';
      if (c.isPkg) PKG.forEach(function (p) { h += choice('data-pkg-pick="' + p.id + '"', s.pkg === p.id, p.name, 'від ' + num(p.price) + ' € (' + p.extra + ')', p.days); });
      else SVC.forEach(function (x) { h += choice('data-svc-pick="' + x.id + '"', !!s.svc[x.id], x.name, (x.id === 'glass' ? '' : 'від ') + num(x.price) + ' €', x.days); });
      h += '</div>' + err('pick') + '</fieldset>';
    }
    if (s.step === 3) {
      h += '<div style="display: flex; flex-direction: column; gap: 16px"><h3>Який зараз стан?</h3>';
      [['interior', 'Салон'], ['body', 'Кузов']].forEach(function (g) {
        h += '<fieldset style="border: 0; padding: 0; margin: 0"><legend style="font-weight: 600; padding: 0; margin-bottom: 8px">' + g[1] + '</legend><div class="choices">';
        LEVELS[g[0]].forEach(function (l) { h += choice('data-lvl="' + g[0] + ':' + l[0] + '"', s[g[0]] === l[0], l[1], '', l[2]); });
        h += '</div></fieldset>';
      });
      h += '<p class="muted">Не впевнені — оберіть «середній». Точно скажемо на огляді.</p>';
      if (s.body === 'high') h += '<p role="note" style="border: 1px dashed #8a8a8a; padding: 10px 12px">Такі подряпини полірування, ймовірно, не прибере. На огляді скажемо точно.</p>';
      h += '</div>';
    }
    if (s.step === 4) {
      h += '<div style="display: flex; flex-direction: column; gap: 10px"><h3>Коли привезете?</h3>' + input('calc-date', 'date', 'Дата *', 'date');
      h += '<div class="field"><label for="calc-time">Зручний час</label><select id="calc-time" data-k="time"><option value="зранку"' + (s.time === 'зранку' ? ' selected' : '') + '>Зранку</option><option value="вдень"' + (s.time === 'вдень' ? ' selected' : '') + '>Вдень</option></select></div>';
      h += input('calc-deadline', 'deadline', 'Авто має бути готове до… (необовʼязково)', 'date', '', 'Для лізингу чи продажу') + '</div>';
    }
    if (s.step === 5) {
      h += '<div style="display: flex; flex-direction: column; gap: 14px"><h3>Ваш розрахунок</h3><p class="price">Від ' + num(c.sum) + ' до ' + num(c.to) + ' €</p>';
      h += '<p>Привезти: <strong>' + esc(fmtDate(s.date) + ', ' + s.time) + '</strong> · Забрати: <strong>орієнтовно ' + esc(fmtDate(c.pick)) + '</strong></p>';
      h += '<div class="dayprev"><strong>Ваш день з Timestamp</strong><ol><li><strong>' + esc(fmtDate(s.date) + ', ' + s.time) + '</strong> — привозите ' + esc(s.model || 'авто') + ', огляд при вас: точна ціна й година.</li><li>Під час роботи — фото кожного етапу з часом у WhatsApp.</li><li>Знайдемо щось нове — напишемо і чекатимемо вашого «так».</li><li><strong>Орієнтовно ' + esc(fmtDate(c.pick)) + '</strong> — забираєте у названу годину.</li></ol></div>';
      h += '<p style="color: #444">Ціна з ПДВ. Залежить від розміру авто і стану лаку та салону. Точну ціну й годину скажемо на огляді — він входить у запис безкоштовно.</p><p style="color: #444">Запізнимося з нашої вини — −5 % за годину.</p>';
      if (c.deadlineIssue) h += '<div class="box" role="alert"><strong>До ' + esc(fmtShort(s.deadline)) + ' не встигнемо. Найближча дата готовності — ' + esc(fmtDate(c.pick)) + '. Підходить?</strong><button type="button" class="btn ghost self" data-act="accept">Так, підходить</button></div>';
      h += '<div style="display: flex; flex-wrap: wrap; gap: 10px"><button type="button" class="btn" data-act="book" style="min-height: 52px">Забронювати цю дату</button><button type="button" class="btn ghost" data-act="openSave" style="min-height: 52px">Надіслати розрахунок на email</button></div>';
      if (s.showSave) {
        h += '<div class="field"><label for="calc-save">Email</label><div style="display: flex; gap: 8px; flex-wrap: wrap"><input id="calc-save" data-k="saveEmail" type="email" value="' + esc(s.saveEmail) + '" placeholder="name@mail.de" style="flex: 1 1 200px"><button type="button" class="btn ghost" data-act="sendSave">Надіслати</button></div>' + err('save');
        if (s.saved) h += '<p role="status">Розрахунок надіслали на ' + esc(s.saveEmail) + '. Він збережений і тут — повернетеся, і все буде на місці.</p>';
        h += '</div>';
      }
      h += '</div>';
    }
    if (s.step === 6) {
      h += '<form novalidate style="display: flex; flex-direction: column; gap: 10px"><h3>Куди надсилати підтвердження і фото?</h3><p style="color: #444; font-size: 15px">' + esc(c.summary) + '</p>';
      h += input('calc-name', 'name', 'Імʼя *', 'text') + input('calc-phone', 'phone', 'Телефон *', 'tel', '+49 …', 'Фото етапів надішлемо у WhatsApp на цей номер') + input('calc-email', 'email', 'Email *', 'email', 'name@mail.de');
      h += '<div class="field"><label for="calc-comment">Коментар (необовʼязково)</label><textarea id="calc-comment" data-k="comment" rows="3" placeholder="напр. подряпина на лівому крилі">' + esc(s.comment) + '</textarea></div>';
      h += '<p class="muted" style="font-size: 14px">Надсилаючи заявку, ви погоджуєтеся з обробкою даних — <a href="/datenschutz.html">Datenschutz</a>.</p><button type="submit" class="btn self" style="min-height: 52px">Надіслати заявку й забронювати дату</button></form>';
    }
    if (s.step === 7) {
      h += '<div style="display: flex; flex-direction: column; gap: 16px"><h2>Заявку отримали. Ось що буде далі</h2><p style="color: #444">' + esc(c.summary) + '</p><ol class="timeline">';
      h += '<li><strong>[Коли]</strong> — підтвердимо дату і час у WhatsApp.</li><li><strong>За день до здачі</strong> — нагадаємо і надішлемо адресу.</li><li><strong>' + esc(fmtDate(s.date) + ', ' + s.time) + '</strong> — огляд при вас: точна ціна і година.</li><li style="padding-bottom: 0"><strong>Під час роботи</strong> — фото кожного етапу з часом.</li></ol>';
      h += '<div style="display: flex; flex-wrap: wrap; gap: 10px"><button type="button" class="btn" data-act="cal">Додати в календар</button><button type="button" class="btn ghost" data-act="change">Змінити дату</button></div>';
      if (s.calAdded) h += '<p role="status">Подію додано в календар (у прототипі — імітація).</p>';
      h += '</div>';
    }
    if (s.step <= 6) {
      h += '<div class="nav">' + (s.step > 1 ? '<button type="button" class="btn ghost" data-act="back">← Назад</button>' : '') + (s.step <= 4 ? '<button type="button" class="btn next" data-act="next">' + (s.step === 4 ? 'Показати ціну й час' : 'Далі') + '</button>' : '') + '</div>';
    }
    root.innerHTML = h;
  }

  function go(to) {
    var e = validate(s.step);
    if (Object.keys(e).length) { s.err = e; render(); var f = root.querySelector('[aria-invalid="true"], .err'); if (f && f.focus) f.focus(); return; }
    s.step = to; s.err = {}; render();
    root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  root.addEventListener('input', function (ev) { var k = ev.target.getAttribute('data-k'); if (k) s[k] = ev.target.value; });
  root.addEventListener('change', function (ev) { var k = ev.target.getAttribute('data-k'); if (k) { s[k] = ev.target.value; if (k === 'time') render(); } });
  root.addEventListener('submit', function (ev) { ev.preventDefault(); go(7); });
  root.addEventListener('click', function (ev) {
    var b = ev.target.closest('button');
    if (!b) return;
    var d = b.dataset;
    if (d.cls) { s.cls = d.cls; render(); }
    else if (d.mode) { s.mode = d.mode; render(); }
    else if (d.pkgPick) { s.pkg = d.pkgPick; render(); }
    else if (d.svcPick) { s.svc[d.svcPick] = !s.svc[d.svcPick]; render(); }
    else if (d.lvl) { var p = d.lvl.split(':'); s[p[0]] = p[1]; render(); }
    else if (d.act === 'next') go(s.step + 1);
    else if (d.act === 'back') { s.step -= 1; s.err = {}; render(); }
    else if (d.act === 'book') { s.step = 6; s.err = {}; render(); }
    else if (d.act === 'accept') { s.deadline = ''; render(); }
    else if (d.act === 'openSave') { s.showSave = true; render(); }
    else if (d.act === 'sendSave') { if (EMAIL_RE.test(s.saveEmail.trim())) { s.saved = true; s.err = {}; } else { s.saved = false; s.err = { save: MSG.email }; } render(); }
    else if (d.act === 'cal') { s.calAdded = true; render(); }
    else if (d.act === 'change') { s.step = 4; s.calAdded = false; render(); }
  });

  // Кнопки на картках послуг і пакетів відкривають калькулятор з уже обраним варіантом
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest('a[data-pkg], a[data-svc], a[data-deadline]');
    if (!a) return;
    if (a.dataset.pkg) { s.mode = 'pkg'; s.pkg = a.dataset.pkg; }
    if (a.dataset.svc) { s.mode = 'svc'; s.svc[a.dataset.svc] = true; }
    if (a.hasAttribute('data-deadline')) { s.mode = 'pkg'; s.pkg = 'lease'; }
    if (s.step > 1 && s.step < 7) s.step = 2;
    render();
  });

  var ba = document.querySelector('.ba');
  if (ba) ba.querySelector('input').addEventListener('input', function (ev) { ba.style.setProperty('--pos', ev.target.value + '%'); });

  render();
})();
