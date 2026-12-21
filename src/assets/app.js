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

  // Email links: copy the address and offer a web-mail fallback --------------
  // `mailto:` only opens something when the device has a default mail app
  // configured. To keep the buttons useful everywhere, clicking an email link
  // also copies the address and shows a small toast with a Gmail compose link.
  var mailLinks = Array.prototype.slice.call(
    document.querySelectorAll('a[href^="mailto:" i]')
  );

  if (mailLinks.length) {
    var isTr = (root.lang || "").toLowerCase().indexOf("tr") === 0;
    var t = isTr
      ? {
          copied: "E-posta adresi kopyalandı: ",
          address: "E-posta adresi: ",
          gmail: "Gmail ile yaz",
          dismiss: "Kapat",
        }
      : {
          copied: "Email address copied: ",
          address: "Email address: ",
          gmail: "Write in Gmail",
          dismiss: "Dismiss",
        };

    var toast = document.createElement("div");
    toast.className = "mail-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.hidden = true;
    document.body.appendChild(toast);

    var hideTimer = null;
    var hideToast = function () {
      toast.hidden = true;
      window.clearTimeout(hideTimer);
    };

    var legacyCopy = function (text) {
      try {
        var field = document.createElement("textarea");
        field.value = text;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.top = "-1000px";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        var ok = document.execCommand("copy");
        field.remove();
        return ok;
      } catch (e) {
        return false;
      }
    };

    var copyText = function (text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text).then(
          function () {
            return true;
          },
          function () {
            return legacyCopy(text);
          }
        );
      }
      return Promise.resolve(legacyCopy(text));
    };

    var showToast = function (address, copied) {
      toast.textContent = "";

      var label = document.createElement("span");
      label.className = "mail-toast__label";
      label.textContent = (copied ? t.copied : t.address) + address;

      var gmail = document.createElement("a");
      gmail.className = "mail-toast__link";
      gmail.href =
        "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(address);
      gmail.target = "_blank";
      gmail.rel = "noopener noreferrer";
      gmail.textContent = t.gmail;

      var close = document.createElement("button");
      close.type = "button";
      close.className = "mail-toast__close";
      close.setAttribute("aria-label", t.dismiss);
      close.textContent = "\u00d7";
      close.addEventListener("click", hideToast);

      toast.appendChild(label);
      toast.appendChild(gmail);
      toast.appendChild(close);
      toast.hidden = false;

      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(hideToast, 9000);
    };

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !toast.hidden) hideToast();
    });

    mailLinks.forEach(function (a) {
      a.addEventListener("click", function () {
        var address = (a.getAttribute("href") || "")
          .replace(/^mailto:/i, "")
          .split("?")[0]
          .trim();
        if (!address || address.indexOf("@") === -1) return;
        // Do not call preventDefault(): if a mail app is configured it still
        // opens as usual, while the toast covers devices where it is not.
        copyText(address).then(function (ok) {
          showToast(address, ok);
        });
      });
    });
  }
})();
