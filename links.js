/* ============================================================
   Bet on You HQ — payment links
   Paste each Stripe payment link between the quotes below.
   While a link is empty, its button skips payment and goes
   straight to the request form (so the site still works).
   ============================================================ */
window.BOY_PAY = {
  "first-look": "https://buy.stripe.com/cNieVd7019wy7ULaPL04800",   // First Look, $25
  "film-room":  "https://buy.stripe.com/fZu9AT4RTdMOgrhe1X04801",   // Film Room Breakdown, $100
  "spotlight":  "https://buy.stripe.com/5kQdR9gABdMO3Ev3nj04802",   // On the Radar Monthly, $15/month
  /* Combined checkouts used when the "Add On the Radar Monthly" box is ticked.
     While these are empty, the add-on boxes stay hidden. */
  "first-look-radar": "https://buy.stripe.com/aFa00j7012463EvcXT04803",   // First Look $25 + On the Radar Monthly (first month free)
  "film-room-radar":  "https://buy.stripe.com/7sY9AT845eQSb6Xf6104804",   // Film Room Breakdown $100 + On the Radar Monthly (first month free)
  /* On the Radar Monthly with the first 30 days free, offered only after an evaluation purchase */
  "radar-trial": "https://buy.stripe.com/6oU28r9898su2ArbTP04805",
  /* Recruiting Command Center (Claude skill) */
  "cc-member": "https://buy.stripe.com/dRm9AT1FH8sugrh7Dz04808",         // Recruiting Command Center $29 + Command Center Membership $15/mo
  "cc-member-setup": "https://buy.stripe.com/3cIaEXfwxaAC0sjaPL04809"    // + We'll Set It Up For You $49 (+ membership)
};
/* Web3Forms access key (free at web3forms.com, sent to betonyouhq@gmail.com).
   Paste it between the quotes. It is safe to have in public code. */
window.BOY_FORM_KEY = "c151c6da-6a0f-427d-a156-0a1fdd239053";

/* Every element with data-pay="first-look" (etc.) becomes a pay button. */
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-pay]').forEach(function (a) {
    var key = a.getAttribute('data-pay');
    var url = (window.BOY_PAY[key] || '').trim();
    var fallback = key.indexOf('cc-') === 0 ? 'mailto:betonyouhq@gmail.com?subject=Recruiting%20Command%20Center' : ('request.html?pkg=' + key);
    a.setAttribute('href', url || fallback);
  });
  /* "Add On the Radar Monthly" boxes: data-addon="first-look" etc.
     Ticking one switches that package's pay buttons to the combined checkout. */
  document.querySelectorAll('[data-addon]').forEach(function (box) {
    var key = box.getAttribute('data-addon');
    var combo = (window.BOY_PAY[key + '-radar'] || '').trim();
    var wrap = box.closest('.addon');
    if (!combo) { if (wrap) wrap.hidden = true; return; }
    if (wrap) wrap.hidden = false;
    var sync = function () {
      document.querySelectorAll('[data-addon="' + key + '"]').forEach(function (b) { b.checked = box.checked; });
      document.querySelectorAll('[data-pay="' + key + '"]').forEach(function (a) {
        a.setAttribute('href', box.checked ? combo : ((window.BOY_PAY[key] || '').trim() || ('request.html?pkg=' + key)));
      });
    };
    box.addEventListener('change', sync);
  });
  document.querySelectorAll('input[name="access_key"]').forEach(function (i) {
    i.value = (window.BOY_FORM_KEY || '').trim();
  });
  document.querySelectorAll('form').forEach(function (f) {
    if (!f.querySelector('input[name="access_key"]')) return;
    f.addEventListener('submit', function (e) {
      if ((window.BOY_FORM_KEY || '').trim()) return;
      e.preventDefault();
      var m = f.querySelector('.formmsg');
      if (!m) { m = document.createElement('p'); m.className = 'formmsg'; m.setAttribute('role', 'status'); m.style.fontWeight = '600'; f.appendChild(m); }
      m.textContent = 'Our form is being set up. Please email betonyouhq@gmail.com in the meantime.';
    });
  });
});
