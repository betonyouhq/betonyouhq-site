/* ============================================================
   Bet on You HQ: Locker Room sign-up gate
   Visitors join the email list once (Web3Forms sends the sign-up
   to betonyouhq@gmail.com). After that this browser remembers them
   and every Locker Room page opens normally.
   Pages with data-gate="hub" (the Locker Room) ask when a resource
   is clicked. Other pages that load this file are locked until
   the visitor signs up.
   ============================================================ */
(function () {
  var KEY = 'boyListMember';
  var FORM_KEY = (window.BOY_FORM_KEY || 'c151c6da-6a0f-427d-a156-0a1fdd239053').trim();
  function joined() { try { return !!localStorage.getItem(KEY); } catch (e) { return false; } }
  function remember(email) { try { localStorage.setItem(KEY, JSON.stringify({ email: email, at: new Date().toISOString() })); } catch (e) {} }
  window.BOY_GATE = { joined: joined, remember: remember };

  var css = document.createElement('style');
  css.textContent =
    'html.boy-locked body>*:not(.boy-gate){filter:blur(6px);pointer-events:none;user-select:none}' +
    'html.boy-locked{overflow:hidden}' +
    '@media print{html.boy-locked body>*:not(.boy-gate){display:none!important}}' +
    '.boy-gate{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(8,9,10,.72)}' +
    '.boy-gate[hidden]{display:none}' +
    '.boy-gate form{position:relative;background:var(--card,#fff);color:var(--ink,#0e0f11);width:min(460px,100%);max-height:calc(100vh - 32px);overflow:auto;border-radius:12px;border-top:6px solid var(--gold,#c8ff2e);padding:26px 24px;box-shadow:0 20px 60px rgba(0,0,0,.45)}' +
    '.boy-gate h2{margin:0 0 6px;font-size:32px}' +
    '.boy-gate p{margin:0 0 14px}' +
    '.boy-gate label{display:block;font-weight:600;margin:12px 0 4px}' +
    '.boy-gate input,.boy-gate select{width:100%;min-height:48px;font:16px Barlow,sans-serif;padding:0 14px;border:1px solid var(--line,#d5d8db);border-radius:6px;background:var(--chalk,#f5f6f3);color:inherit}' +
    '.boy-gate .btn{width:100%;margin-top:18px;cursor:pointer}' +
    '.boy-gate .fine{font-size:14px;color:var(--mute,#55595e);margin:12px 0 0}' +
    '.boy-gate .err{color:#c8291f;font-weight:600;margin:10px 0 0}' +
    '.boy-gate .x{position:absolute;top:10px;right:10px;background:none;border:0;font-size:26px;line-height:1;cursor:pointer;color:inherit;min-width:44px;min-height:44px}';
  document.head.appendChild(css);

  var hub = document.documentElement.getAttribute('data-gate') === 'hub';
  if (!hub && !joined()) document.documentElement.classList.add('boy-locked');

  function build(next) {
    var wrap = document.createElement('div');
    wrap.className = 'boy-gate';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-labelledby', 'boyGateTitle');
    wrap.innerHTML =
      '<form novalidate>' +
      (hub ? '<button type="button" class="x" aria-label="Close">×</button>' : '') +
      '<h2 id="boyGateTitle">Join the Locker Room</h2>' +
      '<p>The Locker Room is free. Join our email list to open the Position Guides, the Recruiting Playbook and the sample evaluation, and get recruiting tips from Bet on You HQ.</p>' +
      '<input type="checkbox" name="botcheck" style="position:absolute;left:-9999px" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<label for="boyGName">Your name</label><input id="boyGName" name="name" autocomplete="name" required>' +
      '<label for="boyGEmail">Email</label><input id="boyGEmail" type="email" name="email" autocomplete="email" required>' +
      '<label for="boyGWho">I am</label><select id="boyGWho" name="who"><option>An athlete</option><option>A parent or guardian</option><option>A coach</option><option>Other</option></select>' +
      '<label for="boyGGrad">Graduation year and position (optional)</label><input id="boyGGrad" name="grad" placeholder="e.g. 2028 · WR">' +
      '<button class="btn gold" type="submit">Get free access</button>' +
      '<p class="err" role="alert" hidden></p>' +
      '<p class="fine">We\'ll email you recruiting tips and updates. Unsubscribe anytime by replying "unsubscribe". See our <a href="privacy.html">privacy policy</a>.</p>' +
      '</form>';
    document.body.appendChild(wrap);
    var f = wrap.querySelector('form'), err = wrap.querySelector('.err'), btn = f.querySelector('button[type=submit]');
    function close() { wrap.remove(); }
    var x = wrap.querySelector('.x');
    if (x) { x.onclick = close; wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); }); document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); } }); }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      err.hidden = true;
      var q = function (id) { return wrap.querySelector('#' + id); };
      var name = q('boyGName').value.trim(), email = q('boyGEmail').value.trim();
      if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { err.textContent = 'Please enter your name and a valid email.'; err.hidden = false; return; }
      if (f.querySelector('[name=botcheck]').checked) return;
      btn.disabled = true; btn.textContent = 'Signing you up…';
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: FORM_KEY, subject: 'Locker Room email list signup', from_name: 'Bet on You HQ website',
          Name: name, email: email, 'I am': q('boyGWho').value, 'Grad year and position': q('boyGGrad').value.trim(),
          Page: location.pathname.split('/').pop() || 'locker-room.html'
        })
      }).then(function (r) { return r.json().catch(function () { return { success: r.ok }; }); })
        .then(function (j) {
          if (!j || j.success === false) throw new Error((j && j.message) || 'failed');
          remember(email);
          document.documentElement.classList.remove('boy-locked');
          close();
          if (next) location.href = next;
        })
        .catch(function () {
          btn.disabled = false; btn.textContent = 'Get free access';
          err.textContent = "That didn't go through. Check your connection and try again, or email betonyouhq@gmail.com.";
          err.hidden = false;
        });
    });
    setTimeout(function () { wrap.querySelector('#boyGName').focus(); }, 50);
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (hub) {
      document.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('a[data-gated]');
        if (!a || joined()) return;
        e.preventDefault();
        build(a.getAttribute('href'));
      });
    } else if (!joined()) {
      build(null);
    }
  });
})();
