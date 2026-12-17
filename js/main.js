(function () {
  "use strict";

  var WHATSAPP = "447359990688";
  var MAX_QTY = 10;

  /* ---------- Buy on WhatsApp with quantity ---------- */
  function gbp(n) { return "£" + n.toFixed(2); }

  document.querySelectorAll("[data-product]").forEach(function (card) {
    var name = card.getAttribute("data-product");
    var price = parseFloat(card.getAttribute("data-price"));
    var valEl = card.querySelector(".qty__val");
    var totalEl = card.querySelector(".buy-row__total");
    var buy = card.querySelector("[data-buy]");
    var minus = card.querySelector('[data-step="-1"]');
    var plus = card.querySelector('[data-step="1"]');
    if (!valEl || !totalEl || !buy || !minus || !plus || isNaN(price)) return;

    var qty = 1;

    function update() {
      var total = qty * price;
      valEl.textContent = qty;
      totalEl.textContent = gbp(total);
      minus.disabled = qty <= 1;
      plus.disabled = qty >= MAX_QTY;
      var msg = "Hi Royal Shilajit, I'd like to order:\n\n" +
        qty + " x " + name + " (" + gbp(price) + " each)\n" +
        "Total: " + gbp(total) + "\n\n" +
        "Name:\nDelivery address:";
      buy.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
    }

    minus.addEventListener("click", function () { if (qty > 1) { qty--; update(); } });
    plus.addEventListener("click", function () { if (qty < MAX_QTY) { qty++; update(); } });
    update();
  });

  /* ---------- Mobile menu ---------- */
  var nav = document.getElementById("nav");
  var menuBtn = document.getElementById("menuBtn");

  function closeMenu() {
    nav.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
  }

  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
