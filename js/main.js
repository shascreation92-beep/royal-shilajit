(function () {
  "use strict";

  var WHATSAPP = "447359990688";
  var STORAGE_KEY = "rs_cart_v1";
  var PRODUCTS = {
    "resin-15": { name: "Shilajit Resin 15g", price: 8.99, img: "img/product.webp" },
    "resin-30": { name: "Shilajit Resin 30g", price: 13.99, img: "img/product-info.webp" }
  };

  var $ = function (id) { return document.getElementById(id); };
  var gbp = function (n) { return "£" + n.toFixed(2); };

  /* ---------- Storage (safe) ---------- */
  function load() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      var clean = {};
      Object.keys(parsed).forEach(function (id) {
        var q = parseInt(parsed[id], 10);
        if (PRODUCTS[id] && q > 0) clean[id] = Math.min(q, 99);
      });
      return clean;
    } catch (e) { return {}; }
  }
  function save() {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch (e) { /* storage unavailable: cart stays in memory */ }
  }

  var cart = load();

  /* ---------- Render ---------- */
  function count() {
    return Object.keys(cart).reduce(function (s, id) { return s + cart[id]; }, 0);
  }
  function total() {
    return Object.keys(cart).reduce(function (s, id) { return s + cart[id] * PRODUCTS[id].price; }, 0);
  }

  function render() {
    $("cartCount").textContent = count();
    $("cartTotal").textContent = gbp(total());
    $("checkout").disabled = count() === 0;

    var box = $("cartItems");
    box.innerHTML = "";
    var ids = Object.keys(cart);
    if (!ids.length) {
      var empty = document.createElement("p");
      empty.className = "drawer__empty";
      empty.textContent = "Your basket is empty.";
      box.appendChild(empty);
      return;
    }
    ids.forEach(function (id) {
      var p = PRODUCTS[id];
      var row = document.createElement("div");
      row.className = "line";
      row.innerHTML =
        '<img src="' + p.img + '" alt="">' +
        '<div><div class="line__name"></div><div class="line__price"></div>' +
        '<div class="qty"><button type="button" data-dec aria-label="Decrease quantity">−</button><span></span><button type="button" data-inc aria-label="Increase quantity">+</button></div></div>' +
        '<div><div class="line__total"></div><button type="button" class="line__remove" data-remove>Remove</button></div>';
      row.querySelector(".line__name").textContent = p.name;
      row.querySelector(".line__price").textContent = gbp(p.price) + " each";
      row.querySelector(".qty span").textContent = cart[id];
      row.querySelector(".line__total").textContent = gbp(p.price * cart[id]);
      row.querySelector("[data-dec]").addEventListener("click", function () { setQty(id, cart[id] - 1); });
      row.querySelector("[data-inc]").addEventListener("click", function () { setQty(id, cart[id] + 1); });
      row.querySelector("[data-remove]").addEventListener("click", function () { setQty(id, 0); });
      box.appendChild(row);
    });
  }

  function setQty(id, q) {
    if (q <= 0) delete cart[id]; else cart[id] = Math.min(q, 99);
    save(); render();
  }

  /* ---------- Drawer ---------- */
  var drawer = $("drawer"), overlay = $("overlay");
  function openCart() {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    overlay.hidden = false;
    document.body.classList.add("no-scroll");
    $("cartClose").focus();
  }
  function closeCart() {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    overlay.hidden = true;
    document.body.classList.remove("no-scroll");
  }
  $("cartOpen").addEventListener("click", openCart);
  $("cartClose").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeCart(); closeMenu(); } });

  /* ---------- Add to basket ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $("toast");
    t.textContent = msg;
    t.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-show"); }, 2200);
  }
  document.querySelectorAll("[data-add]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-add");
      if (!PRODUCTS[id]) return;
      setQty(id, (cart[id] || 0) + 1);
      toast(PRODUCTS[id].name + " added to basket");
      openCart();
    });
  });

  /* ---------- Checkout via WhatsApp ---------- */
  $("checkout").addEventListener("click", function () {
    if (!count()) return;
    var lines = ["Hi Royal Shilajit, I'd like to order:", ""];
    Object.keys(cart).forEach(function (id) {
      lines.push(cart[id] + " x " + PRODUCTS[id].name + " = " + gbp(cart[id] * PRODUCTS[id].price));
    });
    lines.push("", "Subtotal: " + gbp(total()), "", "Name:", "Delivery address:");
    var url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank", "noopener");
  });

  /* ---------- Mobile menu ---------- */
  var nav = $("nav"), menuBtn = $("menuBtn");
  function closeMenu() { nav.classList.remove("is-open"); menuBtn.setAttribute("aria-expanded", "false"); }
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });

  $("year").textContent = new Date().getFullYear();
  render();
})();
