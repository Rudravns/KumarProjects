/**
 * ==========================================================================
 * CNN DEDICATED INTERACTIVE LOGIC (Framework-Free & Highly Optimized)
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {

    // 1. DEDICATED SIDEBAR INTERACTION
    const sidebar = document.getElementById("sidebar");
    const viewProjectsBtn = document.querySelector(".nav-projects-link");
    const closeSidebarBtn = document.querySelector(".closebtn");

    if (sidebar && viewProjectsBtn && closeSidebarBtn) {

        // Open sidebar on direct Click event (optimal pattern for all responsive viewports)
        viewProjectsBtn.addEventListener("click", (e) => {
            e.preventDefault();
            sidebar.classList.add("active");
        });

        // Close sidebar triggers
        closeSidebarBtn.addEventListener("click", (e) => {
            e.preventDefault();
            sidebar.classList.remove("active");
        });

        // Optional outside click guard to dismiss active sidebar drawer safely
        document.addEventListener("click", (e) => {
            if (!sidebar.contains(e.target) && !viewProjectsBtn.contains(e.target) && sidebar.classList.contains("active")) {
                sidebar.classList.remove("active");
            }
        });
    }

    // 2. ELEMENT VIEWPORT REVEAL SCROLL MANAGER
    const revealElements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach((element) => {
        observer.observe(element);
    });

    // 3. SCROLL DEPTH TRANSFORM TRANSLATIONS
    let isScrolling = false;
    window.addEventListener("scroll", () => {
        if (!isScrolling) {
            window.requestAnimationFrame(() => {
                document.querySelectorAll(".reveal.active").forEach((el) => {
                    const rect = el.getBoundingClientRect();
                    const viewportCenter = window.innerHeight / 2;
                    const elementCenter = rect.top + rect.height / 2;
                    const distanceFromCenter = (elementCenter - viewportCenter) / viewportCenter;

                    const intensity = Math.max(0, 1 - Math.abs(distanceFromCenter) * 2);

                    el.style.setProperty("--scroll-scale", 1 + (intensity * 0.02));
                    el.style.setProperty("--scroll-y", `${distanceFromCenter * -10}px`);
                });
                isScrolling = false;
            });
            isScrolling = true;
        }
    });

    // 4. SPOTLIGHT HOVER EFFECTS
    const projectCards = document.querySelectorAll(".card");
    projectCards.forEach((card) => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
        });
    });

    // 5. AMBIENT AMETHYST/CYAN BACKGROUND PARTICLES ENGINE
    const particleContainer = document.getElementById("particles");
    if (particleContainer) {
        const particleCount = 28;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement("div");
            particle.classList.add("particle");

            // Random positioning and velocities
            particle.style.left = `${Math.random() * 100}vw`;
            particle.style.animationDuration = `${6 + Math.random() * 12}s`;
            particle.style.animationDelay = `${Math.random() * 8}s`;

            // Random dynamic scale factors
            const size = `${Math.max(2, Math.random() * 6)}px`;
            particle.style.width = size;
            particle.style.height = size;

            particleContainer.appendChild(particle);
        }
    }
});