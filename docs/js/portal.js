/* Team and architect login page.
   The team app's own address (Firebase Hosting). It opens in normal Chrome and can be installed on the phone. */
var APP_URL = 'https://surface-studio-team-app.web.app/';

(function () {
  var ok = /^https:\/\/surface-studio-team-app\.web\.app\/$/.test(APP_URL);
  var links = document.querySelectorAll('a.app-link');
  for (var i = 0; i < links.length; i++) {
    if (ok) { links[i].href = APP_URL; links[i].removeAttribute('data-pending'); links[i].rel = 'noopener'; }
    else { links[i].setAttribute('aria-disabled', 'true'); links[i].addEventListener('click', function (e) { e.preventDefault(); }); }
  }
  var note = document.getElementById('portal-note');
  if (note && ok) note.textContent = 'The team app opens on its own page. Log in with your phone number and PIN.';
})();
