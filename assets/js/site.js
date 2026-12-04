(function () {
  var root = document.documentElement;
  var themeButtons = document.querySelectorAll(".theme-toggle");
  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");

  function currentTheme() {
    return root.dataset.theme === "dark" ? "dark" : "light";
  }

  function updateThemeControls() {
    var dark = currentTheme() === "dark";
    themeButtons.forEach(function (button) {
      button.setAttribute("aria-label", "Switch to " + (dark ? "light" : "dark") + " mode");
      button.querySelector(".theme-toggle__label").textContent = dark ? "Light" : "Dark";
      button.setAttribute("aria-pressed", String(dark));
    });
  }

  themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch (error) {}
      updateThemeControls();
    });
  });
  updateThemeControls();

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navToggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      });
    });
  }

  var revealItems = document.querySelectorAll(".reveal");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  }

  var timeline = document.querySelector(".timeline");
  var progress = document.querySelector(".timeline-progress");

  if (timeline && progress) {
    var updateTimeline = function () {
      var rect = timeline.getBoundingClientRect();
      var visibleTop = window.innerHeight * 0.76;
      var travel = timeline.offsetHeight;
      var amount = Math.min(1, Math.max(0, (visibleTop - rect.top) / travel));
      progress.style.height = amount * 100 + "%";
    };

    updateTimeline();
    window.addEventListener("scroll", updateTimeline, { passive: true });
    window.addEventListener("resize", updateTimeline);
  }

  document.querySelectorAll("[data-year]").forEach(function (item) {
    item.textContent = new Date().getFullYear();
  });
})();
