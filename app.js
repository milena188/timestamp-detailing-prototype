(function () {
  'use strict';

  var CLASSES = [
    { id: 'compact', name: 'Компакт', ex: 'напр. Audi A3, BMW 1', k: 1, why: 'базова ціна' },
    { id: 'sedan', name: 'Седан або універсал', ex: 'напр. Audi A6, BMW 5', k: 1.1, why: '+10 % до базової: більша площа лаку і салону' },
    { id: 'suv', name: 'SUV', ex: 'напр. Audi Q7, BMW X5', k: 1.25, why: '+25 % до базової: найбільша площа і більше деталей кузова' },
    { id: 'coupe', name: 'Купе або спорткар', ex: 'напр. Porsche 911', k: 1.2, why: '+20 % до базової: складні форми, гострі кромки, повітрозабірники' }
  ];
  var CARS = {
    'Audi': { compact: ['A1', 'A3'], sedan: ['A4', 'A5', 'A6', 'A6 e-tron', 'A7', 'A8', 'e-tron GT'], suv: ['Q2', 'Q3', 'Q4 e-tron', 'Q5', 'Q6 e-tron', 'Q7', 'Q8'], coupe: ['A5 Coupé', 'TT', 'R8'] },
    'BMW': { compact: ['1er', '2er Gran Coupé', 'i3'], sedan: ['3er', '5er', '7er', 'i4', 'i5', 'i7'], suv: ['X1', 'X2', 'X3', 'X5', 'X6', 'X7', 'iX', 'iX3'], coupe: ['2er Coupé', '4er Coupé', '8er', 'M2', 'M4', 'Z4'] },
    'Mercedes-Benz': { compact: ['A-Klasse', 'B-Klasse', 'CLA'], sedan: ['C-Klasse', 'E-Klasse', 'S-Klasse', 'EQE', 'EQS'], suv: ['GLA', 'GLB', 'GLC', 'GLE', 'GLS', 'G-Klasse', 'EQE SUV', 'EQS SUV'], coupe: ['CLE Coupé', 'AMG GT', 'SL'] },
    'Porsche': { sedan: ['Panamera', 'Taycan'], suv: ['Macan', 'Cayenne'], coupe: ['911', '718 Cayman', '718 Boxster'] },
    'Volkswagen': { compact: ['Polo', 'Golf', 'ID.3'], sedan: ['Passat', 'Arteon', 'ID.7'], suv: ['T-Roc', 'Tiguan', 'Touareg', 'ID.4'] },
    'Tesla': { sedan: ['Model 3', 'Model S'], suv: ['Model Y', 'Model X'] },
    'Volvo': { compact: ['EX30'], sedan: ['S60', 'S90', 'V60', 'V90'], suv: ['XC40', 'XC60', 'XC90', 'EX90'] },
    'Land Rover': { suv: ['Range Rover', 'Range Rover Sport', 'Range Rover Velar', 'Range Rover Evoque', 'Defender', 'Discovery'] },
    'Lexus': { sedan: ['ES', 'IS', 'LS'], suv: ['LBX', 'UX', 'NX', 'RX', 'RZ'], coupe: ['RC', 'LC'] },
    'Škoda': { compact: ['Fabia', 'Scala', 'Octavia'], sedan: ['Superb'], suv: ['Kamiq', 'Karoq', 'Kodiaq', 'Enyaq', 'Elroq'] },
    'Toyota': { compact: ['Yaris', 'Corolla'], sedan: ['Camry'], suv: ['Yaris Cross', 'C-HR', 'RAV4', 'bZ4X', 'Land Cruiser'], coupe: ['GR86', 'GR Supra'] },
    'Mini': { compact: ['Cooper', 'Clubman'], suv: ['Countryman'] }
  };
  var OTHER = '__other';
  var makesFor = function (cls) { return Object.keys(CARS).filter(function (m) { return CARS[m][cls]; }).sort(function (a, b) { return a.localeCompare(b, 'de'); }); };
  var modelsFor = function (cls, make) { return (CARS[make] && CARS[make][cls]) || []; };
  var PKG = [
    { id: 'restore', name: 'Відновити вживане авто', price: 1070, days: '2–3 дні', d: 3, sep: 1187 },
    { id: 'lease', name: 'Здати лізинг або продати', price: 460, days: '≈ 1 день', d: 1, sep: 508 },
    { id: 'protect', name: 'Захистити нове авто', price: 1970, days: '≈ 3 дні', d: 3, sep: 2188 }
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
    make: 'Оберіть марку — або «Немає в списку».',
    model: 'Оберіть модель — або «Немає в списку».',
    modelText: 'Напишіть марку і модель, напр. Jaguar F-Pace.',
    pick: 'Оберіть пакет або хоча б одну послугу.',
    date: 'Оберіть дату, коли привезете авто.',
    time: 'Оберіть годину, о котрій привезете авто.',
    name: 'Напишіть, як до вас звертатися.',
    phone: 'Перевірте номер: потрібен код країни, напр. +49 …',
    email: 'Схоже, в адресі помилка. Приклад: name@mail.de'
  };
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var PHONE_RE = /^\+\d[\d\s]{6,}$/;

  var root = document.getElementById('calc-root');
  var inDays = function (n) { var d = new Date(Date.now() + n * 864e5); if (d.getDay() === 0) d = new Date(d.getTime() + 864e5); return d.toISOString().slice(0, 10); };
  var isSunday = function (iso) { return new Date(iso + 'T12:00:00').getDay() === 0; };
  var s = { step: 1, cls: '', make: '', modelPick: '', model: '', mode: 'pkg', pkg: '', svc: {}, interior: 'mid', body: 'mid', date: '', time: '', deadline: '', name: '', phone: '', email: '', comment: '', loaner: false, err: {}, showSave: false, saveEmail: '', saved: false, calAdded: false };

  var state = new URLSearchParams(location.search).get('state');
  var filled = { cls: 'sedan', make: 'Audi', modelPick: 'A6', mode: 'pkg', pkg: 'restore', date: inDays(3), time: '09:00' };
  if (state === 'error') {
    Object.assign(s, filled, { step: 6, phone: '0151 234', email: 'name@mail', err: { name: MSG.name, phone: MSG.phone, email: MSG.email } });
  } else if (state === 'thanks') {
    Object.assign(s, filled, { step: 7, name: 'Lukas', phone: '+49 151 234 567', email: 'lukas@mail.de' });
  }

  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function num(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function fmtShort(iso) { return iso ? new Date(iso + 'T12:00:00').toLocaleDateString('uk-UA', { day: 'numeric', month: 'long' }) : '[дата]'; }
  function fmtDate(iso) { return iso ? new Date(iso + 'T12:00:00').toLocaleDateString('uk-UA', { weekday: 'long', day: 'numeric', month: 'long' }) : '[дата]'; }

  function clsInfo() { return CLASSES.filter(function (c) { return c.id === s.cls; })[0] || { k: 1, name: '', why: '' }; }
  function P(n) { var k = clsInfo().k; return k === 1 ? n : Math.round(n * k / 10) * 10; }
  var TIMES = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
  function when() { return fmtDate(s.date) + (s.time ? ', о ' + s.time : ''); }

  function calc() {
    var pkg = PKG.filter(function (p) { return p.id === s.pkg; })[0];
    var svcs = SVC.filter(function (x) { return s.svc[x.id]; });
    var isPkg = s.mode === 'pkg';
    var sum = isPkg ? (pkg ? P(pkg.price) : 0) : svcs.reduce(function (a, x) { return a + P(x.price); }, 0);
    var days = isPkg ? (pkg ? pkg.d : 1) : Math.max(1, svcs.reduce(function (a, x) { return a + x.d; }, 0));
    // студія 09:00–19:00: робота «в межах дня» (≈6 год) встигає, якщо привезли до 13:00; на 1+ день — якщо до 10:00
    var short = !isPkg && svcs.length && svcs.every(function (x) { return x.d === 0; });
    var late = s.time && parseInt(s.time, 10) > (short ? 13 : 10) ? 1 : 0;
    var pick = s.date ? new Date(new Date(s.date + 'T12:00:00').getTime() + (days - 1 + late) * 864e5).toISOString().slice(0, 10) : '';
    if (pick && isSunday(pick)) pick = new Date(new Date(pick + 'T12:00:00').getTime() + 864e5).toISOString().slice(0, 10); // неділя — вихідний
    var chosen = isPkg ? (pkg ? 'пакет «' + pkg.name + '»' : '') : svcs.map(function (x) { return x.name.toLowerCase(); }).join(', ');
    var cls = (CLASSES.filter(function (c) { return c.id === s.cls; })[0] || {}).name || '';
    var to = Math.round(sum * 1.3 / 10) * 10;
    return {
      isPkg: isPkg, sum: sum, to: to, pick: pick,
      deadlineIssue: !!(s.deadline && pick && s.deadline < pick),
      summary: [cls, carName(), chosen, sum ? 'від ' + num(sum) + ' до ' + num(to) + ' €' : '', s.date ? 'привезти ' + when() : '', s.loaner ? 'підмінне авто' : ''].filter(Boolean).join(' · ')
    };
  }

  function validate(step) {
    var e = {}, c = calc();
    if (step === 1) {
      if (!s.cls) e.cls = MSG.cls;
      else if (!s.make) e.make = MSG.make;
      else if (s.make === OTHER) { if (!s.model.trim()) e.model = MSG.modelText; }
      else if (!s.modelPick) e.model = MSG.model;
      else if (s.modelPick === OTHER && !s.model.trim()) e.model = 'Напишіть модель — як у документах на авто.';
    }
    if (step === 2 && !c.sum) e.pick = MSG.pick;
    if (step === 4) { if (!s.date) e.date = MSG.date; else if (isSunday(s.date)) e.date = 'У неділю студія зачинена. Оберіть день з понеділка по суботу.'; if (!s.time) e.time = MSG.time; }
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

  function carName() {
    if (!s.make) return '';
    if (s.make === OTHER) return s.model.trim();
    if (s.modelPick === OTHER) return (s.make + ' ' + s.model.trim()).trim();
    return s.modelPick ? s.make + ' ' + s.modelPick : s.make;
  }
  function select(id, key, label, list, ph, otherLabel) {
    var bad = !!s.err[key === 'make' ? 'make' : 'model'];
    var ek = key === 'make' ? 'make' : 'model';
    var h = '<div class="field"><label for="' + id + '">' + label + '</label><select id="' + id + '" data-k="' + key + '" aria-invalid="' + bad + '"' + (bad ? ' aria-describedby="err-' + ek + '"' : '') + '><option value=""' + (s[key] ? '' : ' selected') + ' disabled>' + ph + '</option>';
    list.forEach(function (v) { h += '<option' + (s[key] === v ? ' selected' : '') + '>' + esc(v) + '</option>'; });
    h += '<option value="' + OTHER + '"' + (s[key] === OTHER ? ' selected' : '') + '>' + otherLabel + '</option></select>' + (key === 'make' ? err('make') : '') + '</div>';
    return h;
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
      h += '</div>' + err('cls');
      if (s.cls) {
        h += '<div class="car-pick">' + select('calc-make', 'make', 'Марка *', makesFor(s.cls), 'Оберіть марку', 'Іншої марки немає в списку');
        if (s.make && s.make !== OTHER) h += select('calc-modelpick', 'modelPick', 'Модель *', modelsFor(s.cls, s.make), 'Оберіть модель', 'Моєї моделі немає в списку');
        h += '</div>';
        if (s.make === OTHER) h += input('calc-model', 'model', 'Марка і модель *', 'text', 'напр. Jaguar F-Pace');
        else if (s.modelPick === OTHER) h += input('calc-model', 'model', 'Модель *', 'text', 'як у документах на авто');
        else if (s.make && s.modelPick === '') h += err('model');
      }
      h += '</fieldset>';
    }
    if (s.step === 2) {
      h += '<fieldset style="border: 0; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 12px"><legend style="font-size: 20px; font-weight: 700; padding: 0; margin-bottom: 12px">Що зробити?</legend>';
      h += '<p class="cls-note">Ціни для класу «' + esc(clsInfo().name) + '»: ' + esc(clsInfo().why) + '.</p>';
      h += '<div class="tabs" role="tablist"><button type="button" role="tab" data-mode="pkg" aria-selected="' + c.isPkg + '">Пакет</button><button type="button" role="tab" data-mode="svc" aria-selected="' + !c.isPkg + '">Окремі послуги</button></div><div class="choices">';
      if (c.isPkg) PKG.forEach(function (p) { h += choice('data-pkg-pick="' + p.id + '"', s.pkg === p.id, p.name, 'від ' + num(P(p.price)) + ' € (окремо — ' + num(P(p.sep)) + ' €)', p.days); });
      else SVC.forEach(function (x) { h += choice('data-svc-pick="' + x.id + '"', !!s.svc[x.id], x.name, (x.id === 'glass' ? '' : 'від ') + num(P(x.price)) + ' €', x.days); });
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
      var tb = !!s.err.time;
      h += '<div class="field"><label for="calc-time">Година, коли привезете *</label><select id="calc-time" data-k="time" aria-invalid="' + tb + '"' + (tb ? ' aria-describedby="err-time"' : '') + '><option value="" disabled' + (s.time ? '' : ' selected') + '>Оберіть годину</option>' + TIMES.map(function (t) { return '<option' + (s.time === t ? ' selected' : '') + '>' + t + '</option>'; }).join('') + '</select>' + err('time') + '</div>';
      h += input('calc-deadline', 'deadline', 'Авто має бути готове до… (необовʼязково)', 'date', '', 'Для лізингу чи продажу') + '</div>';
    }
    if (s.step === 5) {
      h += '<div style="display: flex; flex-direction: column; gap: 14px"><h3>Ваш розрахунок</h3><p class="price">Від ' + num(c.sum) + ' до ' + num(c.to) + ' €</p><p class="muted">Клас «' + esc(clsInfo().name) + '»: ' + esc(clsInfo().why) + '.</p>';
      h += '<p>Привезти: <strong>' + esc(when()) + '</strong> · Забрати: <strong>орієнтовно ' + esc(fmtDate(c.pick)) + '</strong></p>';
      h += '<div class="dayprev"><strong>Ваш день з Timestamp</strong><ol><li><strong>' + esc(when()) + '</strong> — привозите ' + esc(carName() || 'авто') + ', огляд при вас: точна ціна й година.</li><li>Під час роботи — фото кожного етапу з часом у WhatsApp.</li><li>Знайдемо щось нове — напишемо і чекатимемо вашого «так».</li><li><strong>Орієнтовно ' + esc(fmtDate(c.pick)) + '</strong> — забираєте у названу годину.</li></ol></div>';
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
      h += '<label class="check"><input type="checkbox" data-k="loaner"' + (s.loaner ? ' checked' : '') + '> Потрібне підмінне авто на час роботи</label>';
      h += '<div class="field"><label for="calc-comment">Коментар (необовʼязково)</label><textarea id="calc-comment" data-k="comment" rows="3" placeholder="напр. подряпина на лівому крилі">' + esc(s.comment) + '</textarea></div>';
      h += '<p class="muted" style="font-size: 14px">Надсилаючи заявку, ви погоджуєтеся з обробкою даних — <a href="/datenschutz.html">Datenschutz</a>.</p><button type="submit" class="btn self" style="min-height: 52px">Надіслати заявку й забронювати дату</button></form>';
    }
    if (s.step === 7) {
      h += '<div class="sent"><p><strong>Заявку надіслано.</strong> ' + esc(c.summary) + '</p><button type="button" class="btn ghost" data-act="openModal">Що буде далі</button></div>';
      if (!s.modalClosed) {
        h += '<div class="modal-backdrop" data-act="closeModal"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="thx-title">';
        h += '<button type="button" class="modal-x" data-act="closeModal" aria-label="Закрити">×</button>';
        h += '<h2 id="thx-title">Дякуємо' + (s.name ? ', ' + esc(s.name) : '') + '! Заявку отримали</h2><p style="color: #444">' + esc(c.summary) + '</p><ol class="timeline">';
        h += '<li><strong>Одразу</strong> — лист з розрахунком і датою на ' + esc(s.email || 'ваш email') + '.</li>';
        h += '<li><strong>[Коли]</strong> — підтвердимо дату й годину у WhatsApp' + (s.loaner ? ' і підмінне авто' : '') + '.</li>';
        h += '<li><strong>За день до здачі</strong> — нагадування на email і у WhatsApp з адресою.</li>';
        h += '<li><strong>' + esc(when()) + '</strong> — огляд при вас: точна ціна й година.</li>';
        h += '<li style="padding-bottom: 0"><strong>Під час роботи</strong> — фото кожного етапу з часом.</li></ol>';
        h += '<div style="display: flex; flex-wrap: wrap; gap: 10px"><button type="button" class="btn" data-act="cal">Додати в календар</button><button type="button" class="btn ghost" data-act="change">Змінити дату</button></div>';
        if (s.calAdded) h += '<p role="status">Подію додано в календар (у прототипі — імітація).</p>';
        h += '</div></div>';
      }
    }
    if (s.step <= 6) {
      h += '<div class="nav">' + (s.step > 1 ? '<button type="button" class="btn ghost" data-act="back">← Назад</button>' : '') + (s.step <= 4 ? '<button type="button" class="btn next" data-act="next">' + (s.step === 4 ? 'Показати ціну й годину' : 'Далі') + '</button>' : '') + '</div>';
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
  root.addEventListener('change', function (ev) { var k = ev.target.getAttribute('data-k'); if (k) { s[k] = ev.target.type === 'checkbox' ? ev.target.checked : ev.target.value; if (k === 'make') { s.modelPick = ''; s.model = ''; s.err = {}; render(); } else if (k === 'modelPick') { s.model = ''; s.err = {}; render(); } else if (k === 'time') render(); } });
  root.addEventListener('submit', function (ev) { ev.preventDefault(); go(7); });
  root.addEventListener('click', function (ev) {
    var b = ev.target.closest('button');
    if (!b) return;
    var d = b.dataset;
    if (d.cls) { s.cls = d.cls; if (s.make && s.make !== OTHER && !CARS[s.make][s.cls]) { s.make = ''; s.modelPick = ''; } else if (s.modelPick && s.modelPick !== OTHER && modelsFor(s.cls, s.make).indexOf(s.modelPick) < 0) s.modelPick = ''; s.err = {}; render(); }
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
    else if (d.act === 'closeModal') { if (ev.target.closest('.modal') && !ev.target.closest('.modal-x')) return; s.modalClosed = true; render(); }
    else if (d.act === 'openModal') { s.modalClosed = false; render(); }
    else if (d.act === 'change') { s.step = 4; s.calAdded = false; s.modalClosed = false; render(); }
  });

  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && s.step === 7 && !s.modalClosed) { s.modalClosed = true; render(); } });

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
