(function () {
  'use strict';
  var KEY = 'ts-ux';
  var btn = document.querySelector('.pb-toggle');
  function apply(on) {
    document.body.classList.toggle('ux-off', !on);
    if (btn) { btn.setAttribute('aria-pressed', String(on)); btn.textContent = on ? 'UX-мета: показано' : 'UX-мета: сховано'; }
  }
  var on = true;
  try { on = localStorage.getItem(KEY) !== 'off'; } catch (e) {}
  apply(on);
  if (btn) btn.addEventListener('click', function () {
    on = !on; apply(on);
    try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) {}
  });
})();
