(function () {
  'use strict';
  var KEY = 'ts-ux';
  var btn = document.querySelector('.pb-toggle');
  function apply(on) {
    document.body.classList.toggle('ux-off', !on);
    if (btn) { btn.setAttribute('aria-pressed', String(on)); btn.textContent = on ? 'UX-мета: показано' : 'UX-мета: сховано'; }
  }
  // ?test — чистий вигляд для тесту на людях: без панелі куратора і без UX-міток
  if (/[?&]test\b/.test(location.search)) {
    document.body.classList.add('ux-off', 'test-mode');
    var bar = document.querySelector('.proto-bar'); if (bar) bar.remove();
    document.documentElement.style.setProperty('--bar', '0px');
    return;
  }
  var on = true;
  try { on = localStorage.getItem(KEY) !== 'off'; } catch (e) {}
  apply(on);
  if (btn) btn.addEventListener('click', function () {
    on = !on; apply(on);
    try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) {}
  });
})();
