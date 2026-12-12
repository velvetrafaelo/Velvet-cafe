/* Velvet Cafe • Rafaello — guest reviews with an optional photo.
   Reviews wait for the owner's approval (admin panel) before they appear on the site. */
(function(){
  var D = {
    en: { eyebrow:'Reviews', title:'What our guests say', write:'Write a review', name:'Your name', rating:'Your rating',
      text:'Your review', photo:'Add a photo (optional)', send:'Send review', cancel:'Cancel',
      thanks:'Thank you! Your review will appear after approval.', empty:'No reviews yet. Be the first!',
      fill:'Please enter your name, choose a rating and write a few words.', err:'Sorry, we could not send your review. Please try again later.',
      badphoto:'This photo could not be read. Please choose a JPG or PNG photo.', wait:'Please wait a minute before sending another review.',
      ph_name:'e.g. Nino', ph_text:'Tell us about your visit…', remove:'Remove photo' },
    ka: { eyebrow:'შეფასებები', title:'რას ამბობენ ჩვენი სტუმრები', write:'დაწერეთ შეფასება', name:'თქვენი სახელი', rating:'თქვენი შეფასება',
      text:'თქვენი შეფასება', photo:'ფოტოს დამატება (არასავალდებულო)', send:'შეფასების გაგზავნა', cancel:'გაუქმება',
      thanks:'გმადლობთ! თქვენი შეფასება დამტკიცების შემდეგ გამოჩნდება.', empty:'ჯერ შეფასებები არ არის. იყავით პირველი!',
      fill:'გთხოვთ, ჩაწეროთ სახელი, აირჩიოთ ვარსკვლავები და დაწეროთ რამდენიმე სიტყვა.', err:'ბოდიში, შეფასება ვერ გაიგზავნა. სცადეთ მოგვიანებით.',
      badphoto:'ეს ფოტო ვერ წაიკითხა. აირჩიეთ JPG ან PNG ფოტო.', wait:'გთხოვთ, ერთი წუთი დაელოდეთ, სანამ სხვა შეფასებას გაგზავნით.',
      ph_name:'მაგ. ნინო', ph_text:'მოგვიყევით თქვენი ვიზიტის შესახებ…', remove:'ფოტოს წაშლა' },
    ru: { eyebrow:'Отзывы', title:'Что говорят наши гости', write:'Написать отзыв', name:'Ваше имя', rating:'Ваша оценка',
      text:'Ваш отзыв', photo:'Добавить фото (необязательно)', send:'Отправить отзыв', cancel:'Отмена',
      thanks:'Спасибо! Ваш отзыв появится после проверки.', empty:'Пока нет отзывов. Будьте первым!',
      fill:'Пожалуйста, введите имя, выберите оценку и напишите пару слов.', err:'К сожалению, отзыв не отправился. Попробуйте позже.',
      badphoto:'Не удалось прочитать это фото. Выберите фото JPG или PNG.', wait:'Подождите минуту, прежде чем отправлять ещё один отзыв.',
      ph_name:'напр. Нино', ph_text:'Расскажите о своём визите…', remove:'Убрать фото' }
  };
  var L = function(){ return D[document.documentElement.lang] || D.en; };
  var el = function(tag, cls, txt){ var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

  var css = document.createElement('style');
  css.textContent =
    '#reviews{padding:80px 0;background:var(--bg-2)}' +
    '#reviews .rv-top{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap}' +
    '.rv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:18px;margin-top:28px}' +
    '.rv-card{background:var(--card);border:1px solid rgba(29,58,43,.12);border-radius:16px;overflow:hidden;box-shadow:0 6px 18px rgba(29,58,43,.1);display:flex;flex-direction:column}' +
    '.rv-card img{width:100%;height:190px;object-fit:cover;display:block}' +
    '.rv-body{padding:16px;display:flex;flex-direction:column;gap:8px}' +
    '.rv-stars{color:var(--gold);letter-spacing:3px;font-size:1.1rem}' +
    '.rv-text{line-height:1.55;white-space:pre-line;overflow-wrap:anywhere}' +
    '.rv-by{color:var(--cream-dim);font-size:.88rem}' +
    '.rv-empty{color:var(--cream-dim);margin-top:24px}' +
    '#rvForm{background:var(--card);border-radius:18px;padding:22px;margin-top:24px;display:none;gap:14px;max-width:560px;box-shadow:0 6px 18px rgba(29,58,43,.12)}' +
    '#rvForm.open{display:grid}' +
    '#rvForm label{display:block;font-size:.85rem;margin-bottom:6px;color:var(--cream-dim)}' +
    '#rvForm textarea{min-height:110px;resize:vertical}' +
    '.rv-pick{display:flex;gap:4px}' +
    '.rv-pick button{background:none;border:0;cursor:pointer;font-size:2rem;line-height:1;color:rgba(29,58,43,.25);padding:2px}' +
    '.rv-pick button.on{color:var(--gold)}' +
    '.rv-prev{display:none;gap:10px;align-items:center}' +
    '.rv-prev.show{display:flex}' +
    '.rv-prev img{width:96px;height:96px;object-fit:cover;border-radius:10px}' +
    '.rv-msg{min-height:1.3em;font-size:.92rem}' +
    '.rv-row{display:flex;gap:10px;flex-wrap:wrap}';
  document.head.appendChild(css);

  var sec, grid, form, msg, ratingVal = 0, photoData = '', stars = [];
  var openBtn, hTitle, hEyebrow, lName, lRate, lText, lPhoto, sendBtn, cancelBtn, rmBtn, nameIn, textIn, fileIn, prev, prevImg, emptyP;
  var cache = null;

  function build(){
    var anchor = document.getElementById('reserve'); if (!anchor) return;
    sec = el('section'); sec.id = 'reviews';
    var c = el('div', 'container'); sec.appendChild(c);
    var top = el('div', 'rv-top'); c.appendChild(top);
    var head = el('div', 'section-head'); head.style.textAlign = 'left'; head.style.margin = '0';
    hEyebrow = el('p', 'eyebrow'); hTitle = el('h2'); head.appendChild(hEyebrow); head.appendChild(hTitle); top.appendChild(head);
    openBtn = el('button', 'btn'); openBtn.type = 'button'; top.appendChild(openBtn);

    form = el('form'); form.id = 'rvForm'; form.noValidate = true; c.appendChild(form);
    var f1 = el('div'); lName = el('label'); nameIn = el('input'); nameIn.type = 'text'; nameIn.maxLength = 40; nameIn.autocomplete = 'given-name';
    f1.appendChild(lName); f1.appendChild(nameIn); form.appendChild(f1);
    var f2 = el('div'); lRate = el('label'); var pick = el('div', 'rv-pick'); f2.appendChild(lRate); f2.appendChild(pick); form.appendChild(f2);
    for (var i = 1; i <= 5; i++) (function(n){
      var b = el('button', '', '★'); b.type = 'button'; b.setAttribute('aria-label', n + '/5');
      b.onclick = function(){ ratingVal = n; stars.forEach(function(s, k){ s.classList.toggle('on', k < n); }); };
      stars.push(b); pick.appendChild(b);
    })(i);
    var f3 = el('div'); lText = el('label'); textIn = el('textarea'); textIn.maxLength = 600; f3.appendChild(lText); f3.appendChild(textIn); form.appendChild(f3);
    var f4 = el('div'); lPhoto = el('label'); fileIn = el('input'); fileIn.type = 'file'; fileIn.accept = 'image/*';
    prev = el('div', 'rv-prev'); prevImg = el('img'); rmBtn = el('button', 'btn ghost'); rmBtn.type = 'button'; prev.appendChild(prevImg); prev.appendChild(rmBtn);
    f4.appendChild(lPhoto); f4.appendChild(fileIn); f4.appendChild(prev); form.appendChild(f4);
    var hp = el('input'); hp.type = 'text'; hp.tabIndex = -1; hp.autocomplete = 'off'; hp.setAttribute('aria-hidden', 'true'); hp.style.cssText = 'position:absolute;left:-9999px;opacity:0'; hp.id = 'rvWebsite'; form.appendChild(hp);
    msg = el('p', 'rv-msg'); msg.setAttribute('role', 'alert'); form.appendChild(msg);
    var row = el('div', 'rv-row'); sendBtn = el('button', 'btn'); sendBtn.type = 'submit'; cancelBtn = el('button', 'btn ghost'); cancelBtn.type = 'button';
    row.appendChild(sendBtn); row.appendChild(cancelBtn); form.appendChild(row);

    grid = el('div', 'rv-grid'); c.appendChild(grid);
    emptyP = el('p', 'rv-empty'); emptyP.hidden = true; c.appendChild(emptyP);
    anchor.parentNode.insertBefore(sec, anchor);

    openBtn.onclick = function(){ form.classList.toggle('open'); if (form.classList.contains('open')) nameIn.focus(); };
    cancelBtn.onclick = function(){ form.classList.remove('open'); };
    rmBtn.onclick = function(){ photoData = ''; fileIn.value = ''; prev.classList.remove('show'); };
    fileIn.onchange = onPhoto;
    form.addEventListener('submit', onSubmit);
  }

  function texts(){
    var t = L();
    hEyebrow.textContent = t.eyebrow; hTitle.textContent = t.title; openBtn.textContent = t.write;
    lName.textContent = t.name; nameIn.placeholder = t.ph_name; lRate.textContent = t.rating;
    lText.textContent = t.text; textIn.placeholder = t.ph_text; lPhoto.textContent = t.photo;
    sendBtn.textContent = t.send; cancelBtn.textContent = t.cancel; rmBtn.textContent = t.remove; emptyP.textContent = t.empty;
  }

  /* shrink the photo so that it fits in the database (about 90 KB) */
  function compress(file){
    return new Promise(function(resolve, reject){
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function(){
        URL.revokeObjectURL(url);
        var sizes = [640, 520, 420, 340, 260], out = '';
        for (var i = 0; i < sizes.length; i++) {
          var s = Math.min(1, sizes[i] / Math.max(img.width, img.height));
          var cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(img.width * s)); cv.height = Math.max(1, Math.round(img.height * s));
          var cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height); cx.drawImage(img, 0, 0, cv.width, cv.height);
          for (var q = 0.72; q >= 0.35; q -= 0.1) { out = cv.toDataURL('image/jpeg', q); if (out.length <= 92000) return resolve(out); }
        }
        reject(new Error('too big'));
      };
      img.onerror = function(){ URL.revokeObjectURL(url); reject(new Error('read')); };
      img.src = url;
    });
  }
  function onPhoto(){
    var f = fileIn.files && fileIn.files[0]; photoData = ''; prev.classList.remove('show'); msg.textContent = '';
    if (!f) return;
    compress(f).then(function(d){ photoData = d; prevImg.src = d; prev.classList.add('show'); },
      function(){ fileIn.value = ''; msg.style.color = ''; msg.textContent = L().badphoto; });
  }

  function newId(){
    /* newest first when listed by id, so no database index is needed */
    var n = String(9999999999999 - Date.now()); while (n.length < 13) n = '0' + n;
    return n + '-' + Math.random().toString(36).slice(2, 7);
  }

  function onSubmit(e){
    e.preventDefault();
    var t = L(), name = nameIn.value.trim(), text = textIn.value.trim();
    msg.style.color = '';
    if (document.getElementById('rvWebsite').value) return;           /* spam trap */
    if (!name || !text || text.length < 3 || ratingVal < 1) { msg.textContent = t.fill; return; }
    try { var last = Number(localStorage.getItem('velvetRv') || 0); if (Date.now() - last < 60000) { msg.textContent = t.wait; return; } } catch(_){}
    var c = window.FIREBASE_CONFIG;
    if (!window.firebase || !c || !c.apiKey) { msg.textContent = t.err; return; }
    sendBtn.disabled = true;
    try {
      if (!firebase.apps.length) firebase.initializeApp(c);
      var data = { name: name.slice(0, 40), rating: ratingVal, text: text.slice(0, 600), status: 'pending',
                   createdAt: firebase.firestore.FieldValue.serverTimestamp() };
      if (photoData) data.photo = photoData;
      firebase.firestore().collection('reviews').doc(newId()).set(data).then(function(){
        try { localStorage.setItem('velvetRv', String(Date.now())); } catch(_){}
        form.reset(); ratingVal = 0; photoData = ''; prev.classList.remove('show'); stars.forEach(function(s){ s.classList.remove('on'); });
        msg.style.color = '#2b6b4e'; msg.textContent = L().thanks;
      }, function(){ msg.textContent = L().err; }).then(function(){ sendBtn.disabled = false; });
    } catch(err){ msg.textContent = t.err; sendBtn.disabled = false; }
  }

  function render(){
    if (!grid) return;
    grid.innerHTML = '';
    var list = cache || [];
    emptyP.hidden = list.length > 0 || cache === null;
    list.forEach(function(r){
      var card = el('div', 'rv-card');
      if (typeof r.photo === 'string' && r.photo.indexOf('data:image/jpeg;base64,') === 0) { var im = el('img'); im.src = r.photo; im.alt = ''; im.loading = 'lazy'; card.appendChild(im); }
      var b = el('div', 'rv-body');
      var n = Math.max(1, Math.min(5, parseInt(r.rating, 10) || 5));
      var st = el('div', 'rv-stars', '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n)); st.setAttribute('aria-label', n + '/5');
      b.appendChild(st); b.appendChild(el('div', 'rv-text', r.text || '')); b.appendChild(el('div', 'rv-by', '— ' + (r.name || '')));
      card.appendChild(b); grid.appendChild(card);
    });
  }

  function load(){
    try {
      var c = window.FIREBASE_CONFIG;
      if (!window.firebase || !c || !c.apiKey) return;
      if (!firebase.apps.length) firebase.initializeApp(c);
      firebase.firestore().collection('reviews').where('status', '==', 'approved').limit(12).get().then(function(snap){
        cache = snap.docs.map(function(d){ return d.data(); }); render();
      }, function(){ cache = []; render(); });
    } catch(_){}
  }

  function start(){
    build(); if (!sec) return; texts(); load();
    new MutationObserver(texts).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
