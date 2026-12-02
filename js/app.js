// =================================
// PERSONAL PORTFOLIO APPLICATION
// JavaScript Functionality
// =================================


// 1. PROJECT FILTERING

const filterButtons = document.querySelectorAll(".filter-btn");

const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedFilter = button.dataset.filter;

        // Update active button
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Filter project cards
        projectCards.forEach(card => {

            const category = card.dataset.category;

            const shouldDisplay =
                selectedFilter === "all" ||
                category === selectedFilter;

            card.hidden = !shouldDisplay;

        });

    });

});


// =================================
// 2. CONTACT FORM VALIDATION
// =================================

const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        // Check that all required fields are valid
        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        // Display confirmation message
        formFeedback.textContent =
            "Thank you! Your message has been validated successfully.";

        formFeedback.style.color = "green";

        // Clear the form
        contactForm.reset();
    });
}
