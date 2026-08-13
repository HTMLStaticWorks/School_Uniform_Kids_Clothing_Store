/**
 * Main Application Logic
 * Handles themes, RTL toggle, and core interactive components
 */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initDirection();
    initMobileNav();
    initScrollToTop();
});

function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)");
    const currentTheme = localStorage.getItem("theme");

    if (currentTheme == "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
    } else if (currentTheme == "light") {
        document.documentElement.setAttribute("data-theme", "light");
    } else if (prefersDarkScheme.matches) {
        document.documentElement.setAttribute("data-theme", "dark");
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", function(e) {
            e.preventDefault();
            let theme = document.documentElement.getAttribute("data-theme");
            if (theme == "dark") {
                document.documentElement.setAttribute("data-theme", "light");
                localStorage.setItem("theme", "light");
            } else {
                document.documentElement.setAttribute("data-theme", "dark");
                localStorage.setItem("theme", "dark");
            }
        });
    }
}

function initDirection() {
    const rtlToggle = document.getElementById('rtlToggle');
    const currentDir = localStorage.getItem("dir") || "ltr";
    
    document.documentElement.setAttribute("dir", currentDir);
    
    if (rtlToggle) {
        rtlToggle.addEventListener("click", function(e) {
            e.preventDefault();
            let dir = document.documentElement.getAttribute("dir");
            if (dir === "ltr") {
                document.documentElement.setAttribute("dir", "rtl");
                localStorage.setItem("dir", "rtl");
            } else {
                document.documentElement.setAttribute("dir", "ltr");
                localStorage.setItem("dir", "ltr");
            }
        });
    }
}

function initMobileNav() {
    // Basic mobile nav handling for Bootstrap
    const navLinks = document.querySelectorAll('.nav-link');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                    toggle: false
                });
                bsCollapse.hide();
            }
        });
    });
}

function initScrollToTop() {
    const scrollBtn = document.getElementById("scrollTopBtn");
    if (!scrollBtn) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            scrollBtn.classList.add("show");
        } else {
            scrollBtn.classList.remove("show");
        }
    });

    scrollBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
