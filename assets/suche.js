(function () {
  var box = document.getElementById('suche');
  if (!box) return;
  var liste = document.getElementById('liste');
  var treffer = document.getElementById('treffer');
  var hinweis = document.getElementById('hinweis');
  var index = null;
  var laedt = false;

  function norm(s) { return s.toLowerCase(); }
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  function laden(fertig) {
    if (index) { fertig(); return; }
    if (laedt) return;
    laedt = true;
    fetch(box.getAttribute('data-index'))
      .then(function (r) { return r.json(); })
      .then(function (daten) {
        index = daten.map(function (p) {
          p.t = norm(p.title);
          p.x = norm(p.title + ' ' + p.text);
          return p;
        });
        fertig();
      })
      .catch(function () {
        laedt = false;
        hinweis.textContent = 'Die Suche konnte nicht geladen werden.';
      });
  }

  function snippet(p, muster) {
    var m = muster[0].exec(p.text.toLowerCase());
    if (!m) return '';
    var start = m.index + m[1].length;
    var von = Math.max(0, start - 50);
    var bis = Math.min(p.text.length, start + 110);
    if (von > 0) {
      var l = p.text.indexOf(' ', von);
      von = (l !== -1 && l < start) ? l + 1 : von;
    }
    if (bis < p.text.length) {
      var r = p.text.lastIndexOf(' ', bis);
      bis = r > start ? r : bis;
    }
    return (von > 0 ? '… ' : '') + p.text.slice(von, bis).trim() + (bis < p.text.length ? ' …' : '');
  }

  function markiert(el, text, woerter) {
    var re = new RegExp('(^|[^A-Za-zÄÖÜäöüß0-9])(' + woerter.map(esc).join('|') + ')', 'gi');
    var pos = 0, m;
    while ((m = re.exec(text)) !== null) {
      var a = m.index + m[1].length;
      var b = a + m[2].length;
      if (a > pos) el.appendChild(document.createTextNode(text.slice(pos, a)));
      var mk = document.createElement('mark');
      mk.textContent = text.slice(a, b);
      el.appendChild(mk);
      pos = b;
      re.lastIndex = b;
    }
    if (pos < text.length) el.appendChild(document.createTextNode(text.slice(pos)));
  }

  function zeile(p, muster, woerter) {
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.href = p.url;
    var t = document.createElement('time');
    t.textContent = p.date;
    var s = document.createElement('span');
    s.textContent = p.title;
    a.appendChild(t);
    a.appendChild(s);
    var auszug = snippet(p, muster);
    if (auszug) {
      var q = document.createElement('p');
      q.className = 'snippet';
      markiert(q, auszug, woerter);
      a.appendChild(q);
    }
    li.appendChild(a);
    return li;
  }

  function suchen() {
    var frage = box.value.trim();
    if (!frage) {
      treffer.hidden = true;
      treffer.textContent = '';
      liste.hidden = false;
      hinweis.textContent = '';
      return;
    }
    laden(function () {
      var woerter = norm(frage).split(/\s+/).filter(Boolean);
      var muster = woerter.map(function (w) {
        return new RegExp('(^|[^a-z0-9äöüß])' + esc(w));
      });
      var gefunden = index.filter(function (p) {
        return muster.every(function (m) { return m.test(p.x); });
      });
      gefunden.sort(function (a, b) {
        var ta = muster.every(function (m) { return m.test(a.t); }) ? 0 : 1;
        var tb = muster.every(function (m) { return m.test(b.t); }) ? 0 : 1;
        return ta - tb;
      });
      treffer.textContent = '';
      gefunden.forEach(function (p) { treffer.appendChild(zeile(p, muster, woerter)); });
      liste.hidden = true;
      treffer.hidden = false;
      hinweis.textContent = gefunden.length === 0
        ? 'Keine Treffer.'
        : gefunden.length === 1 ? '1 Treffer' : gefunden.length + ' Treffer';
    });
  }

  box.addEventListener('input', suchen);
  box.addEventListener('focus', function () { laden(function () {}); });
})();
