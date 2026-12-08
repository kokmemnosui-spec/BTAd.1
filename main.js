/* BTAd. site script: menu, counters, tabs, filter, path selector */
(function () {
  "use strict";

  /* mobile menu */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* counters (run once when visible) */
  var counters = document.querySelectorAll("[data-count]");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function run(el) {
    var end = parseInt(el.getAttribute("data-count"), 10);
    if (reduce) { el.textContent = String(end); return; }
    var start = Math.max(0, end - Math.min(end, 60));
    var t0 = null;
    function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min((t - t0) / 1200, 1);
      el.textContent = String(Math.round(start + (end - start) * p));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { io.observe(c); });
  } else {
    counters.forEach(run);
  }

  /* tabs */
  document.querySelectorAll("[data-tabs]").forEach(function (group) {
    var tabs = group.querySelectorAll('[role="tab"]');
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) {
          var sel = t === tab;
          t.setAttribute("aria-selected", sel ? "true" : "false");
          var panel = document.getElementById(t.getAttribute("aria-controls"));
          if (panel) panel.hidden = !sel;
        });
      });
    });
  });

  /* activity filter */
  var fbtns = document.querySelectorAll("[data-filter]");
  var items = document.querySelectorAll(".item[data-cat]");
  fbtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-filter");
      fbtns.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); x.classList.toggle("on", x === b); });
      items.forEach(function (it) {
        it.hidden = !(f === "all" || it.getAttribute("data-cat") === f);
      });
    });
  });

  /* path selector (careers page) */
  var pbtns = document.querySelectorAll("[data-path]");
  var results = document.querySelectorAll(".path-result");
  pbtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var id = b.getAttribute("data-path");
      pbtns.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); x.classList.toggle("on", x === b); });
      results.forEach(function (r) { r.hidden = r.id !== id; });
    });
  });

  /* contact form: open mail app with the message */
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim();
      var level = form.elements.level.value;
      var msg = form.elements.message.value.trim();
      var body = "ชื่อ: " + name + "\nระดับที่สนใจ: " + level + "\n\n" + msg;
      window.location.href = "mailto:btad.voc@btad.ac.th?subject=" +
        encodeURIComponent("สอบถามข้อมูลการสมัครเรียน") + "&body=" + encodeURIComponent(body);
    });
  }
})();
