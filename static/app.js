(function () {
  var themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme') || 'dark';
      var next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('ats_theme', next); } catch (e) {}
    });
  }

  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-copy-target');
      var el = id ? document.getElementById(id) : null;
      if (!el || !navigator.clipboard) return;
      navigator.clipboard.writeText(el.textContent || '').then(function () {
        var orig = btn.textContent;
        btn.textContent = '✓';
        setTimeout(function () { btn.textContent = orig; }, 1400);
      });
    });
  });

  var grid = document.getElementById('toolsGrid');
  var searchInput = document.getElementById('searchInput');
  var sortSelect = document.getElementById('sortSelect');
  var emptyState = document.getElementById('emptyState');
  var chips = document.querySelectorAll('.chip-row .chip[data-cat]');
  if (!grid) return;

  var activeCat = 'all';

  function applyFilters() {
    var q = (searchInput ? searchInput.value : '').trim().toLowerCase();
    var mode = sortSelect ? sortSelect.value : 'velocity';
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.tool-card'));

    cards.sort(function (a, b) {
      if (mode === 'stars') {
        return (Number(b.dataset.stars) || 0) - (Number(a.dataset.stars) || 0);
      }
      if (mode === 'newest') {
        return String(b.dataset.date || '').localeCompare(String(a.dataset.date || '')) ||
          ((Number(b.dataset.velocity) || 0) - (Number(a.dataset.velocity) || 0));
      }
      return (Number(b.dataset.velocity) || 0) - (Number(a.dataset.velocity) || 0);
    });

    var visible = 0;
    cards.forEach(function (card) {
      var matchCat = activeCat === 'all' || card.dataset.cat === activeCat;
      var matchQ = !q || String(card.dataset.search || '').indexOf(q) !== -1;
      var show = matchCat && matchQ;
      card.hidden = !show;
      if (show) visible += 1;
      grid.appendChild(card);
    });

    if (emptyState) emptyState.hidden = visible !== 0;
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      activeCat = chip.dataset.cat || 'all';
      chips.forEach(function (c) { c.classList.toggle('active', c === chip); });
      applyFilters();
    });
  });

  if (searchInput) searchInput.addEventListener('input', applyFilters);
  if (sortSelect) sortSelect.addEventListener('change', applyFilters);
  applyFilters();
})();
