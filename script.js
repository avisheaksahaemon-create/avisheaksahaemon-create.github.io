
/* =================================
   AVISHEAK SAHA EMON - PORTFOLIO
   Interactive JavaScript
================================= */

document.addEventListener("DOMContentLoaded", () => {

    // 1. Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", function (event) {
            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // 2. Highlight active navigation link
    const sections = document.querySelectorAll("main section");
    const navLinks = document.querySelectorAll(".navbar nav a");

    window.addEventListener("scroll", () => {
        let current = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + current
            );
        });
    });

    // 3. Reveal content while scrolling
    const revealElements = document.querySelectorAll(
        ".section, .info-card, .hero-content, .hero-visual"
    );

    const revealStyle = document.createElement("style");

    revealStyle.textContent = `
        .reveal-element {
            opacity: 0;
            transform: translateY(25px);
            transition: opacity 0.7s ease,
                        transform 0.7s ease;
        }

        .reveal-element.visible {
            opacity: 1;
            transform: translateY(0);
        }

        .navbar nav a.active {
            color: #8b7cff;
        }

        @media (prefers-reduced-motion: reduce) {
            .reveal-element {
                opacity: 1;
                transform: none;
                transition: none;
            }
        }
    `;

    document.head.appendChild(revealStyle);

    revealElements.forEach(element => {
        element.classList.add("reveal-element");
    });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

    // 4. Console welcome message
    console.log(
        "Welcome to Avisheak Saha Emon's Portfolio!"
    );

});
