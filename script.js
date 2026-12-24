// Website pusat keluarga Chika — deteksi perangkat + modal panduan PWA iPhone.
(function () {
  "use strict";
  document.getElementById("year").textContent = new Date().getFullYear();

  var ua = navigator.userAgent || "";
  var isIOS = /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/i.test(ua);

  var note = document.getElementById("device-note");
  if (isIOS) {
    note.textContent = "Anda memakai iPhone/iPad — tombol “Install di iPhone (PWA)” adalah jalur yang tepat untuk Anda.";
    document.querySelectorAll(".btn-ios").forEach(function (b) { b.classList.add("highlight"); });
  } else if (isAndroid) {
    note.textContent = "Anda memakai Android — tombol “Download Android” mengunduh APK langsung dari website ini.";
    document.querySelectorAll(".btn-android").forEach(function (b) { b.classList.add("highlight"); });
  }

  // Modal panduan PWA per produk.
  var modal = document.getElementById("pwa-modal");
  var productEl = document.getElementById("pwa-product");
  var openEl = document.getElementById("pwa-open");

  document.querySelectorAll(".card").forEach(function (card) {
    var btn = card.querySelector(".btn-ios");
    if (!btn) return;
    btn.addEventListener("click", function () {
      productEl.textContent = card.getAttribute("data-product") || "aplikasi";
      openEl.href = card.getAttribute("data-app-url") || "#";
      modal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  function close() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }
  document.getElementById("pwa-close").addEventListener("click", close);
  modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) close(); });
})();
