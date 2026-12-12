/* Velvet Cafe • Rafaello — admin: replaces the "WhatsApp" button with an "SMS" button.
   One tap opens the phone's SMS app with a ready Georgian message to the guest; you only press Send. */
(function(){
  var CAFE_PHONE = '+995 577 14 11 37';
  function intl(p){
    var d = String(p || '').replace(/\D/g, '');
    if (d.indexOf('00') === 0) d = d.slice(2);
    if (d.length === 9) d = '995' + d;
    return '+' + d;
  }
  function cell(tr, l){ var td = tr.querySelector('td[data-l="' + l + '"]'); return td ? td.textContent.replace(/\(today\)/, '').trim() : ''; }
  function fix(){
    var rows = document.getElementById('rows'); if (!rows) return;
    [].forEach.call(rows.querySelectorAll('tr'), function(tr){
      var a = tr.querySelector('a[href*="wa.me"]'); if (!a) return;
      var tel = tr.querySelector('a[href^="tel:"]'); if (!tel) return;
      var name = cell(tr, 'Guest'), date = cell(tr, 'Date'), time = cell(tr, 'Time'), guests = cell(tr, 'Guests');
      var cancelled = tr.classList.contains('cancelled');
      var text = cancelled
        ? 'გამარჯობა ' + name + '! სამწუხაროდ, ' + date + ' ' + time + '-ზე მაგიდა თავისუფალი არ არის. გთხოვთ, დაგვირეკოთ და სხვა დროს შევარჩევთ: ' + CAFE_PHONE + '. Velvet Cafe • Rafaello'
        : 'გამარჯობა ' + name + '! თქვენი მაგიდა დადასტურებულია: ' + date + ', ' + time + ', სტუმრები: ' + guests + '. გელოდებით! Velvet Cafe • Rafaello, ტელ: ' + CAFE_PHONE;
      var s = document.createElement('a');
      s.className = a.className; s.style.textDecoration = 'none';
      s.href = 'sms:' + intl(tel.textContent) + '?&body=' + encodeURIComponent(text);
      s.textContent = '💬 SMS';
      a.parentNode.replaceChild(s, a);
    });
  }
  var t = setInterval(function(){
    var rows = document.getElementById('rows');
    if (rows) { clearInterval(t); fix(); new MutationObserver(fix).observe(rows, {childList: true}); }
  }, 200);
})();
