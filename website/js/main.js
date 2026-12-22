/*
 * Heartverse landing page behaviour.
 *
 * RELEASE INTEGRATION POINT — when the final exports and hosted demo
 * video are ready, paste the real URLs below and reload. No HTML or
 * CSS changes are needed:
 *
 *   windowsDownloadUrl: "https://…/Heartverse-Windows.zip"
 *   macDownloadUrl:     "https://…/Heartverse-macOS.zip"
 *
 * (The gameplay demo is a local file referenced directly in the HTML:
 *  assets/video/heartverse-gameplay.mp4, poster in assets/img/.)
 *
 * Until then the download buttons stay in their honest
 * "built, awaiting publication" states instead of linking anywhere wrong.
 * (The gameplay video is a local file embedded directly in the HTML.)
 */
const SITE_CONFIG = {
  windowsDownloadUrl: "",
  macDownloadUrl: "",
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

  /* ---------- Downloads (config-driven) ---------- */
  var downloadUrls = { windows: SITE_CONFIG.windowsDownloadUrl, macos: SITE_CONFIG.macDownloadUrl };
  document.querySelectorAll("[data-download]").forEach(function (btn) {
    var platform = btn.getAttribute("data-download");
    var status = document.getElementById(btn.getAttribute("aria-describedby"));
    var url = downloadUrls[platform] || "";
    if (url) {
      btn.classList.remove("is-disabled");
      btn.addEventListener("click", function () {
        window.open(url, "_blank", "noopener");
      });
      if (status) {
        status.textContent = "Ready to download.";
        status.classList.add("is-live");
      }
      btn.textContent = platform === "windows" ? "Download for Windows" : "Download for macOS";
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
