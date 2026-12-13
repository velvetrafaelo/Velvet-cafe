/* Velvet Cafe • Rafaello — reservations WITHOUT WhatsApp.
   The form only saves the booking to the admin panel; the cafe then calls the guest.
   To bring WhatsApp back, remove the <script src="call-only.js"> line from index.html. */
(function(){
  var PHONE_TXT = '+995 577 14 11 37';
  var T = {
    en: {
      p: "Fill in the details and we'll call you to confirm your table. Or call us directly.",
      ok: "✓ Thank you! Your request is received. We'll call you on {phone} to confirm.",
      fail: "Sorry, we couldn't send your request. Please call us: " + PHONE_TXT,
      wait: 'Please wait a couple of minutes before sending another request, or call us.', fill: 'Please fill in all fields.', bad: 'Please enter a valid phone number.', date: 'Please choose today or a future date.'
    },
    ka: {
      p: 'შეავსეთ ველები და დაგირეკავთ მაგიდის დასადასტურებლად. ან პირდაპირ დაგვირეკეთ.',
      ok: '✓ გმადლობთ! თქვენი მოთხოვნა მიღებულია. დაგირეკავთ ნომერზე {phone} დასადასტურებლად.',
      fail: 'ბოდიში, მოთხოვნა ვერ გაიგზავნა. გთხოვთ, დაგვირეკოთ: ' + PHONE_TXT,
      wait: 'გთხოვთ, რამდენიმე წუთი დაელოდოთ ახალი მოთხოვნის გაგზავნამდე, ან დაგვირეკეთ.', fill: 'გთხოვთ, შეავსოთ ყველა ველი.', bad: 'გთხოვთ, შეიყვანოთ სწორი ტელეფონის ნომერი.', date: 'გთხოვთ, აირჩიოთ დღევანდელი ან მომავალი თარიღი.'
    },
    ru: {
      p: 'Заполните данные, и мы позвоним вам для подтверждения стола. Или позвоните нам сами.',
      ok: '✓ Спасибо! Заявка принята. Мы позвоним вам на {phone} для подтверждения.',
      fail: 'К сожалению, заявку не удалось отправить. Пожалуйста, позвоните нам: ' + PHONE_TXT,
      wait: 'Пожалуйста, подождите пару минут перед новой заявкой или позвоните нам.', fill: 'Пожалуйста, заполните все поля.', bad: 'Пожалуйста, введите корректный номер телефона.', date: 'Выберите сегодняшнюю или будущую дату.'
    }
  };
  var $ = function(id){ return document.getElementById(id); };
  var L = function(){ var l = document.documentElement.lang; return T[l] ? T[l] : T.en; };

  var css = document.createElement('style');
  css.textContent = '.wa-badge,#waBox{display:none!important}';
  document.head.appendChild(css);

  function applyText(){
    var p = document.querySelector('.reserve-text > p:nth-of-type(2)');
    if (p) p.textContent = L().p;
  }

  function save(r){
    return new Promise(function(resolve, reject){
      try{
        var c = window.FIREBASE_CONFIG;
        if (!window.firebase || !c || !c.apiKey) return reject(new Error('no firebase'));
        if (!firebase.apps.length) firebase.initializeApp(c);
        firebase.firestore().collection('reservations').add({
          name: r.name.slice(0,80), phone: r.phone.slice(0,30), date: r.date, time: r.time, guests: r.guests,
          status: 'new', source: 'website',
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        }).then(resolve, reject);
      }catch(e){ reject(e); }
    });
  }

  /* --- spam protection: hidden trap field, minimum fill time, and a limit per browser --- */
  var LOADED = Date.now();
  function addTrap(){
    var f = $('resForm'); if (!f || $('resWebsite')) return;
    var h = document.createElement('input'); h.type = 'text'; h.id = 'resWebsite'; h.name = 'website'; h.tabIndex = -1; h.autocomplete = 'off';
    h.setAttribute('aria-hidden', 'true'); h.style.cssText = 'position:absolute;left:-9999px;opacity:0;height:0;width:0'; f.appendChild(h);
  }
  function tooMany(){
    try{
      var now = Date.now(), a = JSON.parse(localStorage.getItem('velvetRes') || '[]').filter(function(x){ return now - x < 3600000; });
      if (a.length && now - a[a.length - 1] < 120000) return true;   /* one request per 2 minutes */
      return a.length >= 4;                                          /* and at most 4 per hour */
    }catch(_){ return false; }
  }
  function mark(){
    try{
      var now = Date.now(), a = JSON.parse(localStorage.getItem('velvetRes') || '[]').filter(function(x){ return now - x < 3600000; });
      a.push(now); localStorage.setItem('velvetRes', JSON.stringify(a));
    }catch(_){}
  }
  function looksLikeBot(){
    var trap = $('resWebsite');
    return (trap && trap.value) || (Date.now() - LOADED < 3000);
  }

  /* E-mail to the owner about a new booking (EmailJS, free plan: 200 e-mails a month).
     If it fails, nothing happens: the booking is already saved in the admin panel. */
  function notifyOwner(r){
    try{
      fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          service_id: 'service_pkdj5o9', template_id: 'template_whth0t4', user_id: 'wIn-4TA8caA-iV0jX',
          template_params: { name: r.name.slice(0,80), phone: r.phone.slice(0,30), date: r.date, time: r.time, guests: r.guests }
        })
      }).catch(function(){});
    }catch(_){}
  }

  /* Capture phase on document: runs BEFORE the old WhatsApp handler, which we then stop. */
  document.addEventListener('submit', function(e){
    if (!e.target || e.target.id !== 'resForm') return;
    e.preventDefault(); e.stopImmediatePropagation();
    var msg = $('formMsg'), t = L(), btn = e.target.querySelector('button[type=submit]');
    var name = $('name').value.trim(), phone = $('phone').value.trim();
    var date = $('date').value, time = $('time').value, g = $('guests').value;
    msg.style.color = '';
    if (!name || !phone || !date || !time) { msg.textContent = t.fill; return; }
    if (phone.replace(/\D/g,'').length < 7) { msg.textContent = t.bad; return; }
    if (date < $('date').min) { msg.textContent = t.date; return; }
    if (looksLikeBot()) { msg.style.color = '#2b6b4e'; msg.textContent = t.ok.replace('{phone}', phone); return; }   /* silently ignore bots */
    if (tooMany()) { msg.textContent = t.wait; return; }
    msg.textContent = ''; if (btn) btn.disabled = true;
    save({name: name, phone: phone, date: date, time: time, guests: String(g)}).then(function(){
      mark();
      notifyOwner({name: name, phone: phone, date: date, time: time, guests: String(g)});
      msg.style.color = '#2b6b4e';
      msg.textContent = L().ok.replace('{phone}', phone);
      $('name').value = ''; $('phone').value = '';
    }, function(){
      msg.style.color = '';
      msg.textContent = L().fail;
    }).then(function(){ if (btn) btn.disabled = false; });
  }, true);

  /* Re-apply our texts whenever the language switcher changes <html lang> */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addTrap); else addTrap();
  new MutationObserver(applyText).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyText); else applyText();
})();
