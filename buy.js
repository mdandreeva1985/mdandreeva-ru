/* ===== НАСТРОЙКА: ссылка на оплату набора (одна на все страницы) ===== */
var BUY_URL = "";

(function () {
  if (BUY_URL) document.querySelectorAll('.buy').forEach(function (b) { b.href = BUY_URL; b.target = '_blank'; b.rel = 'noopener'; });
})();
