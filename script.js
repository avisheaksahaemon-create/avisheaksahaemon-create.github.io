/* =========================================
   AVISHEAK SAHA EMON — PORTFOLIO JAVASCRIPT
   ========================================= */
document.addEventListener("DOMContentLoaded", () => {
  // Add as many certificates as you like. Upload each image into the
  // GitHub repository's certificates/ folder, then add one object here.
  const certificates = [
    // Example (uncomment and edit):
    // { title: "Google AI Intensive Course", issuer: "Google & Kaggle", date: "November 2025", image: "certificates/google-ai-certificate.jpg", credentialUrl: "" },
    // { title: "Leadership Program", issuer: "Aspire Institute", date: "April 2026", image: "certificates/leadership-certificate.png", credentialUrl: "" }
  ];

  const gallery = document.getElementById("certificate-gallery");
  const lightbox = document.getElementById("certificate-lightbox");
  const lightboxImage = document.getElementById("certificate-lightbox-image");
  const lightboxClose = document.getElementById("certificate-lightbox-close");

  function openPreview(src, alt) {
    if (!lightbox || !lightboxImage) return;
    lightboxImage.src = src;
    lightboxImage.alt = alt || "Certificate preview";
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
    lightboxClose?.focus();
  }
  function closePreview() {
    lightbox?.classList.remove("open");
    if (lightboxImage) lightboxImage.src = "";
    document.body.style.overflow = "";
  }
  function renderCertificates() {
    if (!gallery) return;
    gallery.innerHTML = "";
    if (!certificates.length) {
      gallery.innerHTML = '<div class="certificate-empty">No certificates added yet. Upload certificate images to the certificates/ folder and add their details to the certificates array in script.js.</div>';
      return;
    }
    certificates.forEach((cert, index) => {
      const card = document.createElement("article");
      card.className = "certificate-card reveal visible";
      const imageButton = document.createElement("button");
      imageButton.className = "certificate-image-button";
      imageButton.type = "button";
      imageButton.setAttribute("aria-label", `Preview ${cert.title || `Certificate ${index + 1}`}`);
      const img = document.createElement("img");
      img.src = cert.image;
      img.alt = `${cert.title || `Certificate ${index + 1}`} certificate`;
      img.loading = "lazy";
      img.onerror = () => { imageButton.innerHTML = '<div class="certificate-image-placeholder">📄</div>'; };
      imageButton.appendChild(img);
      imageButton.addEventListener("click", () => openPreview(cert.image, img.alt));
      const info = document.createElement("div");
      info.className = "certificate-info";
      const title = document.createElement("h3");
      title.textContent = cert.title || `Certificate ${index + 1}`;
      info.appendChild(title);
      if (cert.issuer) { const issuer = document.createElement("p"); issuer.textContent = cert.issuer; info.appendChild(issuer); }
      if (cert.date) { const date = document.createElement("small"); date.textContent = cert.date; info.appendChild(date); }
      const actions = document.createElement("div");
      actions.className = "certificate-actions";
      const view = document.createElement("button");
      view.type = "button"; view.textContent = "View Certificate ↗";
      view.addEventListener("click", () => openPreview(cert.image, img.alt));
      actions.appendChild(view);
      if (cert.credentialUrl) {
        const verify = document.createElement("a");
        verify.href = cert.credentialUrl; verify.target = "_blank"; verify.rel = "noopener noreferrer";
        verify.textContent = "Verify ↗"; actions.appendChild(verify);
      }
      info.appendChild(actions); card.append(imageButton, info); gallery.appendChild(card);
    });
  }
  lightboxClose?.addEventListener("click", closePreview);
  lightbox?.addEventListener("click", event => { if (event.target === lightbox) closePreview(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closePreview(); });
  renderCertificates();

  const body = document.body;
  const themeToggle = document.getElementById("theme-toggle");
  const snowToggle = document.getElementById("snow-toggle");
  const canvas = document.getElementById("snow-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const menuToggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav");
  const navLinks = document.querySelectorAll(".nav a");
  const backToTop = document.getElementById("back-to-top");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Dark / light theme. The preference is stored in this browser.
  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  function applyTheme(theme) {
    body.classList.toggle("light-theme", theme === "light");
    if (themeToggle) {
      themeToggle.textContent = theme === "light" ? "☾" : "☀";
      themeToggle.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
    }
    localStorage.setItem("portfolio-theme", theme);
  }
  applyTheme(savedTheme);
  themeToggle?.addEventListener("click", () => {
    applyTheme(body.classList.contains("light-theme") ? "dark" : "light");
  });

  // Animated star field.
  let stars = [];
  let starsEnabled = true;
  let animationFrame = null;
  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createStars();
  }
  function createStars() {
    const amount = Math.min(110, Math.floor(window.innerWidth / 12));
    stars = Array.from({ length: amount }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: Math.random() * 1.7 + 0.4,
      speed: Math.random() * 0.35 + 0.08,
      alpha: Math.random() * 0.55 + 0.2
    }));
  }
  function drawStars() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    if (starsEnabled && !reducedMotion) {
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
    }
    animationFrame = requestAnimationFrame(drawStars);
  }
  if (canvas && ctx) {
    resizeCanvas();
    if (!reducedMotion) drawStars();
    window.addEventListener("resize", resizeCanvas);
  }
  snowToggle?.addEventListener("click", () => {
    starsEnabled = !starsEnabled;
    snowToggle.textContent = starsEnabled ? "✦" : "×";
    if (!starsEnabled && ctx) ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  });

  // Mobile navigation.
  menuToggle?.addEventListener("click", () => {
    if (!nav) return;
    const isOpen = nav.classList.toggle("open");
    menuToggle.textContent = isOpen ? "×" : "☰";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.forEach(link => link.addEventListener("click", () => {
    nav?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    if (menuToggle) menuToggle.textContent = "☰";
  }));

  // Scroll reveal effects.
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

  // Active navigation item while scrolling.
  const pageSections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
          });
        }
      });
    }, { rootMargin: "-25% 0px -60% 0px" });
    pageSections.forEach(section => sectionObserver.observe(section));
  }

  // Animated statistics. Counts start when the statistics area enters view.
  const counters = document.querySelectorAll(".counter");
  function animateCounter(counter) {
    const target = Number(counter.dataset.target || 0);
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
    counters.forEach(counter => { counter.textContent = counter.dataset.target || "0"; });
  }

  // Back-to-top button.
  function updateBackToTop() {
    backToTop?.classList.toggle("show", window.scrollY > 400);
  }
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();
  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });

  // Automatic footer year.
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
