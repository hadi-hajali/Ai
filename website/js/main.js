/*
 * Heartverse landing page behaviour.
 *
 * Downloads point at the stable GitHub Release "latest" URLs for
 * Heartverse v1.0.0, so future releases replace the assets in place
 * without website changes (as long as the filenames stay the same).
 * The gameplay demo is a local file referenced directly in the HTML:
 * assets/video/heartverse-gameplay.mp4, poster in assets/img/.
 */
const SITE_CONFIG = {
  windowsDownloadUrl: "https://github.com/Qusai-Nazzal/Farm-game-group-8-/releases/latest/download/Heartverse-Windows.zip",
  macDownloadUrl: "https://github.com/Qusai-Nazzal/Farm-game-group-8-/releases/latest/download/Heartverse-macOS.tar.gz",
};

(function () {
  "use strict";

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Mobile navigation ---------- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("siteNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      var label = toggle.querySelector(".sr-only");
      if (label) label.textContent = open ? "Close navigation menu" : "Open navigation menu";
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("click", function (event) {
      if (nav.classList.contains("open") && !nav.contains(event.target) && !toggle.contains(event.target)) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Downloads (config-driven; upgraded to real anchors when a URL is set) ---------- */
  var downloadUrls = { windows: SITE_CONFIG.windowsDownloadUrl, macos: SITE_CONFIG.macDownloadUrl };
  var downloadDetails = {
    windows: "v1.0.0 ready — ZIP · 80.4 MB",
    macos: "v1.0.0 ready — TAR.GZ · 128 MB",
  };
  document.querySelectorAll("[data-download]").forEach(function (btn) {
    var platform = btn.getAttribute("data-download");
    var status = document.getElementById(btn.getAttribute("aria-describedby"));
    var url = downloadUrls[platform] || "";
    if (url) {
      var link = document.createElement("a");
      link.href = url;
      link.className = btn.className.replace(/\bis-disabled\b/g, "").trim();
      link.setAttribute("data-download", platform);
      if (btn.getAttribute("aria-describedby")) {
        link.setAttribute("aria-describedby", btn.getAttribute("aria-describedby"));
      }
      link.textContent = btn.textContent;
      btn.replaceWith(link);
      if (status) {
        status.textContent = downloadDetails[platform] || "Ready to download.";
        status.classList.add("is-live");
      }
    } else {
      btn.classList.add("is-disabled");
      btn.setAttribute("aria-disabled", "true");
      btn.addEventListener("click", function () {
        if (status) {
          status.textContent = "Built and awaiting publication — the " + (platform === "windows" ? "Windows" : "macOS") +
            " download link will appear here once the release package is uploaded.";
        }
      });
    }
  });

  /* ---------- Checksum copy buttons ---------- */
  document.querySelectorAll("[data-copy]").forEach(function (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var source = document.getElementById(copyBtn.getAttribute("data-copy"));
      var statusEl = document.getElementById(copyBtn.getAttribute("data-status") || "");
      var text = source ? source.textContent.trim() : "";
      var done = function () {
        var original = "Copy";
        copyBtn.textContent = "Copied ✓";
        if (statusEl) statusEl.textContent = "Checksum copied to clipboard.";
        setTimeout(function () { copyBtn.textContent = original; }, 1800);
      };
      var fallback = function () {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "absolute";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
        ta.remove();
        if (ok) done();
        else if (statusEl) statusEl.textContent = "Copy failed — select the checksum text and copy it manually.";
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
    });
  });

  /* ---------- Gallery lightbox (native <dialog>: Esc + focus handling built in) ---------- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxCaption = document.getElementById("lightboxCaption");
  var lightboxClose = document.getElementById("lightboxClose");
  if (lightbox && lightboxImg && typeof lightbox.showModal === "function") {
    document.querySelectorAll(".gallery-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        lightboxImg.src = btn.getAttribute("data-full") || "";
        lightboxImg.alt = btn.querySelector("img") ? btn.querySelector("img").alt : "";
        lightboxCaption.textContent = btn.getAttribute("data-caption") || "";
        lightbox.showModal();
      });
    });
    if (lightboxClose) {
      lightboxClose.addEventListener("click", function () { lightbox.close(); });
    }
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) lightbox.close();
    });
  }

  /* ---------- Reveal on scroll (progressive enhancement) ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
  }
})();
