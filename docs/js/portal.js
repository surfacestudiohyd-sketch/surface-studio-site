/* Team and architect login page.
   After the app is published, paste its web app link between the quotes below
   (it starts with https://script.google.com/macros/s/ and ends with /exec). */
var APP_URL = 'https://script.google.com/macros/s/AKfycbzoBCKFa-vHikloL0MtE198FQbl7Qxxm6L1pVCteMbdBLdNtkZSXgOxGo68b7EFHEu0/exec';

(function () {
  var ok = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(APP_URL);
  var links = document.querySelectorAll('a.app-link');
  for (var i = 0; i < links.length; i++) {
    if (ok) { links[i].href = APP_URL; links[i].removeAttribute('data-pending'); links[i].rel = 'noopener'; }
    else { links[i].setAttribute('aria-disabled', 'true'); links[i].addEventListener('click', function (e) { e.preventDefault(); }); }
  }
  var note = document.getElementById('portal-note');
  if (note && ok) note.textContent = 'You will sign in on a Google page that belongs to Surface Studio.';
})();
