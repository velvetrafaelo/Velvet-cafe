/* Velvet Cafe • Rafaello — admin: moderate guest reviews (approve / hide / delete).
   Loaded from admin.html. Adds a "⭐ Reviews" tab next to Reservations and Tables. */
(function(){
  var $ = function(id){ return document.getElementById(id); };
  var el = function(tag, cls, txt){ var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  var filter = 'pending', all = [], unsub = null, db, tab, view, listEl, badge, errEl;

  var css = document.createElement('style');
  css.textContent =
    '.rvg{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px;margin-top:14px}' +
    '.rvc{background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden;display:flex;flex-direction:column}' +
    '.rvc img{width:100%;max-height:200px;object-fit:cover;cursor:zoom-in;display:block}' +
    '.rvc img.big{max-height:none;cursor:zoom-out}' +
    '.rvb{padding:14px;display:flex;flex-direction:column;gap:8px}' +
    '.rvs{color:var(--gold);letter-spacing:3px}' +
    '.rvt{white-space:pre-line;overflow-wrap:anywhere;line-height:1.5}' +
    '#rvBadge{background:var(--crimson-b);color:#fff;border-radius:50px;padding:1px 8px;font-size:.78rem;margin-left:6px}';
  document.head.appendChild(css);

  function waitReady(cb){
    var t = setInterval(function(){
      if (window.firebase && firebase.apps && firebase.apps.length && document.querySelector('.vtabs') && $('resView')) { clearInterval(t); cb(); }
    }, 200);
  }

  function build(){
    var tabs = document.querySelector('.vtabs');
    tab = el('button', 'vt', '⭐ Reviews'); tab.type = 'button'; badge = el('span'); badge.id = 'rvBadge'; badge.hidden = true; tab.appendChild(badge);
    tabs.appendChild(tab);
    view = el('div'); view.id = 'rvView'; view.hidden = true;
    var tools = el('div', 'tools');
    [['pending','Waiting'],['approved','Published'],['all','All']].forEach(function(f){
      var b = el('button', 'chip' + (f[0] === filter ? ' on' : ''), f[1]); b.type = 'button'; b.dataset.rf = f[0];
      b.onclick = function(){ filter = f[0]; [].forEach.call(tools.children, function(x){ x.classList.toggle('on', x === b); }); render(); };
      tools.appendChild(b);
    });
    view.appendChild(tools);
    listEl = el('div', 'rvg'); view.appendChild(listEl);
    errEl = el('p', 'err'); view.appendChild(errEl);
    $('resView').parentNode.insertBefore(view, $('resView').nextSibling);

    tab.onclick = function(){
      [].forEach.call(document.querySelectorAll('.vt'), function(x){ x.classList.toggle('on', x === tab); });
      $('resView').hidden = true; if ($('tblView')) $('tblView').hidden = true; view.hidden = false;
    };
    [].forEach.call(document.querySelectorAll('.vt'), function(b){ if (b !== tab) b.addEventListener('click', function(){ view.hidden = true; }); });
  }

  function start(){
    if (unsub) return;
    unsub = db.collection('reviews').onSnapshot(function(snap){
      errEl.textContent = '';
      all = snap.docs.map(function(d){ return { id: d.id, ref: d.ref, d: d.data() }; });
      var n = all.filter(function(r){ return r.d.status !== 'approved'; }).length;
      badge.textContent = n; badge.hidden = n === 0;
      render();
    }, function(err){ errEl.textContent = 'Could not load reviews (did you publish the new rules?): ' + err.message; });
  }
  function stop(){ if (unsub) { unsub(); unsub = null; } all = []; if (badge) badge.hidden = true; }

  function fmt(ts){ return ts && ts.toDate ? ts.toDate().toLocaleString('en-GB', {day:'2-digit', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit'}) : ''; }

  function render(){
    if (!listEl) return;
    listEl.innerHTML = '';
    var list = all.filter(function(r){ return filter === 'all' || (filter === 'approved' ? r.d.status === 'approved' : r.d.status !== 'approved'); });
    if (!list.length) { listEl.appendChild(el('p', '', filter === 'pending' ? 'No reviews waiting for approval.' : 'Nothing here yet.')).style.color = 'var(--dim)'; return; }
    list.forEach(function(r){
      var card = el('div', 'rvc');
      if (typeof r.d.photo === 'string' && r.d.photo.indexOf('data:image/jpeg;base64,') === 0) {
        var im = el('img'); im.src = r.d.photo; im.alt = ''; im.onclick = function(){ im.classList.toggle('big'); }; card.appendChild(im);
      }
      var b = el('div', 'rvb'), n = Math.max(1, Math.min(5, parseInt(r.d.rating, 10) || 5));
      b.appendChild(el('div', 'rvs', '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n)));
      b.appendChild(el('div', 'rvt', r.d.text || ''));
      var by = el('div'); by.appendChild(el('b', '', r.d.name || '')); by.appendChild(el('small', '', '  ' + fmt(r.d.createdAt))); b.appendChild(by);
      var st = el('span', 'badge ' + (r.d.status === 'approved' ? 'b-confirmed' : 'b-new'), r.d.status === 'approved' ? 'published' : 'waiting'); b.appendChild(st);
      var acts = el('div', 'acts');
      var main = el('button', 'btn sm ' + (r.d.status === 'approved' ? 'ghost' : 'green'), r.d.status === 'approved' ? 'Hide' : 'Approve'); main.type = 'button';
      main.onclick = function(){ r.ref.update({status: r.d.status === 'approved' ? 'pending' : 'approved'}).catch(function(e){ errEl.textContent = 'Action failed: ' + e.message; }); };
      var del = el('button', 'btn sm ghost', '🗑 Delete'); del.type = 'button';
      del.onclick = function(){ if (confirm('Delete this review permanently?')) r.ref.delete().catch(function(e){ errEl.textContent = 'Action failed: ' + e.message; }); };
      acts.appendChild(main); acts.appendChild(del); b.appendChild(acts);
      card.appendChild(b); listEl.appendChild(card);
    });
  }

  waitReady(function(){
    db = firebase.firestore(); build();
    firebase.auth().onAuthStateChanged(function(u){ if (u && u.email === window.ADMIN_EMAIL) start(); else stop(); });
  });
})();
