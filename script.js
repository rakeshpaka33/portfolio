
/* ==========================================
   RAKESH PAKA - PREMIUM PORTFOLIO 2.0
   JAVASCRIPT & INTERACTIVE FUNCTIONALITY
========================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    const root = document.documentElement;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    /* ==========================================
       01. LUCIDE ICONS
    ========================================== */

    function refreshIcons() {

        if (window.lucide) {
            window.lucide.createIcons();
        }

    }

    refreshIcons();

    /* ==========================================
       02. DARK / LIGHT THEME
    ========================================== */

    const themeToggle = document.getElementById("theme-toggle");

    let savedTheme = "dark";

    try {

        savedTheme =
            localStorage.getItem("portfolio-theme") || "dark";

    } catch (error) {

        console.warn("Theme storage unavailable.");

    }

    function applyTheme(theme) {

        root.setAttribute("data-theme", theme);

        const isLight = theme === "light";

        if (themeToggle) {

            themeToggle.innerHTML = isLight
                ? '<i data-lucide="moon"></i>'
                : '<i data-lucide="sun"></i>';

            themeToggle.setAttribute(
                "aria-label",
                isLight
                    ? "Switch to dark mode"
                    : "Switch to light mode"
            );

            themeToggle.setAttribute(
                "aria-pressed",
                String(isLight)
            );

        }

        const themeColor = document.querySelector(
            'meta[name="theme-color"]'
        );

        if (themeColor) {

            themeColor.setAttribute(
                "content",
                isLight ? "#f1f5f9" : "#080e1a"
            );

        }

        refreshIcons();

    }

    applyTheme(savedTheme === "light" ? "light" : "dark");

    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            const currentTheme =
                root.getAttribute("data-theme");

            const nextTheme =
                currentTheme === "light" ? "dark" : "light";

            applyTheme(nextTheme);

            try {

                localStorage.setItem(
                    "portfolio-theme",
                    nextTheme
                );

            } catch (error) {

                console.warn(
                    "Unable to save theme preference."
                );

            }

        });

    }

    /* ==========================================
       03. MOBILE NAVIGATION
    ========================================== */

    const menuToggle = document.getElementById("menu-toggle");

    const navLinks = document.getElementById("nav-links");

    function setMenu(open) {

        if (!menuToggle || !navLinks) return;

        navLinks.classList.toggle("open", open);

        menuToggle.setAttribute(
            "aria-expanded",
            String(open)
        );

        menuToggle.setAttribute(
            "aria-label",
            open ? "Close navigation" : "Open navigation"
        );

        menuToggle.innerHTML = open
            ? '<i data-lucide="x"></i>'
            : '<i data-lucide="menu"></i>';

        refreshIcons();

    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen =
                navLinks.classList.contains("open");

            setMenu(!isOpen);

        });

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                setMenu(false);

            });

        });

        /* Close menu when clicking outside */

        document.addEventListener("click", event => {

            if (
                navLinks.classList.contains("open") &&
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                setMenu(false);

            }

        });

        /* Close menu using Escape key */

        document.addEventListener("keydown", event => {

            if (
                event.key === "Escape" &&
                navLinks.classList.contains("open")
            ) {

                setMenu(false);

                menuToggle.focus();

            }

        });

        /* Reset mobile menu on desktop */

        window.addEventListener("resize", () => {

            if (window.innerWidth > 900) {

                setMenu(false);

            }

        });

    }

    /* ==========================================
       04. PROFESSIONAL TYPING ANIMATION
    ========================================== */

    const typingText = document.getElementById("typing-text");

    const roles = [

        "QA Automation Engineer",

        "Software Development Engineer in Test",

        "Selenium Java Automation Engineer",

        "Playwright TypeScript Engineer",

        "REST API Automation Engineer",

        "Banking & Payments QA Engineer"

    ];

    let roleIndex = 0;

    let characterIndex = 0;

    let deleting = false;

    function typeRole() {

        if (!typingText) return;

        if (reducedMotion.matches) {

            typingText.textContent =
                "QA Automation Engineer | SDET";

            typingText.classList.remove("typing");

            return;

        }

        const currentRole = roles[roleIndex];

        characterIndex += deleting ? -1 : 1;

        typingText.textContent = currentRole.substring(
            0,
            characterIndex
        );

        let speed = deleting ? 35 : 65;

        if (
            !deleting &&
            characterIndex === currentRole.length
        ) {

            deleting = true;

            speed = 2200;

        } else if (
            deleting &&
            characterIndex === 0
        ) {

            deleting = false;

            roleIndex =
                (roleIndex + 1) % roles.length;

            speed = 350;

        }

        setTimeout(typeRole, speed);

    }

    if (typingText && !reducedMotion.matches) {

        typingText.setAttribute(
            "aria-label",
            "QA Automation Engineer and SDET"
        );

        typingText.classList.add("typing");

        typingText.textContent = "";

        typeRole();

    }

    /* ==========================================
       05. ANIMATED CAREER COUNTERS
    ========================================== */

    const counters =
        document.querySelectorAll("[data-count]");

    function animateCounter(counter) {

        const target = Number(counter.dataset.count);

        const suffix = counter.dataset.suffix || "";

        if (!Number.isFinite(target)) return;

        if (reducedMotion.matches) {

            counter.textContent = target + suffix;

            return;

        }

        const duration = 1600;

        const startTime = performance.now();

        function updateCounter(currentTime) {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const easedProgress =
                1 - Math.pow(1 - progress, 3);

            const currentValue = Math.round(
                target * easedProgress
            );

            counter.textContent =
                currentValue + suffix;

            if (progress < 1) {

                requestAnimationFrame(updateCounter);

            } else {

                counter.textContent =
                    target + suffix;

            }

        }

        requestAnimationFrame(updateCounter);

    }

    if ("IntersectionObserver" in window) {

        const counterObserver = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        animateCounter(entry.target);

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.35
            }

        );

        counters.forEach(counter => {

            counterObserver.observe(counter);

        });

    }

    /* ==========================================
       06. SCROLL REVEAL ANIMATIONS
    ========================================== */

    const revealElements =
        document.querySelectorAll(".reveal");

    if (
        "IntersectionObserver" in window &&
        !reducedMotion.matches
    ) {

        const revealObserver = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0,
                rootMargin: "0px 0px -40px 0px"
            }

        );

        revealElements.forEach(element => {

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("visible");

        });

    }

    root.classList.add("js-enabled");

    /* Keep keyboard-focused content visible */

    document.addEventListener("focusin", event => {

        const section =
            event.target.closest(".reveal");

        if (section) {

            section.classList.add("visible");

        }

    });

    /* ==========================================
       07. SCROLL PROGRESS BAR
    ========================================== */

    const scrollProgress = document.getElementById(
        "scroll-progress"
    );

    function updateScrollProgress() {

        if (!scrollProgress) return;

        const scrollTop = window.scrollY;

        const documentHeight =
            root.scrollHeight - window.innerHeight;

        const progress = documentHeight > 0
            ? (scrollTop / documentHeight) * 100
            : 0;

        scrollProgress.style.width =
            Math.max(0, Math.min(progress, 100)) + "%";

    }

    /* ==========================================
       08. BACK TO TOP BUTTON
    ========================================== */

    const backToTop =
        document.getElementById("back-to-top");

    function updateBackToTop() {

        if (!backToTop) return;

        backToTop.classList.toggle(
            "visible",
            window.scrollY > 400
        );

    }

    if (backToTop) {

        backToTop.addEventListener("click", event => {

            event.preventDefault();

            window.scrollTo({

                top: 0,

                behavior: reducedMotion.matches
                    ? "auto"
                    : "smooth"

            });

        });

    }

    /* ==========================================
       09. ACTIVE NAVIGATION HIGHLIGHT
    ========================================== */

    const navigationLinks = document.querySelectorAll(
        '.nav-links a[href^="#"]'
    );

    const sections = Array.from(navigationLinks)

        .map(link => document.getElementById(

            link.getAttribute("href").substring(1)

        ))

        .filter(Boolean);

    function updateActiveNavigation() {

        let currentSection = "home";

        const header = document.querySelector("header");

        const offset =
            (header ? header.offsetHeight : 80) + 80;

        sections.forEach(section => {

            if (
                section.getBoundingClientRect().top <= offset
            ) {

                currentSection = section.id;

            }

        });

        const atBottom =
            window.scrollY + window.innerHeight >=
            root.scrollHeight - 10;

        if (atBottom && sections.length) {

            currentSection =
                sections[sections.length - 1].id;

        }

        navigationLinks.forEach(link => {

            const isActive =
                link.getAttribute("href") ===
                "#" + currentSection;

            link.classList.toggle("active", isActive);

            if (isActive) {

                link.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }

    /* ==========================================
       10. OPTIMISED SCROLL HANDLER
    ========================================== */

    let scrollScheduled = false;

    function updateScrollFeatures() {

        updateScrollProgress();

        updateBackToTop();

        updateActiveNavigation();

        scrollScheduled = false;

    }

    function handleScroll() {

        if (!scrollScheduled) {

            scrollScheduled = true;

            requestAnimationFrame(
                updateScrollFeatures
            );

        }

    }

    window.addEventListener(

        "scroll",

        handleScroll,

        {
            passive: true
        }

    );

    window.addEventListener(
        "resize",
        handleScroll
    );

    window.addEventListener(
        "load",
        handleScroll
    );

    updateScrollFeatures();

    /* ==========================================
       11. AUTOMATIC COPYRIGHT YEAR
    ========================================== */

    const yearElement =
        document.getElementById("year");

    if (yearElement) {

        yearElement.textContent =
            new Date().getFullYear();

    }

    /* ==========================================
       12. FINAL INITIALISATION
    ========================================== */

    refreshIcons();

    console.log(

        "%c RAKESH PAKA | PORTFOLIO 2.0 ",

        "background:#080e1a;" +
        "color:#38bdf8;" +
        "font-size:18px;" +
        "font-weight:bold;" +
        "padding:10px;"

    );

    console.log(

        "QA Automation Engineer | SDET | Banking & Payments"

    );

    console.log(

        "Portfolio initialised successfully."

    );

});

/* ==========================================
   END OF PORTFOLIO JAVASCRIPT
========================================== */

// ==========================================
// LIQUID GLASS NAVIGATION ANIMATION
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const nav = document.querySelector(".navbar .nav-links");

    if (!nav) return;

    const links = Array.from(nav.querySelectorAll("a"));
    const desktop = window.matchMedia("(min-width: 901px)");

    if (!links.length) return;

    function moveGlass(link) {

        if (!link || !desktop.matches) {
            nav.classList.remove("glass-ready");
            return;
        }

        const navRect = nav.getBoundingClientRect();
        const linkRect = link.getBoundingClientRect();

        const x = linkRect.left - navRect.left - nav.clientLeft;

        nav.style.setProperty(
            "--glass-x",
            `${x}px`
        );

        nav.style.setProperty(
            "--glass-width",
            `${linkRect.width}px`
        );

        nav.classList.add("glass-ready");
    }

    function syncGlass() {

        const activeLink =
            nav.querySelector("a.active") || links[0];

        moveGlass(activeLink);
    }

    // Move glass when clicking navigation items

    links.forEach(link => {

        link.addEventListener("click", () => {
            moveGlass(link);
        });

    });

    // Follow existing active section while scrolling

    const observer = new MutationObserver(() => {
        syncGlass();
    });

    links.forEach(link => {

        observer.observe(link, {
            attributes: true,
            attributeFilter: ["class"]
        });

    });

    // Return glass highlight to Home on logo click

    const logo = document.querySelector(".navbar .logo");

    if (logo) {

        logo.addEventListener("click", () => {

            const homeLink =
                nav.querySelector('a[href="#home"]');

            moveGlass(homeLink || links[0]);

        });

    }

    // Maintain alignment when resizing

    window.addEventListener("resize", syncGlass);
    window.addEventListener("load", syncGlass);

    if (document.fonts) {
        document.fonts.ready.then(syncGlass);
    }

    // Initialise glass indicator

    requestAnimationFrame(syncGlass);

});

// END OF LIQUID GLASS NAVIGATION
