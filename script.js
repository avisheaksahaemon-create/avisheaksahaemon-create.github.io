/* =========================================
   AVISHEAK SAHA EMON — PORTFOLIO JAVASCRIPT
   ========================================= */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // Add one object for every certificate. Image paths are relative to index.html.
  // Example: { title: "Google AI Course", issuer: "Google & Kaggle", date: "Nov 2025", image: "certificates/google-ai.jpg", credentialUrl: "" }
  const certificates = [
    // Add your certificate objects here. There is no two-certificate limit.
  ];

  const $ = (selector, root = document) => root.querySelector(selector);
  const gallery = $("#certificate-gallery");
  const lightbox = $("#certificate-lightbox");
  const lightboxImage = $("#certificate-lightbox-image");
  const lightboxClose = $("#certificate-lightbox-close");
  let lastPreviewTrigger = null;

  function openPreview(src, alt, trigger) {
    if (!lightbox || !lightboxImage || !src) return;
    lastPreviewTrigger = trigger || document.activeElement;
    lightboxImage.src = src;
    lightboxImage.alt = alt || "Full-size certificate preview";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxClose?.focus();
  }

  function closePreview() {
    if (!lightbox?.classList.contains("open")) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    if (lightboxImage) lightboxImage.removeAttribute("src");
    document.body.style.overflow = "";
    if (lastPreviewTrigger?.isConnected) lastPreviewTrigger.focus();
    lastPreviewTrigger = null;
  }

  function renderCertificates() {
    if (!gallery) return;
    gallery.replaceChildren();
    if (!certificates.length) {
      const empty = document.createElement("div");
      empty.className = "certificate-empty";
      empty.textContent = "Your certificates will appear here. Add certificate details to the certificates list in script.js and upload the matching images to the certificates/ folder.";
      gallery.appendChild(empty);
      return;
    }

    certificates.forEach((cert, index) => {
      if (!cert || !cert.image) return;
      const titleText = cert.title || `Certificate ${index + 1}`;
      const card = document.createElement("article");
      card.className = "certificate-card reveal visible";

      const imageButton = document.createElement("button");
      imageButton.className = "certificate-image-button";
      imageButton.type = "button";
      imageButton.setAttribute("aria-label", `Preview ${titleText}`);
      const img = document.createElement("img");
      img.src = cert.image;
      img.alt = `${titleText} certificate`;
      img.loading = "lazy";
      img.onerror = () => {
        const placeholder = document.createElement("div");
        placeholder.className = "certificate-image-placeholder";
        placeholder.textContent = "📄 Image not found";
        imageButton.replaceChildren(placeholder);
        imageButton.disabled = true;
      };
      imageButton.appendChild(img);
      imageButton.addEventListener("click", () => openPreview(cert.image, img.alt, imageButton));

      const info = document.createElement("div");
      info.className = "certificate-info";
      const heading = document.createElement("h3");
      heading.textContent = titleText;
      info.appendChild(heading);
      if (cert.issuer) {
        const issuer = document.createElement("p");
        issuer.textContent = cert.issuer;
        info.appendChild(issuer);
      }
      if (cert.date) {
        const date = document.createElement("small");
        date.textContent = cert.date;
        info.appendChild(date);
      }

      const actions = document.createElement("div");
      actions.className = "certificate-actions";
      const view = document.createElement("button");
      view.type = "button";
      view.textContent = "View Certificate ↗";
      view.addEventListener("click", () => openPreview(cert.image, img.alt, view));
      actions.appendChild(view);
      if (cert.credentialUrl) {
        const verify = document.createElement("a");
        verify.href = cert.credentialUrl;
        verify.target = "_blank";
        verify.rel = "noopener noreferrer";
        verify.textContent = "Verify ↗";
        actions.appendChild(verify);
      }
      info.appendChild(actions);
      card.append(imageButton, info);
      gallery.appendChild(card);
    });
  }

  lightboxClose?.addEventListener("click", closePreview);
  lightbox?.addEventListener("click", event => {
    if (event.target === lightbox) closePreview();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closePreview();
  });
  renderCertificates();

  const body = document.body;
  const themeToggle = $("#theme-toggle");
  const snowToggle = $("#snow-toggle");
  const canvas = $("#snow-canvas");
  const ctx = canvas?.getContext("2d");
  const menuToggle = $("#menu-toggle");
  const nav = $("#nav");
  const navLinks = document.querySelectorAll(".nav a");
  const backToTop = $("#back-to-top");
  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

  // Theme preference: gracefully fall back if browser storage is unavailable.
  let savedTheme = "dark";
  try { savedTheme = localStorage.getItem("portfolio-theme") || "dark"; } catch (_) {}
  function applyTheme(theme) {
    body.classList.toggle("light-theme", theme === "light");
    if (themeToggle) {
      themeToggle.textContent = theme === "light" ? "☾" : "☀";
      themeToggle.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
      themeToggle.setAttribute("aria-pressed", String(theme === "light"));
    }
    try { localStorage.setItem("portfolio-theme", theme); } catch (_) {}
  }
  applyTheme(savedTheme);
  themeToggle?.addEventListener("click", () => {
    applyTheme(body.classList.contains("light-theme") ? "dark" : "light");
  });

  // Animated star field. Stop requesting frames when the effect is disabled.
  let stars = [];
  let starsEnabled = true;
  let animationFrame = null;
  function createStars() {
    if (!canvas || !ctx) return;
    const amount = Math.min(110, Math.floor(window.innerWidth / 12));
    stars = Array.from({ length: amount }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: Math.random() * 1.7 + 0.4,
      speed: Math.random() * 0.35 + 0.08,
      alpha: Math.random() * 0.55 + 0.2
    }));
  }
  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createStars();
  }
  function drawStars() {
    if (!ctx || !canvas || !starsEnabled || reducedMotion) {
      animationFrame = null;
      return;
    }
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    const color = body.classList.contains("light-theme") ? "70,91,130" : "225,235,255";
    stars.forEach(star => {
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${color},${star.alpha})`;
      ctx.fill();
      star.y += star.speed;
      if (star.y > window.innerHeight + 3) {
        star.y = -3;
        star.x = Math.random() * window.innerWidth;
      }
    });
    animationFrame = requestAnimationFrame(drawStars);
  }
  function startStars() {
    if (!animationFrame && starsEnabled && !reducedMotion) animationFrame = requestAnimationFrame(drawStars);
  }
  function stopStars() {
    if (animationFrame) cancelAnimationFrame(animationFrame);
    animationFrame = null;
    if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  if (canvas && ctx) {
    resizeCanvas();
    startStars();
    window.addEventListener("resize", resizeCanvas, { passive: true });
  }
  snowToggle?.addEventListener("click", () => {
    starsEnabled = !starsEnabled;
    snowToggle.textContent = starsEnabled ? "✦" : "×";
    snowToggle.setAttribute("aria-pressed", String(!starsEnabled));
    if (starsEnabled) startStars(); else stopStars();
  });

  // Mobile navigation with outside-click and Escape support.
  function closeMenu() {
    nav?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    if (menuToggle) {
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-label", "Open navigation");
    }
  }
  menuToggle?.addEventListener("click", () => {
    if (!nav) return;
    const open = !nav.classList.contains("open");
    nav.classList.toggle("open", open);
    menuToggle.textContent = open ? "×" : "☰";
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  navLinks.forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("click", event => {
    if (nav?.classList.contains("open") && !nav.contains(event.target) && !menuToggle?.contains(event.target)) closeMenu();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  // Scroll reveal.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // Highlight the navigation link for the section currently in view.
  const pageSections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: "-25% 0px -60% 0px" });
    pageSections.forEach(section => sectionObserver.observe(section));
  }

  // Animated statistics, with reduced-motion support.
  const counters = document.querySelectorAll(".counter");
  function animateCounter(counter) {
    const target = Number(counter.dataset.target || 0);
    if (reducedMotion) {
      counter.textContent = target.toLocaleString();
      return;
    }
    const duration = 1300;
    const startTime = performance.now();
    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.round(target * eased).toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }
  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(counter => counterObserver.observe(counter));
  } else {
    counters.forEach(animateCounter);
  }

  // Back-to-top button.
  function updateBackToTop() { backToTop?.classList.toggle("show", window.scrollY > 400); }
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();
  backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }));

  // Current year in footer.
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
});
