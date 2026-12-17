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

    function bump() {
      totalEl.classList.remove("is-bump");
      void totalEl.offsetWidth;
      totalEl.classList.add("is-bump");
    }

    minus.addEventListener("click", function () { if (qty > 1) { qty--; update(); bump(); } });
    plus.addEventListener("click", function () { if (qty < MAX_QTY) { qty++; update(); bump(); } });
    update();
  });

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll("[data-reveal]");
  var groups = new Map();
  reveals.forEach(function (el) {
    var parent = el.parentElement;
    var i = groups.get(parent) || 0;
    el.style.setProperty("--d", Math.min(i, 5) * 0.12 + "s");
    groups.set(parent, i + 1);
  });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Header on scroll ---------- */
  var header = document.querySelector(".header");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 20); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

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
