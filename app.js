(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('ch-theme'); } catch (e) {}
  var theme = saved || (window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  root.setAttribute('data-theme', theme);

  function paint() {
    var btn = document.getElementById('themeToggle');
    if (btn) {
      var t = root.getAttribute('data-theme');
      btn.textContent = t === 'dark' ? '☀' : '☾';
      btn.setAttribute('aria-label', 'Switch to ' + (t === 'dark' ? 'light' : 'dark') + ' theme');
    }
  }
  document.addEventListener('DOMContentLoaded', function () {
    paint();
    var btn = document.getElementById('themeToggle');
    if (btn) btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('ch-theme', next); } catch (e) {}
      paint();
    });

    document.querySelectorAll('[data-tabs]').forEach(function (group) {
      var buttons = group.querySelectorAll('[role="tab"]');
      buttons.forEach(function (b) {
        b.addEventListener('click', function () {
          buttons.forEach(function (x) {
            var on = x === b;
            x.setAttribute('aria-selected', on);
            document.getElementById(x.dataset.panel).hidden = !on;
          });
        });
      });
    });
    document.querySelectorAll('[data-open-tab]').forEach(function (a) {
      a.addEventListener('click', function () {
        var t = document.querySelector('[data-panel="' + a.dataset.openTab + '"]');
        if (t) t.click();
      });
    });

    document.querySelectorAll('form[data-demo]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var note = f.querySelector('.form-note');
        var pw = f.querySelector('input[name="password"]');
        if (f.dataset.demo === 'signup' && pw && pw.value.length < 8) {
          note.className = 'form-note err'; note.textContent = 'Password must be at least 8 characters.'; return;
        }
        note.className = 'form-note ok';
        note.textContent = f.dataset.msg || 'Done.';
        if (f.dataset.demo !== 'login') f.reset();
      });
    });
  });
})();
