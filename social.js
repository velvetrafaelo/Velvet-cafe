/* Velvet Cafe • Rafaello — social links in the footer.
   To add Instagram / TikTok later, just add a line to LINKS below. */
(function(){
  var LINKS = [
    { name: 'Facebook', url: 'https://www.facebook.com/Velvet-Cafe-Rafaello-61593772089104/',
      icon: 'M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z' }
    /* , { name: 'Instagram', url: 'https://instagram.com/...', icon: '...' } */
  ];
  var D = { en: 'Follow us', ka: 'გამოგვყევით', ru: 'Мы в соцсетях' };
  var h;
  function texts(){ if (h) h.textContent = D[document.documentElement.lang] || D.en; }
  function start(){
    var grid = document.querySelector('footer .foot-grid > div'); if (!grid || !LINKS.length) return;
    var NS = 'http://www.w3.org/2000/svg';
    h = document.createElement('p'); h.style.cssText = 'margin-top:16px;font-weight:600'; grid.appendChild(h);
    var row = document.createElement('div'); row.style.cssText = 'display:flex;gap:10px;margin-top:8px'; grid.appendChild(row);
    LINKS.forEach(function(l){
      var a = document.createElement('a'); a.href = l.url; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', l.name); a.title = l.name;
      a.style.cssText = 'width:42px;height:42px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:var(--gold);color:#fff';
      var s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('width', '22'); s.setAttribute('height', '22'); s.setAttribute('fill', 'currentColor');
      var p = document.createElementNS(NS, 'path'); p.setAttribute('d', l.icon); s.appendChild(p); a.appendChild(s); row.appendChild(a);
    });
    texts(); new MutationObserver(texts).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
