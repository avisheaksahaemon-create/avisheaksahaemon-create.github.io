
// ===================================
// 1. DARK / LIGHT THEME
// ===================================

const body = document.body;
const themeToggle = document.getElementById("theme-toggle");

let savedTheme = localStorage.getItem("portfolio-theme") || "dark";

function applyTheme(theme) {
  body.classList.toggle("light-theme", theme === "light");
  themeToggle.textContent = theme === "light" ? "☾" : "☀";
  localStorage.setItem("portfolio-theme", theme);
}

applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const newTheme = body.classList.contains("light-theme")
    ? "dark"
    : "light";

  applyTheme(newTheme);
});


// ===================================
// 2. SNOWFALL ANIMATION
// ===================================

const canvas = document.getElementById("snow-canvas");
const ctx = canvas.getContext("2d");
const snowToggle = document.getElementById("snow-toggle");

let snowEnabled = true;
let flakes = [];

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;

  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function createSnowflakes() {
  flakes = [];

  for (let i = 0; i < 100; i++) {
    flakes.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: Math.random() * 2.5 + 0.5,
      speed: Math.random() * 1.5 + 0.5,
      wind: Math.random() * 0.7 - 0.35,
      alpha: Math.random() * 0.7 + 0.2
    });
  }
}

function animateSnow() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  if (snowEnabled) {
    const color = body.classList.contains("light-theme")
      ? "70, 91, 130"
      : "225, 235, 255";

    flakes.forEach(flake => {
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);

      ctx.fillStyle = `rgba(${color}, ${flake.alpha})`;
      ctx.fill();

      flake.y += flake.speed;
      flake.x += flake.wind + Math.sin(flake.y * 0.01) * 0.3;

      if (flake.y > window.innerHeight) {
        flake.y = -5;
        flake.x = Math.random() * window.innerWidth;
      }

      if (flake.x > window.innerWidth) flake.x = 0;
      if (flake.x < 0) flake.x = window.innerWidth;
    });
  }

  requestAnimationFrame(animateSnow);
}

snowToggle.addEventListener("click", () => {
  snowEnabled = !snowEnabled;
  snowToggle.textContent = snowEnabled ? "❄" : "✕";
});

resizeCanvas();
createSnowflakes();
animateSnow();

window.addEventListener("resize", () => {
  resizeCanvas();
  createSnowflakes();
});


// ===================================
// 3. MOBILE NAVIGATION
// ===================================

const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");
const navLinks = document.querySelectorAll(".nav a");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
  menuToggle.textContent = nav.classList.contains("open") ? "✕" : "☰";
});

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});


// ===================================
// 4. SCROLL REVEAL ANIMATIONS
// ===================================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealElements.forEach(element => {
  revealObserver.observe(element);
});


// ===================================
// 5. ACTIVE NAVIGATION
// ===================================

const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === "#" + entry.target.id
        );
      });
    }
  });
}, {
  rootMargin: "-25% 0px -60% 0px"
});

sections.forEach(section => {
  sectionObserver.observe(section);
});


// ===================================
// 6. BACK TO TOP BUTTON
// ===================================

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 400);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// ===================================
// 7. AUTOMATIC COPYRIGHT YEAR
// ===================================

document.getElementById("year").textContent =
  new Date().getFullYear();


// ===================================
// 8. IMAGE FALLBACK
// ===================================

const profileImage = document.querySelector(".image-frame img");

profileImage.addEventListener("error", () => {
  profileImage.style.display = "none";
  profileImage.parentElement.style.background =
    "linear-gradient(135deg, #7353df, #078e82)";
});
