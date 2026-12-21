(function () {
  "use strict";

  var root = document.documentElement;

  // Theme toggle -------------------------------------------------------------
  var toggle = document.querySelector("[data-theme-toggle]");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch (e) {
        /* storage can be unavailable in private modes — ignore */
      }
    });
  }

  // Table of contents: highlight the section currently being read ------------
  var tocLinks = Array.prototype.slice.call(
    document.querySelectorAll(".toc a[href^='#'], .toc-mobile a[href^='#']")
  );

  if (tocLinks.length) {
    var seen = {};
    var headings = [];

    tocLinks.forEach(function (a) {
      var id = a.getAttribute("href").slice(1);
      if (seen[id]) return;
      var el = document.getElementById(id);
      if (el) {
        seen[id] = true;
        headings.push(el);
      }
    });

    var ticking = false;
    var update = function () {
      ticking = false;
      if (!headings.length) return;

      var current = headings[0];
      for (var i = 0; i < headings.length; i++) {
        if (headings[i].getBoundingClientRect().top <= 112) current = headings[i];
        else break;
      }

      var doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
        current = headings[headings.length - 1];
      }

      tocLinks.forEach(function (a) {
        a.classList.toggle("is-active", a.getAttribute("href") === "#" + current.id);
      });
    };

    var onScroll = function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    // Close the mobile table of contents after choosing a section.
    Array.prototype.forEach.call(document.querySelectorAll(".toc-mobile a"), function (a) {
      a.addEventListener("click", function () {
        var details = a.closest("details");
        if (details) details.open = false;
      });
    });
  }
})();
