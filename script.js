(function () {
  "use strict";
  var WA_NUMBER = "919876543210";
  function inr(n) { return "₹" + Math.round(n).toLocaleString("en-IN"); }
  function subsidyFor(kw) { return kw <= 1 ? 30000 : kw === 2 ? 60000 : 78000; }

  /* Mobile nav */
  var menuBtn = document.getElementById("menuBtn");
  var mainNav = document.getElementById("mainNav");
  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", function () {
      var open = mainNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mainNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) { mainNav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
    });
  }

  /* Savings calculator */
  var range = document.getElementById("billRange");
  if (range) {
    var billValue = document.getElementById("billValue");
    var outKw = document.getElementById("outKw");
    var outUnits = document.getElementById("outUnits");
    var outSaving = document.getElementById("outSaving");
    var outPayback = document.getElementById("outPayback");
    var outGross = document.getElementById("outGross");
    var outSubsidy = document.getElementById("outSubsidy");
    var outNet = document.getElementById("outNet");
    var calcWa = document.getElementById("calcWa");

    function update() {
      var bill = parseInt(range.value, 10);
      var kw = Math.min(15, Math.max(1, Math.round(bill / 960)));
      var units = kw * 120;
      var saving = Math.min(units * 8, bill);
      var gross = kw * 58000;
      var subsidy = subsidyFor(kw);
      var net = gross - subsidy;
      var paybackYears = saving > 0 ? net / (saving * 12) : 0;

      billValue.textContent = inr(bill);
      outKw.textContent = kw + " kW";
      outUnits.textContent = units.toLocaleString("en-IN") + " units";
      outSaving.textContent = inr(saving);
      outPayback.textContent = "About " + (Math.round(paybackYears * 2) / 2).toFixed(1).replace(/\.0$/, "") + " years";
      outGross.textContent = inr(gross);
      outSubsidy.textContent = "− " + inr(subsidy);
      outNet.textContent = inr(net);

      var msg = "Hi SuryaKiran Solar, my monthly electricity bill is " + inr(bill) +
        ". Recommended system: " + kw + " kW (net " + inr(net) + " after subsidy). Please share the exact quote.";
      calcWa.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
    }
    range.addEventListener("input", update);
    update();
  }

  /* Project filters */
  var chips = document.querySelectorAll(".filter-chips .chip");
  var cards = document.querySelectorAll(".project-card");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.classList.remove("active"); });
      chip.classList.add("active");
      var f = chip.getAttribute("data-filter");
      cards.forEach(function (card) {
        var show = f === "all" || card.getAttribute("data-type") === f;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* FAQ accordion */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    var panel = item.querySelector(".faq-a");
    btn.addEventListener("click", function () {
      var isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(function (other) {
        other.classList.remove("open");
        other.querySelector(".faq-a").style.maxHeight = null;
        other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        panel.style.maxHeight = panel.scrollHeight + "px";
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* Enquiry form -> WhatsApp */
  var form = document.getElementById("enquiryForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("fName").value.trim();
      var mobile = document.getElementById("fMobile").value.replace(/\D/g, "");
      var city = document.getElementById("fCity").value.trim();
      var bill = document.getElementById("fBill").value.trim();
      var err = document.getElementById("formError");

      if (!name || mobile.length < 10 || !city || !bill) {
        err.textContent = "Please fill all fields with a valid 10-digit mobile number.";
        err.hidden = false;
        return;
      }
      err.hidden = true;
      var msg = "Hi SuryaKiran Solar, I want a free site survey.\n" +
        "Name: " + name + "\nMobile: " + mobile + "\nCity: " + city +
        "\nMonthly electricity bill: ₹" + bill;
      window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg), "_blank");
    });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();