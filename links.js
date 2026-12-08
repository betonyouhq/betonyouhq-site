/* ============================================================
   Bet on You HQ — payment links
   Paste each Stripe payment link between the quotes below.
   While a link is empty, its button skips payment and goes
   straight to the request form (so the site still works).
   ============================================================ */
window.BOY_PAY = {
  "first-look": "https://buy.stripe.com/cNieVd7019wy7ULaPL04800",   // First Look, $25
  "film-room":  "https://buy.stripe.com/fZu9AT4RTdMOgrhe1X04801",   // Film Room Breakdown, $100
  "spotlight":  "https://buy.stripe.com/5kQdR9gABdMO3Ev3nj04802"    // Monthly Spotlight, $15/month
};
/* Web3Forms access key (free at web3forms.com, sent to betonyouhq@gmail.com).
   Paste it between the quotes. It is safe to have in public code. */
window.BOY_FORM_KEY = "c151c6da-6a0f-427d-a156-0a1fdd239053";

/* Every element with data-pay="first-look" (etc.) becomes a pay button. */
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-pay]').forEach(function (a) {
    var key = a.getAttribute('data-pay');
    var url = (window.BOY_PAY[key] || '').trim();
    a.setAttribute('href', url || ('request.html?pkg=' + key));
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
