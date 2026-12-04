
/* =========================================
   THE DETAIL DISTRICT
   Main JavaScript
   Developer: Tshepo Tleane
   ========================================= */


/* 1. MOBILE NAVIGATION */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });


    // Close menu after selecting a navigation link

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

            menuToggle.textContent = "☰";

        });

    });

}


/* 2. DARK AND LIGHT MODE */

const themeToggle = document.querySelector(".theme-toggle");

const savedTheme = localStorage.getItem("detailDistrictTheme");

function applyTheme(theme) {

    const isLight = theme === "light";

    document.body.classList.toggle("light-theme", isLight);

    if (themeToggle) {

        themeToggle.textContent = isLight ? "☀" : "◐";

        themeToggle.setAttribute(
            "aria-label",
            isLight ? "Switch to dark mode" : "Switch to light mode"
        );

        themeToggle.setAttribute(
            "aria-pressed",
            String(isLight)
        );

    }

}


// Restore previously selected theme

applyTheme(savedTheme === "light" ? "light" : "dark");


// Change theme when button is clicked

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        const isCurrentlyLight =
            document.body.classList.contains("light-theme");

        const newTheme = isCurrentlyLight ? "dark" : "light";

        applyTheme(newTheme);

        localStorage.setItem("detailDistrictTheme", newTheme);

    });

}
