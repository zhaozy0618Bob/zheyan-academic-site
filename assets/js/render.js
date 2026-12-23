/* 模板渲染器：从 content/site-data.js 读取内容，生成全站结构。
 * 视觉样式全部由 assets/css/site.css 负责；双语切换沿用 lang-zh / lang-en。 */
(function () {
  var data = window.SITE_DATA;
  if (!data) return;

  var root = document.documentElement;
  var lang = root.dataset.lang === "en" ? "en" : "zh";
  var site = data.site;

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function T(value) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    return '<span class="lang-zh">' + esc(value.zh) + '</span><span class="lang-en">' + esc(value.en) + "</span>";
  }

  function plain(value) {
    if (value == null) return "";
    if (typeof value === "string") return esc(value);
    return esc(value[lang] || value.zh || "");
  }

  function icon(name) {
    return '<span class="icon icon-' + esc(name) + '" aria-hidden="true"></span>';
  }

  function button(item) {
    var cls = "button button--" + (item.style || "outline");
    var target = item.external ? ' target="_blank" rel="noopener noreferrer"' : "";
    return (
      '<a class="' + cls + '" href="' + esc(item.href) + '"' + target + ">" +
      T(item.label) + (item.icon ? " " + icon(item.icon) : "") + "</a>"
    );
  }

  function renderHeader() {
    var contacts = site.contactLinks.map(function (item) {
      if (item.copy) {
        return (
          '<button class="icon-btn" type="button" data-copy="' + esc(item.copy) + '"' +
          ' data-label-zh="' + esc(item.label.zh) + '" data-label-en="' + esc(item.label.en) + '">' +
          icon(item.icon) + "</button>"
        );
      }
      var target = item.external ? ' target="_blank" rel="noopener noreferrer"' : "";
      return (
        '<a class="icon-btn" href="' + esc(item.href) + '"' + target +
        ' data-label-zh="' + esc(item.label.zh) + '" data-label-en="' + esc(item.label.en) + '">' +
        icon(item.icon) + "</a>"
      );
    }).join("");

    var nav = site.nav.map(function (item) {
      var current = item.key === pageKey;
      return (
        '<a' + (current ? ' class="is-current" aria-current="page"' : "") + ' href="' + esc(item.href) + '">' +
        T(item.label) + "</a>"
      );
    }).join("");

    return (
      '<header class="site-header">' +
        '<div class="header-shell">' +
          '<div class="header-top">' +
            '<a class="brand" href="index.html">' +
              '<span class="brand-mark" aria-hidden="true">' + esc(site.brand.mark) + "</span>" +
              '<span class="brand-copy"><strong>' + esc(site.brand.name) + "</strong><small>" + T(site.brand.tagline) + "</small></span>" +
            "</a>" +
            '<div class="header-controls">' +
              '<div class="icon-links" aria-label="Contact links">' + contacts + "</div>" +
              '<div class="header-actions-right">' +
                '<button class="language-toggle" type="button" data-language-toggle>EN</button>' +
                '<button class="round-control" type="button" data-theme-toggle aria-label="Switch to dark mode">' + icon("moon") + "</button>" +
              "</div>" +
            "</div>" +
            '<button class="mobile-nav-toggle" type="button" data-nav-toggle aria-expanded="false" aria-controls="site-nav">' +
              icon("menu") + '<span class="sr-only">Menu</span>' +
            "</button>" +
          "</div>" +
          '<div class="header-bottom">' +
            '<nav class="site-nav" id="site-nav" aria-label="Primary">' + nav + "</nav>" +
            '<p class="header-motto">' + T(site.motto) + "</p>" +
          "</div>" +
        "</div>" +
      "</header>"
    );
  }

  function renderFooter() {
    var f = site.footer;
    var explore = site.nav.map(function (item) {
      return '<a href="' + esc(item.href) + '">' + T(item.label) + "</a>";
    }).join("");
    var contacts = f.contacts.map(function (item) {
      if (item.copy) {
        return '<button type="button" data-copy="' + esc(item.copy) + '">' + T(item.text) + "</button>";
      }
      var target = item.external ? ' target="_blank" rel="noopener noreferrer"' : "";
      return '<a href="' + esc(item.href) + '"' + target + ">" + T(item.text) + "</a>";
    }).join("");
    return (
      '<footer class="site-footer">' +
        '<div class="footer-grid">' +
          '<div class="footer-brand"><strong>' + esc(f.brand) + "</strong><p>" + T(f.tagline) + "</p></div>" +
          '<div class="footer-col"><h3>' + T(f.exploreHeading) + "</h3>" + explore + "</div>" +
          '<div class="footer-col"><h3>' + T(f.contactHeading) + "</h3>" + contacts + "</div>" +
        "</div>" +
        '<div class="footer-bottom">' +
          '<span>© <span data-year>2026</span> Zheyan Zhao</span>' +
          "<span>" + T(f.bottom) + "</span>" +
        "</div>" +
      "</footer>"
    );
  }

  function figure(item) {
    return (
      '<figure class="media-figure">' +
        '<img src="' + esc(item.src) + '" alt="' + plain(item.alt) + '" loading="lazy">' +
        (item.caption ? "<figcaption>" + T(item.caption) + "</figcaption>" : "") +
      "</figure>"
    );
  }

  function attachments(list) {
    if (!list || !list.length) return "";
    return (
      '<div class="attachment-list">' +
      list.map(function (item) {
        return (
          '<a href="' + esc(item.href) + '" target="_blank" rel="noopener noreferrer">' +
          (item.kind ? "<strong>" + esc(item.kind) + "</strong> · " : "") + T(item.label) + "</a>"
        );
      }).join("") +
      "</div>"
    );
  }

  function renderIndex(p) {
    var hero = p.introHero;
    var heroActions = hero.actions.map(button).join("");
    var facts = hero.monogram.facts.map(function (item) {
      return "<div><dt>" + T(item.dt) + "</dt><dd>" + T(item.dd) + "</dd></div>";
    }).join("");
    var focus = p.focusSection.cards.map(function (item) {
      return (
        '<article class="focus-card"><span class="index">' + esc(item.index) + "</span>" +
        "<h3>" + T(item.h3) + "</h3><p>" + T(item.p) + "</p></article>"
      );
    }).join("");
    var timeline = p.timelineSection.items.map(function (item) {
      return (
        '<div class="timeline-item' + (item.now ? " timeline-item--now" : "") + '">' +
          '<div class="timeline-dot">' + esc(item.dot) + "</div>" +
          "<div>" +
            '<div class="timeline-head"><h3>' + T(item.h3) + '</h3><span class="timeline-date">' + esc(item.date) + "</span></div>" +
            '<p class="timeline-type">' + T(item.type) + "</p>" +
            "<p>" + T(item.p) + "</p>" +
          "</div>" +
        "</div>"
      );
    }).join("");
    var cards = p.projectSection.cards.map(function (item) {
      return (
        '<article class="project-card reveal">' +
          '<a class="project-cover ' + esc(item.coverClass) + '" href="' + esc(item.href) + '">' +
            '<span class="project-number">' + esc(item.number) + "</span>" +
            '<span class="project-title-mark">' + item.mark + "</span>" +
            '<span class="project-meta">' + T(item.meta) + "</span>" +
          "</a>" +
          '<div class="project-body">' +
            '<div class="tags">' + item.tags.map(function (t) { return "<span>" + T(t) + "</span>"; }).join("") + "</div>" +
            '<h3><a href="' + esc(item.href) + '">' + T(item.h3) + "</a></h3>" +
            "<p>" + T(item.p) + "</p>" +
            '<a class="card-link" href="' + esc(item.href) + '"><span class="lang-zh">阅读项目</span><span class="lang-en">Read project</span> <span class="icon icon-arrow" aria-hidden="true"></span></a>' +
          "</div>" +
        "</article>"
      );
    }).join("");
    var mini = p.notesSection.cards.map(function (item) {
      return (
        '<article class="mini-post"><span class="index">' + esc(item.index) + "</span>" +
        "<h3>" + T(item.h3) + "</h3><p>" + T(item.p) + "</p><span>" + T(item.status) + "</span></article>"
      );
    }).join("");
    var beyondSmall = p.beyondSection.small.map(function (item) {
      return '<article class="beyond-small"><h3>' + T(item.h3) + "</h3><p>" + T(item.p) + "</p></article>";
    }).join("");

    return (
      '<article class="article-wrap">' +
        "<h1>" + T(p.h1) + "</h1>" +
        '<section class="intro-hero reveal">' +
          '<div class="intro-copy">' +
            '<p class="kicker">' + T(hero.kicker) + "</p>" +
            "<h2>" + T(hero.h2) + "</h2>" +
            '<p class="lead">' + T(hero.lead) + "</p>" +
            hero.paragraphs.map(function (x) { return "<p>" + T(x) + "</p>"; }).join("") +
            '<div class="hero-actions">' + heroActions + "</div>" +
          "</div>" +
          '<aside class="monogram-card reveal" aria-label="Profile">' +
            '<div class="monogram-panel">' +
              '<span class="monogram-big" aria-hidden="true">' + esc(hero.monogram.big) + "</span>" +
              '<span class="monogram-caption">' + T(hero.monogram.caption) + "</span>" +
            "</div>" +
            '<dl class="mini-facts">' + facts + "</dl>" +
          "</aside>" +
        "</section>" +
        '<section class="section reveal">' +
          '<div class="section-head"><p class="kicker">' + T(p.focusSection.kicker) + "</p>" +
          "<h2>" + T(p.focusSection.h2) + "</h2></div>" +
          '<div class="focus-grid">' + focus + "</div>" +
        "</section>" +
        '<section class="section reveal">' +
          '<div class="section-head"><p class="kicker">' + T(p.timelineSection.kicker) + "</p>" +
          "<h2>" + T(p.timelineSection.h2) + "</h2>" +
          '<p class="section-intro">' + T(p.timelineSection.intro) + "</p></div>" +
          '<div class="timeline"><div class="timeline-progress" aria-hidden="true"></div>' + timeline + "</div>" +
        "</section>" +
        '<section class="section reveal">' +
          '<div class="section-head"><p class="kicker">' + T(p.projectSection.kicker) + "</p>" +
          "<h2>" + T(p.projectSection.h2) + "</h2>" +
          '<p class="section-intro">' + T(p.projectSection.intro) + "</p></div>" +
          '<div class="project-grid">' + cards + "</div>" +
          '<div class="feature-strip"><p>' + T(p.projectSection.strip.text) + "</p>" +
          button({ href: "projects.html", style: "outline", icon: "arrow", label: p.projectSection.strip.button }) + "</div>" +
        "</section>" +
        '<section class="section reveal">' +
          '<div class="section-head"><p class="kicker">' + T(p.notesSection.kicker) + "</p>" +
          "<h2>" + T(p.notesSection.h2) + "</h2></div>" +
          '<div class="mini-post-grid">' + mini + "</div>" +
          '<div class="feature-strip"><p>' + T(p.notesSection.strip.text) + "</p>" +
          button({ href: "notes.html", style: "outline", icon: "arrow", label: p.notesSection.strip.button }) + "</div>" +
        "</section>" +
        '<section class="section reveal">' +
          '<div class="beyond-grid">' +
            '<article class="beyond-feature">' +
              '<p class="kicker">' + T(p.beyondSection.kicker) + "</p>" +
              "<h2>" + T(p.beyondSection.h2) + "</h2>" +
              "<p>" + T(p.beyondSection.p) + "</p>" +
            "</article>" +
            '<div class="beyond-stack">' + beyondSmall +
              button({ href: "beyond.html", style: "outline", icon: "arrow", label: p.beyondSection.button }) +
            "</div>" +
          "</div>" +
        "</section>" +
      "</article>"
    );
  }

  function renderProjects(p) {
    var entries = p.entries.map(function (e) {
      var blocks = e.blocks.map(function (b) {
        return "<h3>" + T(b.h3) + "</h3><p>" + T(b.p) + "</p>";
      }).join("");
      var aside = e.aside
        ? '<aside class="project-aside"><h3>' + T(e.aside.h3) + "</h3><p>" + T(e.aside.p) + "</p>" +
          '<p class="status">' + T(e.aside.status) + "</p></aside>"
        : "";
      var evidence = "";
      if (e.gallery || e.video || e.attachments) {
        var parts = [];
        if (e.gallery && e.gallery.length) {
          parts.push('<div class="project-gallery">' + e.gallery.map(figure).join("") + "</div>");
        }
        if (e.video) {
          parts.push(
            '<figure class="project-video">' +
              '<video controls preload="metadata" poster="' + esc(e.video.poster) + '">' +
                '<source src="' + esc(e.video.src) + '" type="video/mp4">' +
              "</video>" +
              (e.video.caption ? "<figcaption>" + T(e.video.caption) + "</figcaption>" : "") +
            "</figure>"
          );
        }
        if (e.attachments) parts.push(attachments(e.attachments));
        evidence =
          '<div class="project-evidence">' +
            (e.evidenceHeading ? "<h3>" + T(e.evidenceHeading) + "</h3>" : "") +
            parts.join("") +
          "</div>";
      }
      return (
        '<section class="project-entry reveal" id="' + esc(e.id) + '">' +
          '<div class="project-entry__head">' +
            '<p class="kicker">' + esc(e.number) + " · " + T(e.kicker) + "</p>" +
            "<h2>" + T(e.title) + "</h2>" +
            '<div class="tags">' + e.tags.map(function (t) { return "<span>" + T(t) + "</span>"; }).join("") + "</div>" +
          "</div>" +
          '<div class="project-entry__body"><div>' + blocks + evidence + "</div>" + aside + "</div>" +
        "</section>"
      );
    }).join("");

    return (
      '<article class="article-wrap article-wrap--wide">' +
        "<h1>" + T(p.h1) + "</h1>" +
        '<p class="page-lead reveal">' + T(p.lead) + "</p>" +
        entries +
        '<div class="empty-note reveal"><p>' + T(p.emptyNote) + "</p></div>" +
      "</article>"
    );
  }

  function renderNotes(p) {
    var categories = p.categories.map(function (item) {
      return (
        '<article class="category-card reveal">' +
          '<p class="kicker">' + esc(item.index) + " · " + T(item.kicker) + "</p>" +
          "<h2>" + T(item.h2) + "</h2><p>" + T(item.p) + "</p>" +
        "</article>"
      );
    }).join("");
    var resources = p.resources.items.map(function (item) {
      return (
        '<a href="' + esc(item.href) + '" target="_blank" rel="noopener noreferrer">' +
          "<strong>" + T(item.label) + "</strong><small>" + T(item.meta) + "</small>" +
        "</a>"
      );
    }).join("");
    return (
      '<article class="article-wrap">' +
        "<h1>" + T(p.h1) + "</h1>" +
        '<p class="page-lead reveal">' + T(p.lead) + "</p>" +
        '<section class="category-grid">' + categories + "</section>" +
        '<section class="section reveal">' +
          '<div class="section-head"><p class="kicker">' + T(p.resources.kicker) + "</p>" +
          "<h2>" + T(p.resources.h2) + "</h2></div>" +
          '<div class="resource-list">' + resources + "</div>" +
        "</section>" +
        '<div class="empty-note reveal"><p>' + T(p.emptyNote) + "</p></div>" +
      "</article>"
    );
  }

  function renderCourses(p) {
    var f = p.feature;
    var courseList = f.courseList.map(function (item) {
      return (
        '<article class="course-item"><span class="index">' + esc(item.index) + "</span>" +
        "<div><h3>" + T(item.h3) + "</h3><p>" + T(item.p) + "</p></div></article>"
      );
    }).join("");
    var how = p.howSection.cards.map(function (item) {
      return (
        '<article class="focus-card"><span class="index">' + esc(item.index) + "</span>" +
        "<h3>" + T(item.h3) + "</h3><p>" + T(item.p) + "</p></article>"
      );
    }).join("");
    return (
      '<article class="article-wrap">' +
        "<h1>" + T(p.h1) + "</h1>" +
        '<p class="page-lead reveal">' + T(p.lead) + "</p>" +
        '<section class="course-feature reveal">' +
          '<div class="course-poster"><span>' + T(f.posterText) + "</span></div>" +
          "<div>" +
            '<p class="kicker">' + T(f.kicker) + "</p>" +
            "<h2>" + T(f.h2) + "</h2>" +
            "<p>" + T(f.p) + "</p>" +
            '<div class="course-list">' + courseList + "</div>" +
          "</div>" +
        "</section>" +
        '<section class="section reveal">' +
          '<div class="section-head"><p class="kicker">' + T(p.howSection.kicker) + "</p>" +
          "<h2>" + T(p.howSection.h2) + "</h2></div>" +
          '<div class="focus-grid">' + how + "</div>" +
        "</section>" +
        '<div class="empty-note reveal"><p>' + T(p.emptyNote) + "</p></div>" +
        '<div class="hero-actions">' + button(p.cta) + "</div>" +
      "</article>"
    );
  }

  function renderBeyond(p) {
    var small = p.small.map(function (item) {
      return (
        '<article class="beyond-small reveal">' +
          '<p class="kicker">' + T(item.kicker) + "</p>" +
          "<h3>" + T(item.h3) + "</h3><p>" + T(item.p) + "</p>" +
        "</article>"
      );
    }).join("");
    var photos = p.photoSection.photos.map(figure).join("");
    return (
      '<article class="article-wrap">' +
        "<h1>" + T(p.h1) + "</h1>" +
        '<p class="page-lead reveal">' + T(p.lead) + "</p>" +
        '<section class="beyond-grid">' +
          '<article class="beyond-feature reveal">' +
            '<p class="kicker">' + T(p.feature.kicker) + "</p>" +
            "<h2>" + T(p.feature.h2) + "</h2>" +
            "<p>" + T(p.feature.p) + "</p>" +
          "</article>" +
          '<div class="beyond-stack">' + small + "</div>" +
        "</section>" +
        '<section class="section reveal">' +
          '<div class="section-head"><p class="kicker">' + T(p.photoSection.kicker) + "</p>" +
          "<h2>" + T(p.photoSection.h2) + "</h2>" +
          '<p class="section-intro">' + T(p.photoSection.intro) + "</p></div>" +
          '<div class="photo-gallery">' + photos + "</div>" +
        "</section>" +
        '<section class="section reveal">' +
          '<div class="section-head"><p class="kicker">' + T(p.closing.kicker) + "</p>" +
          "<h2>" + T(p.closing.h2) + "</h2></div>" +
          '<div class="empty-note"><p>' + T(p.closing.emptyNote) + "</p></div>" +
        "</section>" +
      "</article>"
    );
  }

  var renderers = {
    index: renderIndex,
    projects: renderProjects,
    notes: renderNotes,
    courses: renderCourses,
    beyond: renderBeyond
  };

  var pageKey = document.body.dataset.page || "index";
  var page = data.pages[pageKey];
  if (!page || !renderers[pageKey]) return;

  document.title = lang === "en" ? page.titleEn : page.titleZh;
  var desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", page.description);

  var headerSlot = document.getElementById("site-header");
  var mainSlot = document.getElementById("page-content");
  var footerSlot = document.getElementById("site-footer");
  if (headerSlot) headerSlot.innerHTML = renderHeader();
  if (mainSlot) mainSlot.innerHTML = '<main id="main">' + renderers[pageKey](page) + "</main>";
  if (footerSlot) footerSlot.innerHTML = renderFooter();

  /* 正文由脚本生成，需要在渲染完成后补偿带 # 锚点的跳转。 */
  if (window.location.hash) {
    var anchorId = decodeURIComponent(window.location.hash.slice(1));
    var anchor = document.getElementById(anchorId);
    if (anchor) {
      requestAnimationFrame(function () {
        anchor.scrollIntoView({ block: "start" });
      });
    }
  }
})();
