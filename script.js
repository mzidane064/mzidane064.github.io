(() => {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  document.addEventListener("DOMContentLoaded", () => {

    /* Header: garis bawah saat halaman di-scroll */
    const header = $("#siteHeader");
    const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* Menu mobile */
    const navToggle = $("#navToggle");
    const navMenu = $("#navMenu");
    if (navToggle && navMenu) {
      navToggle.addEventListener("click", () => {
        const open = navMenu.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(open));
      });
      $$(".nav-link", navMenu).forEach(link =>
        link.addEventListener("click", () => {
          navMenu.classList.remove("open");
          navToggle.setAttribute("aria-expanded", "false");
        })
      );
    }

    /* Mode gelap / terang */
    const themeToggle = $("#themeToggle");
    const themeIcon = $("#themeIcon");
    const applyTheme = theme => {
      const dark = theme === "dark";
      document.documentElement.classList.toggle("dark", dark);
      if (themeIcon) themeIcon.textContent = dark ? "☀" : "☾";
      if (themeToggle) themeToggle.setAttribute("aria-label", dark ? "Gunakan mode terang" : "Gunakan mode gelap");
    };
    let saved = "light";
    try { saved = localStorage.getItem("mz-theme") || "light"; } catch (e) {}
    applyTheme(saved);
    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
        try { localStorage.setItem("mz-theme", next); } catch (e) {}
        applyTheme(next);
      });
    }

    /* Menu aktif sesuai bagian yang sedang dilihat */
    const navLinks = $$(".nav-link");
    const sections = $$("main section[id]");
    if ("IntersectionObserver" in window) {
      const navObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          navLinks.forEach(link =>
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`)
          );
        });
      }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
      sections.forEach(s => navObserver.observe(s));
    }

    /* Animasi muncul (.reveal) */
    const items = $$(".reveal");
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.06 });
      items.forEach(i => revealObserver.observe(i));
    } else {
      items.forEach(i => i.classList.add("visible"));
    }

    /* Lightbox foto kegiatan */
    const lightbox = $("#lightbox");
    const lbImage = $("#lightboxImage");
    const lbCaption = $("#lightboxCaption");
    const closeLightbox = () => {
      if (!lightbox) return;
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };
    $$(".gallery img").forEach(img => {
      img.addEventListener("click", () => {
        if (!lightbox || !lbImage) return;
        lbImage.src = img.src;
        lbImage.alt = img.alt || "";
        if (lbCaption) lbCaption.textContent = img.alt || "";
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      });
    });
    const lbClose = $("#lightboxClose");
    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lightbox) lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });

    /* Tahun di footer */
    const year = $("#currentYear");
    if (year) year.textContent = new Date().getFullYear();

    /* Jika foto gagal dimuat, sembunyikan ikon gambar rusak */
    $$(".gallery img, .avatar").forEach(img =>
      img.addEventListener("error", () => { img.style.visibility = "hidden"; })
    );
  });
})();
