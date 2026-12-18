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

document.addEventListener('DOMContentLoaded', function () {
  if (!document.getElementById('eventList')) return;
  (function () {
   var EVENTS = [
      { id: 'git-101', type: 'Workshop', format: 'Online', date: '2027-01-09', time: '18:00 GMT', title: 'Git & GitHub Workflow', desc: 'Branching, pull requests and code review.' },
      { id: 'algo-night', type: 'Study group', format: 'Online', date: '2027-01-12', time: '19:00 GMT', title: 'Algorithms Night', desc: 'Weekly problem solving with peers.' },
      { id: 'web-basics', type: 'Workshop', format: 'In person', date: '2027-01-16', time: '10:00 GMT', title: 'Build Your First Website', desc: 'HTML, CSS and JavaScript, hands-on.' },
      { id: 'build-weekend', type: 'Hackathon', format: 'In person', date: '2027-01-30', time: '09:00 GMT', title: '48-Hour Build Weekend', desc: 'Form a team, pick a challenge, ship a demo.' },
      { id: 'oss-sprint', type: 'Study group', format: 'Online', date: '2027-02-04', time: '18:30 GMT', title: 'Open-Source Sprint', desc: 'Find an issue and make your first contribution.' },
      { id: 'api-design', type: 'Workshop', format: 'Online', date: '2027-02-13', time: '17:00 GMT', title: 'Designing REST APIs', desc: 'Resources, auth and error handling.' }
    ];
    var MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    var list = document.getElementById('eventList');
    var rsvps = {};
    try { rsvps = JSON.parse(localStorage.getItem('ch-rsvps') || '{}'); } catch (e) {}
    var state = { type: 'all', format: 'all' };

    function save() { try { localStorage.setItem('ch-rsvps', JSON.stringify(rsvps)); } catch (e) {} }

    function render() {
      list.innerHTML = '';
      var shown = 0;
      EVENTS.forEach(function (ev) {
        if (state.type !== 'all' && ev.type !== state.type) return;
        if (state.format !== 'all' && ev.format !== state.format) return;
        shown++;
        var d = new Date(ev.date + 'T00:00:00');
        var going = !!rsvps[ev.id];
        var el = document.createElement('article');
        el.className = 'glass event';
        el.innerHTML =
          '<div class="date"><b>' + d.getDate() + '</b><span>' + MONTHS[d.getMonth()] + ' ' + d.getFullYear() + '</span></div>' +
          '<div><div class="meta"><span class="tag">' + ev.type + '</span><span class="tag">' + ev.format + '</span></div>' +
          '<h3>' + ev.title + '</h3><p>' + ev.desc + '</p><small>' + ev.time + '</small></div>' +
          '<button class="btn ' + (going ? 'going' : 'btn-primary') + '" data-id="' + ev.id + '" aria-pressed="' + going + '">' + (going ? '✓ Going (cancel)' : 'RSVP') + '</button>';
        list.appendChild(el);
      });
      document.getElementById('empty').hidden = shown !== 0;
    }

    list.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-id]');
      if (!b) return;
      var id = b.dataset.id;
      if (rsvps[id]) delete rsvps[id]; else rsvps[id] = true;
      save(); render();
    });

    function bind(groupId, key, attr) {
      document.getElementById(groupId).addEventListener('click', function (e) {
        var c = e.target.closest('.chip');
        if (!c) return;
        state[key] = c.dataset[attr];
        this.querySelectorAll('.chip').forEach(function (x) { x.setAttribute('aria-pressed', x === c); });
        render();
      });
    }
    bind('typeFilters', 'type', 'type');
    bind('formatFilters', 'format', 'format');
    render();
  })();
});

document.addEventListener('DOMContentLoaded', function () {
  var t = document.getElementById('tab-login');
  if (t && location.hash === '#login') t.click();
});
