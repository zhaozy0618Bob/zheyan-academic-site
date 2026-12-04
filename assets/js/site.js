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

  function makeContactModal() {
    var modal = document.createElement("div");
    modal.className = "contact-modal";
    modal.id = "contactModal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML =
      '<div class="contact-dialog">' +
        '<div class="contact-dialog__head">' +
          '<h2 id="contactDialogTitle"></h2>' +
          '<button class="dialog-close" type="button" aria-label="Close">' +
            '<span class="icon icon-close" aria-hidden="true"></span>' +
          '</button>' +
        '</div>' +
        '<div id="contactDialogBody"></div>' +
      '</div>';
    document.body.appendChild(modal);

    modal.addEventListener("click", function (event) {
      if (event.target === modal) closeModal();
    });
    modal.querySelector(".dialog-close").addEventListener("click", closeModal);
    return modal;
  }

  var contactModal = makeContactModal();

  function closeModal() {
    contactModal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function addContactRow(container, type, value) {
    var row = document.createElement("div");
    row.className = "contact-row";

    var text;
    if (type === "email") {
      text = document.createElement("a");
      text.href = "mailto:" + value;
      text.textContent = value;
    } else {
      text = document.createElement("code");
      text.textContent = value;
    }

    var copy = document.createElement("button");
    copy.className = "copy-btn";
    copy.type = "button";
    copy.innerHTML =
      '<span class="icon icon-copy" aria-hidden="true"></span>' +
      "<span>" + (currentLanguage() === "en" ? "Copy" : "复制") + "</span>";
    copy.addEventListener("click", function () {
      copyText(value);
    });

    row.append(text, copy);
    container.appendChild(row);
  }

  function openContact(type) {
    var title = document.getElementById("contactDialogTitle");
    var body = document.getElementById("contactDialogBody");
    body.innerHTML = "";

    if (type === "email") {
      title.textContent = currentLanguage() === "en" ? "Email" : "邮箱";
      addContactRow(body, "email", "zhaozy0618@outlook.com");
      addContactRow(body, "email", "2023315622@stu.ynau.edu.cn");
    } else if (type === "wechat") {
      title.textContent = currentLanguage() === "en" ? "WeChat" : "微信";
      addContactRow(body, "text", "zhaozy0618");
    }

    contactModal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    contactModal.querySelector(".dialog-close").focus();
  }

  document.querySelectorAll("[data-contact]").forEach(function (control) {
    control.addEventListener("click", function () {
      openContact(control.dataset.contact);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && contactModal.classList.contains("is-open")) {
      closeModal();
    }
  });

  function copyText(value) {
    var done = function () {
      showToast(currentLanguage() === "en" ? "Copied" : "已复制");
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
        document.execCommand("copy");
        done();
      } catch (error) {}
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
