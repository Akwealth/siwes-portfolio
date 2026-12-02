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
