/* R&T — menu do telemóvel (botão ☰) */
(function () {
  function init() {
    var h = document.querySelector('.site-header'), b = h && h.querySelector('.m-burger');
    if (!b) return;
    function set(open) { h.classList.toggle('open', open); b.setAttribute('aria-expanded', open ? 'true' : 'false'); }
    b.addEventListener('click', function () { set(!h.classList.contains('open')); });
    h.querySelectorAll('#site-nav a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 760) set(false); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
