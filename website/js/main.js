/*
 * Heartverse landing page behaviour.
 *
 * RELEASE INTEGRATION POINT — when the final exports and hosted demo
 * video are ready, paste the real URLs below and reload. No HTML or
 * CSS changes are needed:
 *
 *   windowsDownloadUrl: "https://…/Heartverse-Windows.zip"
 *   macDownloadUrl:     "https://…/Heartverse-macOS.zip"
 *   videoUrl:           "https://…/heartverse-demo.mp4"   (web-friendly MP4)
 *
 * Until then the download buttons and video play button stay in their
 * honest "coming soon" states instead of linking anywhere wrong.
 */
const SITE_CONFIG = {
  windowsDownloadUrl: "",
  macDownloadUrl: "",
  videoUrl: "",
  videoPosterDateNote: "Hosted streaming is being prepared for final submission — the full recording is preserved by the team. Chapters:",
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
          status.textContent = "Coming soon — the final " + (platform === "windows" ? "Windows" : "macOS") +
            " export is in preparation for submission. Check back soon!";
        }
      });
    }
  });

  /* ---------- Gameplay video facade ---------- */
  var playBtn = document.getElementById("videoPlay");
  var videoCard = document.getElementById("videoCard");
  var videoStatus = document.getElementById("videoStatus");
  if (playBtn && videoCard) {
    if (SITE_CONFIG.videoUrl) {
      playBtn.addEventListener("click", function () {
        var video = document.createElement("video");
        video.src = SITE_CONFIG.videoUrl;
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        video.setAttribute("aria-label", "Heartverse gameplay demonstration video");
        videoCard.querySelectorAll("img, .video-badge, .video-play, .video-status").forEach(function (el) {
          el.remove();
        });
        videoCard.prepend(video);
        video.focus();
      });
    } else {
      playBtn.addEventListener("click", function () {
        if (videoStatus) {
          videoStatus.textContent = "The hosted demo is being prepared for final submission. " +
            "The full 6-minute recording (menu, Oliver conversation, farming, multiplayer, Day 3) " +
            "is preserved by the team — chapter guide on the right.";
        }
      });
    }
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
