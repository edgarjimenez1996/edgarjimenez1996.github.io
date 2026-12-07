/* Interactivity for the CV. The page is fully readable without JavaScript;
   this only adds counters, filters and small comforts. */
(function () {
  "use strict";

  var root = document.documentElement;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  function all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }

  /* ---------- Theme ---------- */
  var themeBtn = document.getElementById("theme-toggle");
  function isDark() {
    var t = root.getAttribute("data-theme");
    if (t) return t === "dark";
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      root.setAttribute("data-theme", next);
      store.set("theme", next);
    });
  }

  /* ---------- Skill filter for case studies ---------- */
  var cases = all(".case");
  var banner = document.getElementById("filter-banner");
  var bannerName = document.getElementById("filter-name");
  var chips = all("button.chip[data-skill]");
  function clearSkillFilter() {
    chips.forEach(function (c) { c.classList.remove("active"); c.setAttribute("aria-pressed", "false"); });
    cases.forEach(function (c) { c.hidden = false; });
    if (banner) banner.hidden = true;
  }
  function filterBySkill(skill, chip) {
    chips.forEach(function (c) { var on = c === chip; c.classList.toggle("active", on); c.setAttribute("aria-pressed", String(on)); });
    var shown = 0;
    cases.forEach(function (c) {
      var tags = (c.getAttribute("data-tags") || "").split(",").map(function (t) { return t.trim(); });
      c.hidden = tags.indexOf(skill) === -1;
      if (!c.hidden) shown++;
    });
    if (banner) { bannerName.textContent = skill + " (" + shown + ")"; banner.hidden = false; }
    document.getElementById("cases").scrollIntoView();
  }
  chips.forEach(function (c) {
    c.setAttribute("aria-pressed", "false");
    c.addEventListener("click", function () {
      if (c.classList.contains("active")) clearSkillFilter(); else filterBySkill(c.getAttribute("data-skill"), c);
    });
  });
  var clearBtn = document.getElementById("filter-clear");
  if (clearBtn) clearBtn.addEventListener("click", clearSkillFilter);

  /* ---------- Project timeline filter ---------- */
  var catBtns = all("[data-cat-btn]");
  function filterTimeline(cat) {
    catBtns.forEach(function (b) {
      var on = b.getAttribute("data-cat-btn") === cat;
      b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on));
    });
    all(".tp").forEach(function (t) { t.hidden = cat !== "all" && t.getAttribute("data-cat") !== cat; });
    all(".tp-year").forEach(function (y) {
      y.classList.toggle("empty", y.querySelectorAll(".tp:not([hidden])").length === 0);
    });
  }
  catBtns.forEach(function (b) {
    b.addEventListener("click", function () { filterTimeline(b.getAttribute("data-cat-btn")); });
  });

  /* ---------- Expand / collapse case studies ---------- */
  function setAll(open) { cases.forEach(function (d) { if (!d.hidden) d.open = open; }); }
  var ea = document.getElementById("expand-all"), ca = document.getElementById("collapse-all");
  if (ea) ea.addEventListener("click", function () { setAll(true); });
  if (ca) ca.addEventListener("click", function () { setAll(false); });

  /* Open a case study when its anchor is targeted (from KPI cards or experience links). */
  function openFromHash() {
    var id = decodeURIComponent(window.location.hash.slice(1));
    var el = id && document.getElementById(id);
    if (el && el.tagName === "DETAILS") {
      if (el.hidden) clearSkillFilter();
      el.open = true;
    }
  }
  window.addEventListener("hashchange", openFromHash);

  /* ---------- Animated counters ---------- */
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function format(n, dec, prefix, suffix) {
    return (prefix || "") + n.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (suffix || "");
  }
  function animate(el) {
    var target = parseFloat(el.getAttribute("data-target"));
    var dec = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var prefix = el.getAttribute("data-prefix") || "", suffix = el.getAttribute("data-suffix") || "";
    if (reduced || isNaN(target)) { el.textContent = format(target, dec, prefix, suffix); return; }
    var start = null, dur = 1100;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = format(target * eased, dec, prefix, suffix);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { animate(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.5 });
    all(".kpi-num[data-target]").forEach(function (n) { io.observe(n); });
  }

  /* ---------- Active section in the nav ---------- */
  var links = all(".nav ul a");
  if ("IntersectionObserver" in window && links.length) {
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && byId[e.target.id]) {
          links.forEach(function (a) { a.classList.remove("active"); });
          byId[e.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(byId).forEach(function (id) { var s = document.getElementById(id); if (s) navIo.observe(s); });
  }

  /* ---------- Init ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
  openFromHash();
  window.addEventListener("beforeprint", function () { setAll(true); });
})();
