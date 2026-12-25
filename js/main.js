(function () {
  function qs(selector, root) {
    return (root || document).querySelector(selector) || null;
  }

  function byId(id) {
    return document.getElementById(id) || null;
  }

  const header = qs(".site-header");
  const toggle = qs(".nav-toggle");
  const nav = byId("site-nav");
  const year = byId("year");

  if (year) year.textContent = String(new Date().getFullYear());

  const navUi = toggle && nav ? { toggle: toggle, nav: nav } : null;

  function setNav(open) {
    if (!navUi) return;
    navUi.nav.classList.toggle("is-open", open);
    navUi.toggle.setAttribute("aria-expanded", String(open));
    const label = qs(".visually-hidden", navUi.toggle);
    if (label) label.textContent = open ? "Close menu" : "Open menu";
  }

  function isNavOpen() {
    return !!navUi && navUi.toggle.getAttribute("aria-expanded") === "true";
  }

  if (navUi) {
    const closeNav = function () { setNav(false); };
    toggle.addEventListener("click", function () {
      setNav(!isNavOpen());
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 880) setNav(false);
    });
  }

  const navLinks = nav ? Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]')) : [];

  function resolveSections() {
    return navLinks
      .map(function (link) {
        const href = link.getAttribute("href");
        if (!href || href.length <= 1) return null;
        return document.querySelector(href) || null;
      })
      .filter(Boolean);
  }

  function onScroll() {
    if (header) header.classList.toggle("is-stuck", window.scrollY > 8);
    const marker = window.scrollY + (header ? header.offsetHeight : 0) + 32;
    const sections = resolveSections();
    let current = null;
    sections.forEach(function (section) {
      if (section.offsetTop <= marker) current = section;
    });
    navLinks.forEach(function (link) {
      const active = !!current && current.id && link.getAttribute("href") === "#" + current.id;
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  if (navLinks.length) {
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);
    document.addEventListener("click", function (event) {
      const link = event.target && event.target.closest ? event.target.closest('a[href^="#"]') : null;
      if (link) window.requestAnimationFrame(onScroll);
    });
  }

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01 });
    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("is-in"); });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isNavOpen()) setNav(false);
  });
})();
