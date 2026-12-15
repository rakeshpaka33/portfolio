
/* ==================================================
   RAKESH PAKA | PREMIUM PORTFOLIO 2.0
   QA AUTOMATION ENGINEER | SDET
   LIQUID GLASS INTERACTIVE FUNCTIONALITY
================================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    const root = document.documentElement;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const desktop = window.matchMedia(
        "(min-width: 901px)"
    );

    const header = document.querySelector("header");

    const logo = document.querySelector(".navbar .logo");

    const nav = document.querySelector(".navbar .nav-links");

    const themeToggle = document.getElementById("theme-toggle");

    const menuToggle = document.getElementById("menu-toggle");

    const scrollProgress = document.getElementById("scroll-progress");

    const backToTop = document.getElementById("back-to-top");


    /* ==================================================
       01. LUCIDE ICONS
    ================================================== */

    function refreshIcons() {

        if (window.lucide?.createIcons) {

            window.lucide.createIcons();

        }

    }


    /* ==================================================
       02. DARK / LIGHT THEME
    ================================================== */

    let savedTheme = "dark";

    try {

        savedTheme =
            localStorage.getItem("portfolio-theme") || "dark";

    } catch (error) {

        console.warn("Theme storage unavailable.");

    }

    function applyTheme(theme) {

        const isLight = theme === "light";

        root.setAttribute(
            "data-theme",
            isLight ? "light" : "dark"
        );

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

            themeToggle.setAttribute(
                "title",
                isLight
                    ? "Dark mode"
                    : "Light mode"
            );

        }

        const themeColor = document.querySelector(
            'meta[name="theme-color"]'
        );

        if (themeColor) {

            themeColor.setAttribute(
                "content",
                isLight ? "#edf2f8" : "#080e1a"
            );

        }

        refreshIcons();

    }

    applyTheme(savedTheme);

    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            const currentTheme =
                root.getAttribute("data-theme");

            const nextTheme =
                currentTheme === "light"
                    ? "dark"
                    : "light";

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


    /* ==================================================
       03. NAVIGATION REFERENCES
    ================================================== */

    const navigationLinks = nav
        ? Array.from(
            nav.querySelectorAll('a[href^="#"]')
        )
        : [];

    const navigationItems = navigationLinks

        .map(link => {

            const id = link
                .getAttribute("href")
                .substring(1);

            return {

                link,

                id,

                section: document.getElementById(id)

            };

        })

        .filter(item => item.section);

    const sections = navigationItems

        .map(item => item.section)

        .sort((first, second) => {

            if (first === second) return 0;

            return first.compareDocumentPosition(second) &
                Node.DOCUMENT_POSITION_FOLLOWING
                ? -1
                : 1;

        });

    let activeSection = null;

    let navigationLocked = false;

    let navigationTimer = null;

    let navigationTarget = null;


    /* ==================================================
       04. LIQUID GLASS SLIDING INDICATOR
    ================================================== */

    function moveGlass(link) {

        if (!nav) return;

        if (!link || !desktop.matches) {

            nav.classList.remove("glass-ready");

            return;

        }

        const navRect = nav.getBoundingClientRect();

        const linkRect = link.getBoundingClientRect();

        if (!linkRect.width) return;

        const x =
            linkRect.left -
            navRect.left -
            nav.clientLeft;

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

        if (!nav) return;

        const activeLink =
            nav.querySelector("a.active") ||
            navigationLinks[0];

        moveGlass(activeLink);

    }


    /* ==================================================
       05. ACTIVE NAVIGATION STATE
    ================================================== */

    function setActiveNavigation(sectionId) {

        const activeItem = navigationItems.find(
            item => item.id === sectionId
        );

        if (!activeItem) return;

        if (activeSection !== sectionId) {

            activeSection = sectionId;

            navigationLinks.forEach(link => {

                const isActive =
                    link === activeItem.link;

                link.classList.toggle(
                    "active",
                    isActive
                );

                if (isActive) {

                    link.setAttribute(
                        "aria-current",
                        "location"
                    );

                } else {

                    link.removeAttribute(
                        "aria-current"
                    );

                }

            });

        }

        moveGlass(activeItem.link);

    }


    /* ==================================================
       06. DYNAMIC HEADER OFFSET
    ================================================== */

    function getHeaderOffset() {

        return (header ? header.offsetHeight : 80) + 16;

    }

    function updateHeaderOffset() {

        root.style.scrollPaddingTop =
            `${getHeaderOffset()}px`;

    }

    updateHeaderOffset();


    /* ==================================================
       07. MOBILE NAVIGATION
    ================================================== */

    function setMenu(open) {

        if (!menuToggle || !nav) return;

        if (desktop.matches) {

            open = false;

        }

        nav.classList.toggle("open", open);

        menuToggle.setAttribute(
            "aria-expanded",
            String(open)
        );

        menuToggle.setAttribute(
            "aria-label",
            open
                ? "Close navigation"
                : "Open navigation"
        );

        menuToggle.innerHTML = open
            ? '<i data-lucide="x"></i>'
            : '<i data-lucide="menu"></i>';

        refreshIcons();

    }

    if (menuToggle && nav) {

        setMenu(false);

        menuToggle.addEventListener("click", () => {

            const isOpen =
                nav.classList.contains("open");

            setMenu(!isOpen);

        });

        document.addEventListener("click", event => {

            if (
                nav.classList.contains("open") &&
                !nav.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                setMenu(false);

            }

        });

        document.addEventListener("keydown", event => {

            if (
                event.key === "Escape" &&
                nav.classList.contains("open")
            ) {

                setMenu(false);

                menuToggle.focus();

            }

        });

    }


    /* ==================================================
       08. SMOOTH SECTION NAVIGATION
    ================================================== */

    function getSectionPosition(section) {

        const maximumScroll = Math.max(
            0,
            root.scrollHeight - window.innerHeight
        );

        const position =
            section.getBoundingClientRect().top +
            window.scrollY -
            getHeaderOffset();

        return Math.max(
            0,
            Math.min(position, maximumScroll)
        );

    }

    function unlockNavigation() {

        clearTimeout(navigationTimer);

        navigationLocked = false;

        navigationTarget = null;

        scheduleScrollUpdate();

    }

    function navigateToSection(sectionId, updateURL = true) {

        const section =
            document.getElementById(sectionId);

        if (!section) return;

        clearTimeout(navigationTimer);

        navigationLocked = true;

        navigationTarget = sectionId;

        setMenu(false);

        setActiveNavigation(sectionId);

        const targetPosition =
            getSectionPosition(section);

        if (updateURL) {

            const hash = "#" + sectionId;

            if (window.location.hash !== hash) {

                history.pushState(null, "", hash);

            }

        }

        window.scrollTo({

            top: targetPosition,

            behavior: reducedMotion.matches
                ? "instant"
                : "smooth"

        });

        navigationTimer = setTimeout(

            unlockNavigation,

            reducedMotion.matches ? 50 : 1400

        );

        scheduleScrollUpdate();

    }

    navigationItems.forEach(item => {

        item.link.addEventListener("click", event => {

            if (
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey ||
                event.altKey
            ) return;

            event.preventDefault();

            navigateToSection(item.id);

        });

    });


    /* ==================================================
       09. R.P LOGO - HOME & REFRESH
    ================================================== */

    if (logo) {

        logo.setAttribute(
            "aria-label",
            "Rakesh Paka - Return to Home and refresh"
        );

        logo.setAttribute(
            "title",
            "Home"
        );

        logo.addEventListener("click", event => {

            if (
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey ||
                event.altKey
            ) return;

            event.preventDefault();

            setMenu(false);

            setActiveNavigation("home");

            const homeURL = new URL(
                window.location.href
            );

            homeURL.hash = "home";

            history.replaceState(
                null,
                "",
                homeURL.href
            );

            if ("scrollRestoration" in history) {

                history.scrollRestoration = "manual";

            }

            window.scrollTo({

                top: 0,

                behavior: "instant"

            });

            window.location.reload();

        });

    }


    /* ==================================================
       10. BROWSER BACK & FORWARD NAVIGATION
    ================================================== */

    window.addEventListener("popstate", () => {

        const sectionId =
            window.location.hash.substring(1) ||
            "home";

        navigateToSection(sectionId, false);

    });

    window.addEventListener("hashchange", () => {

        const sectionId =
            window.location.hash.substring(1) ||
            "home";

        if (navigationTarget !== sectionId) {

            navigateToSection(sectionId, false);

        }

    });


    /* ==================================================
       11. PROFESSIONAL TYPING ANIMATION
    ================================================== */

    const typingText =
        document.getElementById("typing-text");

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

    let typingTimer = null;

    function typeRole() {

        if (!typingText) return;

        if (reducedMotion.matches) {

            typingText.textContent =
                "QA Automation Engineer | SDET";

            typingText.classList.remove("typing");

            return;

        }

        if (document.hidden) {

            typingTimer = setTimeout(typeRole, 500);

            return;

        }

        const currentRole = roles[roleIndex];

        characterIndex += deleting ? -1 : 1;

        typingText.textContent =
            currentRole.substring(0, characterIndex);

        let speed = deleting ? 30 : 55;

        if (
            !deleting &&
            characterIndex === currentRole.length
        ) {

            deleting = true;

            speed = 2400;

        } else if (
            deleting &&
            characterIndex === 0
        ) {

            deleting = false;

            roleIndex =
                (roleIndex + 1) % roles.length;

            speed = 300;

        }

        typingTimer = setTimeout(typeRole, speed);

    }

    function initialiseTyping() {

        if (!typingText) return;

        clearTimeout(typingTimer);

        typingText.setAttribute(
            "aria-label",
            "QA Automation Engineer and SDET"
        );

        typingText.setAttribute(
            "aria-live",
            "off"
        );

        if (reducedMotion.matches) {

            typingText.textContent =
                "QA Automation Engineer | SDET";

            typingText.classList.remove("typing");

            return;

        }

        roleIndex = 0;

        characterIndex = 0;

        deleting = false;

        typingText.textContent = "";

        typingText.classList.add("typing");

        typeRole();

    }

    initialiseTyping();


    /* ==================================================
       12. ANIMATED CAREER COUNTERS
    ================================================== */

    const counters =
        document.querySelectorAll("[data-count]");

    function animateCounter(counter) {

        if (counter.dataset.animated === "true") return;

        const target = Number(counter.dataset.count);

        const suffix = counter.dataset.suffix || "";

        if (!Number.isFinite(target)) return;

        counter.dataset.animated = "true";

        if (reducedMotion.matches) {

            counter.textContent = target + suffix;

            return;

        }

        const duration = 1400;

        const startTime = performance.now();

        function updateCounter(currentTime) {

            if (reducedMotion.matches) {

                counter.textContent = target + suffix;

                return;

            }

            const progress = Math.min(

                (currentTime - startTime) / duration,

                1

            );

            const easedProgress =
                1 - Math.pow(1 - progress, 3);

            const currentValue =
                Math.round(target * easedProgress);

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

    if (
        "IntersectionObserver" in window &&
        !reducedMotion.matches
    ) {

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

                threshold: 0.25

            }

        );

        counters.forEach(counter => {

            counterObserver.observe(counter);

        });

    } else {

        counters.forEach(animateCounter);

    }


    /* ==================================================
       13. SMOOTH SCROLL REVEAL
    ================================================== */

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

                        entry.target.classList.add(
                            "visible"
                        );

                        observer.unobserve(entry.target);

                    }

                });

            },

            {

                threshold: 0,

                rootMargin: "0px 0px -30px 0px"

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

    document.addEventListener("focusin", event => {

        let element = event.target.closest(".reveal");

        while (element) {

            element.classList.add("visible");

            element = element.parentElement?.closest(
                ".reveal"
            );

        }

    });


    /* ==================================================
       14. SCROLL PROGRESS INDICATOR
    ================================================== */

    function updateScrollProgress() {

        if (!scrollProgress) return;

        const scrollTop = window.scrollY;

        const documentHeight =
            root.scrollHeight - window.innerHeight;

        const progress = documentHeight > 0

            ? (scrollTop / documentHeight) * 100

            : 0;

        scrollProgress.style.width =

            Math.max(

                0,

                Math.min(progress, 100)

            ) + "%";

    }


    /* ==================================================
       15. BACK TO TOP BUTTON
    ================================================== */

    function updateBackToTop() {

        if (!backToTop) return;

        const visible = window.scrollY > 400;

        backToTop.classList.toggle(
            "visible",
            visible
        );

        backToTop.setAttribute(
            "aria-hidden",
            String(!visible)
        );

        backToTop.tabIndex = visible ? 0 : -1;

    }

    if (backToTop) {

        backToTop.addEventListener("click", event => {

            event.preventDefault();

            navigateToSection("home");

            if (logo) {

                logo.focus({

                    preventScroll: true

                });

            }

        });

    }


    /* ==================================================
       16. INTELLIGENT ACTIVE SECTION DETECTION
    ================================================== */

    function updateActiveNavigation() {

        if (!sections.length) return;

        if (navigationLocked && navigationTarget) {

            const target =
                document.getElementById(navigationTarget);

            if (
                target &&
                Math.abs(
                    window.scrollY -
                    getSectionPosition(target)
                ) <= 3
            ) {

                clearTimeout(navigationTimer);

                navigationLocked = false;

                navigationTarget = null;

            }

            return;

        }

        let currentSection = sections[0].id;

        const offset = getHeaderOffset() + 20;

        sections.forEach(section => {

            const position =
                section.getBoundingClientRect().top;

            if (position <= offset) {

                currentSection = section.id;

            }

        });

        const atBottom =

            window.scrollY + window.innerHeight >=

            root.scrollHeight - 5;

        if (
            atBottom &&
            root.scrollHeight > window.innerHeight
        ) {

            currentSection =
                sections[sections.length - 1].id;

        }

        setActiveNavigation(currentSection);

    }


    /* ==================================================
       17. MANUAL SCROLL INTERRUPTION
    ================================================== */

    function cancelNavigationOnInteraction() {

        if (navigationLocked) {

            unlockNavigation();

        }

    }

    window.addEventListener(

        "wheel",

        cancelNavigationOnInteraction,

        { passive: true }

    );

    window.addEventListener(

        "touchstart",

        cancelNavigationOnInteraction,

        { passive: true }

    );

    window.addEventListener("keydown", event => {

        const scrollKeys = [

            "ArrowUp",

            "ArrowDown",

            "PageUp",

            "PageDown",

            "Home",

            "End",

            " "

        ];

        if (scrollKeys.includes(event.key)) {

            cancelNavigationOnInteraction();

        }

    });


    /* ==================================================
       18. OPTIMISED SCROLL HANDLER
    ================================================== */

    let scrollScheduled = false;

    function updateScrollFeatures() {

        updateScrollProgress();

        updateBackToTop();

        updateActiveNavigation();

        scrollScheduled = false;

    }

    function scheduleScrollUpdate() {

        if (scrollScheduled) return;

        scrollScheduled = true;

        requestAnimationFrame(

            updateScrollFeatures

        );

    }

    window.addEventListener(

        "scroll",

        scheduleScrollUpdate,

        { passive: true }

    );


    /* ==================================================
       19. RESPONSIVE LAYOUT HANDLING
    ================================================== */

    function updateLayout() {

        updateHeaderOffset();

        syncGlass();

        scheduleScrollUpdate();

    }

    window.addEventListener(

        "resize",

        updateLayout

    );

    desktop.addEventListener("change", () => {

        setMenu(false);

        updateLayout();

    });

    if ("ResizeObserver" in window && header) {

        const headerObserver = new ResizeObserver(() => {

            updateLayout();

        });

        headerObserver.observe(header);

    }

    if (document.fonts) {

        document.fonts.ready.then(() => {

            updateLayout();

        });

    }


    /* ==================================================
       20. REDUCED MOTION PREFERENCE
    ================================================== */

    reducedMotion.addEventListener("change", () => {

        initialiseTyping();

        if (reducedMotion.matches) {

            revealElements.forEach(element => {

                element.classList.add("visible");

            });

            counters.forEach(counter => {

                const target = Number(
                    counter.dataset.count
                );

                if (Number.isFinite(target)) {

                    counter.textContent =

                        target +

                        (counter.dataset.suffix || "");

                }

            });

        }

        updateLayout();

    });


    /* ==================================================
       21. AUTOMATIC COPYRIGHT YEAR
    ================================================== */

    const yearElement =
        document.getElementById("year");

    if (yearElement) {

        yearElement.textContent =
            new Date().getFullYear();

    }


    /* ==================================================
       22. INITIAL PAGE POSITION
    ================================================== */

    function initialisePagePosition() {

        const initialSection =
            window.location.hash.substring(1);

        updateHeaderOffset();

        if (
            initialSection &&
            document.getElementById(initialSection)
        ) {

            const section = document.getElementById(
                initialSection
            );

            window.scrollTo({

                top: getSectionPosition(section),

                behavior: "instant"

            });

            setActiveNavigation(initialSection);

        } else {

            updateActiveNavigation();

        }

        updateScrollProgress();

        updateBackToTop();

        syncGlass();

    }

    if (document.readyState === "complete") {

        initialisePagePosition();

    } else {

        window.addEventListener(

            "load",

            initialisePagePosition,

            { once: true }

        );

    }


    /* ==================================================
       23. FINAL INITIALISATION
    ================================================== */

    refreshIcons();

    updateScrollFeatures();

    requestAnimationFrame(syncGlass);

    console.log(

        "%c RAKESH PAKA | PORTFOLIO 2.0 ",

        "background:#080e1a;" +

        "color:#38bdf8;" +

        "font-size:18px;" +

        "font-weight:bold;" +

        "padding:12px;" +

        "border-radius:8px;"

    );

    console.log(

        "QA Automation Engineer | SDET"

    );

    console.log(

        "Selenium | Playwright | REST API Automation"

    );

    console.log(

        "Banking & Payments | ISO 20022 | CoP"

    );

    console.log(

        "Liquid Glass UI initialised."

    );

});


/* ==================================================
   END OF PORTFOLIO 2.0 JAVASCRIPT
   DESIGNED BY RAKESH PAKA
================================================== */
