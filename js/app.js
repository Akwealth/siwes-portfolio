"use strict";

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedFilter = button.dataset.filter;

        filterButtons.forEach((filterButton) => {
            const isSelected = filterButton === button;
            filterButton.classList.toggle("active", isSelected);
            filterButton.setAttribute("aria-pressed", String(isSelected));
        });

        projectCards.forEach((card) => {
            card.hidden = selectedFilter !== "all" && card.dataset.category !== selectedFilter;
        });
    });
});

const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

if (contactForm && formFeedback) {
    contactForm.addEventListener("invalid", () => {
        formFeedback.textContent = "Please complete each field with valid information.";
        formFeedback.classList.add("error");
    }, true);

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            formFeedback.textContent = "Please complete each field with valid information.";
            formFeedback.classList.add("error");
            contactForm.reportValidity();
            return;
        }

        formFeedback.textContent = "Your message is ready. This demo form does not send or store submissions yet.";
        formFeedback.classList.remove("error");
        contactForm.reset();
    });

    contactForm.addEventListener("input", () => {
        if (formFeedback.classList.contains("error")) {
            formFeedback.textContent = "";
            formFeedback.classList.remove("error");
        }
    });
}

const themeToggle = document.querySelector(".theme-toggle");

if (themeToggle) {
    const themeLabel = themeToggle.querySelector(".theme-toggle-label");
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    const themePreferenceKey = "akanimo-portfolio-theme";
    const systemThemePreference = window.matchMedia("(prefers-color-scheme: dark)");
    let savedTheme = null;

    try {
        savedTheme = window.localStorage.getItem(themePreferenceKey);
    } catch (error) {
        console.warn("Could not read the saved color theme; using the system preference.", error);
    }

    let hasSavedTheme = savedTheme === "dark" || savedTheme === "light";

    const applyTheme = (theme) => {
        const isDark = theme === "dark";
        const nextTheme = isDark ? "light" : "dark";

        document.documentElement.dataset.theme = theme;
        document.documentElement.style.colorScheme = theme;
        themeToggle.setAttribute("aria-pressed", String(isDark));
        themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
        themeToggle.title = `Switch to ${nextTheme} mode`;
        themeLabel.textContent = `${nextTheme === "dark" ? "Dark" : "Light"} mode`;
        themeColorMeta?.setAttribute("content", isDark ? "#0B1220" : "#F7F8FA");
    };

    applyTheme(hasSavedTheme ? savedTheme : systemThemePreference.matches ? "dark" : "light");

    themeToggle.addEventListener("click", () => {
        const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        hasSavedTheme = true;
        applyTheme(nextTheme);

        try {
            window.localStorage.setItem(themePreferenceKey, nextTheme);
        } catch (error) {
            console.warn("Could not save the color theme preference.", error);
        }
    });

    if (!hasSavedTheme) {
        systemThemePreference.addEventListener("change", (event) => {
            if (!hasSavedTheme) {
                applyTheme(event.matches ? "dark" : "light");
            }
        });
    }
}
