/* ============================================================
   Bet on You HQ — payment links
   Paste each Stripe payment link between the quotes below.
   While a link is empty, its button skips payment and goes
   straight to the request form (so the site still works).
   ============================================================ */
window.BOY_PAY = {
  "first-look": "",   // First Look, $25
  "film-room":  "",   // Film Room Breakdown, $100
  "monthly":    "",   // Monthly Visibility, $25/month
  "spotlight":  ""    // Monthly Spotlight, $15/month
};
/* Every element with data-pay="first-look" (etc.) becomes a pay button. */
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-pay]').forEach(function (a) {
    var key = a.getAttribute('data-pay');
    var url = (window.BOY_PAY[key] || '').trim();
    a.setAttribute('href', url || ('request.html?pkg=' + key));
  });
});
