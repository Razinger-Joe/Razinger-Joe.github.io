"use strict";
(function () {
  var NAV_ITEMS = [
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact", isCta: true }
  ];

  function initScrollReveal() {
    var elements = document.querySelectorAll(".fade-in");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach(function (el) { el.classList.add("visible"); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach(function (el) { observer.observe(el); });
  }

  function initFloatingNav() {
    var hero = document.querySelector(".hero");
    if (!hero || document.querySelector(".floating-nav")) return;

    var nav = document.createElement("nav");
    nav.className = "floating-nav";
    nav.setAttribute("aria-label", "Section navigation");

    var brand = document.createElement("a");
    brand.className = "nav-name";
    brand.href = "#top";
    brand.innerHTML = "Josef <span>Razinger</span>";
    brand.style.textDecoration = "none";

    var linksContainer = document.createElement("div");
    linksContainer.className = "nav-links";

    NAV_ITEMS.forEach(function (item) {
      var link = document.createElement("a");
      link.href = item.href;
      link.textContent = item.label;
      if (item.isCta) link.className = "btn-nav-gold";
      linksContainer.appendChild(link);
    });

    nav.appendChild(brand);
    nav.appendChild(linksContainer);
    document.body.appendChild(nav);

    function onScroll() {
      var triggerPoint = hero.offsetHeight * 0.65;
      if (window.scrollY > triggerPoint) {
        nav.classList.add("visible");
      } else {
        nav.classList.remove("visible");
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initProjectFilters() {
    var filterButtons = document.querySelectorAll("[data-filter]");
    var cards = document.querySelectorAll(".project-card[data-category]");
    if (!filterButtons.length || !cards.length) return;

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-filter") || "all";

        filterButtons.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");

        cards.forEach(function (card) {
          var categories = (card.getAttribute("data-category") || "").split(" ");
          var matches = target === "all" || categories.indexOf(target) !== -1;
          card.style.display = matches ? "flex" : "none";
        });
      });
    });
  }

  function unregisterStaleServiceWorkers() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.getRegistrations().then(function (regs) {
        regs.forEach(function (reg) { reg.unregister(); });
      });
    }
  }

  function initPostBackBar() {
    if (document.querySelector(".hero") || document.querySelector(".post-back-bar")) return;
    var bar = document.createElement("nav");
    bar.className = "post-back-bar";
    bar.setAttribute("aria-label", "Back to portfolio");
    bar.innerHTML = '<a href="/">&larr; Back to Portfolio</a><a href="/#projects">All Projects</a>';
    document.body.prepend(bar);
  }

  document.addEventListener("DOMContentLoaded", function () {
    unregisterStaleServiceWorkers();
    initScrollReveal();
    initFloatingNav();
    initProjectFilters();
    initPostBackBar();
  });
})();
