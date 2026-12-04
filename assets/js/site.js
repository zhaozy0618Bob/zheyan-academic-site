(function () {
  var root = document.documentElement;
  var languageButtons = document.querySelectorAll("[data-language-toggle]");
  var themeButtons = document.querySelectorAll("[data-theme-toggle]");
  var navToggle = document.querySelector("[data-nav-toggle]");
  var headerBottom = document.querySelector(".header-bottom");

  function currentLanguage() {
    return root.dataset.lang === "en" ? "en" : "zh";
  }

  function currentTheme() {
    return root.dataset.theme === "dark" ? "dark" : "light";
  }

  function applyLanguage(language) {
    var isEnglish = language === "en";
    root.dataset.lang = isEnglish ? "en" : "zh";
    root.lang = isEnglish ? "en" : "zh-CN";

    document.title = isEnglish ? root.dataset.titleEn : root.dataset.titleZh;
    languageButtons.forEach(function (button) {
      button.textContent = isEnglish ? "中文" : "EN";
      button.setAttribute(
        "aria-label",
        isEnglish ? "Switch to Chinese" : "切换到英文"
      );
    });

    document.querySelectorAll("[data-label-zh][data-label-en]").forEach(function (item) {
      var label = isEnglish ? item.dataset.labelEn : item.dataset.labelZh;
      item.setAttribute("aria-label", label);
      item.setAttribute("data-tooltip", label);
    });

    try {
      localStorage.setItem("site-language", isEnglish ? "en" : "zh");
    } catch (error) {}
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    themeButtons.forEach(function (button) {
      button.innerHTML =
        theme === "dark"
          ? '<span class="icon icon-sun" aria-hidden="true"></span>'
          : '<span class="icon icon-moon" aria-hidden="true"></span>';
      button.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    });
    try {
      localStorage.setItem("site-theme", theme);
    } catch (error) {}
  }

  languageButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyLanguage(currentLanguage() === "en" ? "zh" : "en");
    });
  });

  themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark");
    });
  });

  applyLanguage(currentLanguage());
  applyTheme(currentTheme());

  if (navToggle && headerBottom) {
    navToggle.addEventListener("click", function () {
      var open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!open));
      headerBottom.classList.toggle("is-open", !open);
    });

    headerBottom.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navToggle.setAttribute("aria-expanded", "false");
        headerBottom.classList.remove("is-open");
      });
    });
  }

  document.querySelectorAll("[data-copy]").forEach(function (control) {
    control.addEventListener("click", function () {
      copyText(control.dataset.copy);
    });
  });

  function copyText(value) {
    var done = function () {
      showToast(currentLanguage() === "en" ? "WeChat copied" : "微信号已复制");
    };
    var failed = function () {
      showToast(currentLanguage() === "en" ? "Copy failed" : "复制失败，请手动复制");
    };
    var fallback = function () {
      var input = document.createElement("textarea");
      input.value = value;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.focus();
      input.select();
      try {
        document.execCommand("copy") ? done() : failed();
      } catch (error) {
        failed();
      }
      input.remove();
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(value).then(done).catch(fallback);
    } else {
      fallback();
    }
  }

  function showToast(message) {
    var toast = document.querySelector(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toast.hideTimer);
    toast.hideTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 1700);
  }

  var revealItems = document.querySelectorAll(".reveal");
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -35px 0px" }
    );
    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  }

  var timeline = document.querySelector(".timeline");
  var timelineProgress = document.querySelector(".timeline-progress");
  if (timeline && timelineProgress) {
    var updateTimeline = function () {
      var rect = timeline.getBoundingClientRect();
      var visibleTop = window.innerHeight * 0.76;
      var amount = Math.min(
        1,
        Math.max(0, (visibleTop - rect.top) / timeline.offsetHeight)
      );
      timelineProgress.style.height = amount * 100 + "%";
    };
    updateTimeline();
    window.addEventListener("scroll", updateTimeline, { passive: true });
    window.addEventListener("resize", updateTimeline);
  }

  document.querySelectorAll("[data-year]").forEach(function (item) {
    item.textContent = new Date().getFullYear();
  });
})();
