/* ============================================================
   The Manushy Works — script.js
   1. Splash screen (once per session, skippable)
   2. Mobile menu toggle
   3. Scroll reveals (staggered, IntersectionObserver)
   4. "ON AIR" typewriter number
   5. FAQ accordion (one open at a time)
   Everything respects prefers-reduced-motion.
   ============================================================ */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Splash screen ---------- */

  function initSplash() {
    var splash = document.getElementById("splash");
    if (!splash) return;

    var alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem("tmw-splash-seen") === "1";
    } catch (e) {
      /* storage blocked — just show the splash */
    }

    if (alreadySeen) {
      splash.remove();
      return;
    }

    document.documentElement.style.overflow = "hidden";

    var dismissed = false;
    var timer;

    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      clearTimeout(timer);

      try {
        sessionStorage.setItem("tmw-splash-seen", "1");
      } catch (e) {
        /* ignore */
      }

      splash.classList.add("is-leaving");
      document.documentElement.style.overflow = "";

      var wait = reduceMotion ? 0 : 550;
      window.setTimeout(function () {
        splash.remove();
      }, wait);
    }

    splash.addEventListener("click", dismiss);
    document.addEventListener("keydown", function onKey(ev) {
      if (!dismissed && (ev.key === "Escape" || ev.key === "Enter" || ev.key === " ")) {
        dismiss();
      }
      if (dismissed) document.removeEventListener("keydown", onKey);
    });

    timer = window.setTimeout(dismiss, reduceMotion ? 900 : 2800);
  }

  /* ---------- 2. Mobile menu ---------- */

  function initMenu() {
    var toggle = document.querySelector(".menu-toggle");
    var nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.setAttribute("data-open", String(open));
    }

    setOpen(false);

    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      setOpen(open);
    });

    nav.addEventListener("click", function (ev) {
      if (ev.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") setOpen(false);
    });

    document.addEventListener("click", function (ev) {
      if (!nav.contains(ev.target) && !toggle.contains(ev.target)) setOpen(false);
    });
  }

  /* ---------- 3. Scroll reveals ---------- */

  function initReveals() {
    var items = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    if (!items.length) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var delay = Number(el.getAttribute("data-delay") || 0);
          window.setTimeout(function () {
            el.classList.add("is-visible");
          }, delay);
          observer.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    items.forEach(function (el, i) {
      if (!el.hasAttribute("data-delay")) {
        el.setAttribute("data-delay", String((i % 4) * 110));
      }
      observer.observe(el);
    });
  }

  /* ---------- 4. ON AIR typewriter ---------- */

  function initTypewriter() {
    var target = document.querySelector("[data-typewriter]");
    if (!target) return;

    var text = target.getAttribute("data-typewriter") || "";
    var cursor = target.querySelector(".typing-cursor");

    function finish() {
      target.textContent = text;
      if (cursor) {
        cursor.classList.add("is-done");
        target.appendChild(cursor);
      }
    }

    if (reduceMotion || !("IntersectionObserver" in window)) {
      finish();
      return;
    }

    var started = false;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting || started) return;
          started = true;
          observer.disconnect();

          var i = 0;
          (function tick() {
            if (i > text.length) {
              if (cursor) cursor.classList.add("is-done");
              return;
            }
            target.textContent = text.slice(0, i);
            if (cursor) target.appendChild(cursor);
            i += 1;
            window.setTimeout(tick, 65);
          })();
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(target);
  }

  /* ---------- 5. FAQ accordion ---------- */

  function initFaq() {
    var buttons = Array.prototype.slice.call(document.querySelectorAll(".faq-q"));
    if (!buttons.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var panelId = btn.getAttribute("aria-controls");
        var panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;

        var willOpen = btn.getAttribute("aria-expanded") !== "true";

        buttons.forEach(function (other) {
          if (other === btn) return;
          other.setAttribute("aria-expanded", "false");
          var otherPanel = document.getElementById(other.getAttribute("aria-controls"));
          if (otherPanel) otherPanel.hidden = true;
        });

        btn.setAttribute("aria-expanded", String(willOpen));
        panel.hidden = !willOpen;
      });
    });

    buttons.forEach(function (btn, i) {
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      var open = i === 0;
      btn.setAttribute("aria-expanded", String(open));
      if (panel) panel.hidden = !open;
    });
  }

  /* ---------- boot ---------- */

  function boot() {
    initSplash();
    initMenu();
    initReveals();
    initTypewriter();
    initFaq();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
