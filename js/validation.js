
/* =========================================
   THE DETAIL DISTRICT
   Contact Form Validation
   Developer: Tshepo Tleane
   ========================================= */


/* =========================================
   1. INDIVIDUAL VALIDATION FUNCTIONS
   These functions can be tested independently.
   ========================================= */

function validateName(name) {
    return String(name || "").trim().length >= 2;
}


function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(String(email || "").trim());
}


function validateService(service) {
    return String(service || "").trim() !== "";
}


function validateMessage(message) {
    return String(message || "").trim().length >= 10;
}


/* =========================================
   2. VALIDATE ALL FORM DATA
   This function does not manipulate the DOM.
   Jest can test it directly.
   ========================================= */

function getValidationErrors(formData) {

    const name = formData.get("name") || "";
    const email = formData.get("email") || "";
    const service = formData.get("service") || "";
    const message = formData.get("message") || "";

    const errors = {};

    if (!validateName(name)) {
        errors.name = "Please enter at least 2 characters.";
    }

    if (!validateEmail(email)) {
        errors.email = "Please enter a valid email address.";
    }

    if (!validateService(service)) {
        errors.service = "Please select a service.";
    }

    if (!validateMessage(message)) {
        errors.message =
            "Please enter a message of at least 10 characters.";
    }

    return errors;
}


/* =========================================
   3. DISPLAY VALIDATION ERRORS
   ========================================= */

function showError(fieldId, message) {

    const field = document.getElementById(fieldId);

    const error = document.getElementById(
        `${fieldId}-error`
    );

    if (field && error) {
        field.setAttribute("aria-invalid", "true");
        error.textContent = message;
    }
}


/* =========================================
   4. CLEAR VALIDATION ERRORS
   ========================================= */

function clearError(fieldId) {

    const field = document.getElementById(fieldId);

    const error = document.getElementById(
        `${fieldId}-error`
    );

    if (field && error) {
        field.removeAttribute("aria-invalid");
        error.textContent = "";
    }
}


/* =========================================
   5. VALIDATE THE COMPLETE FORM
   ========================================= */

function validateForm(formData) {

    const errors = getValidationErrors(formData);

    const fields = ["name", "email", "service", "message"];

    fields.forEach(fieldId => {

        if (errors[fieldId]) {
            showError(fieldId, errors[fieldId]);
        } else {
            clearError(fieldId);
        }

    });

    return Object.keys(errors).length === 0;
}


/* =========================================
   6. HANDLE CONTACT FORM SUBMISSION
   Only runs when a browser document exists.
   ========================================= */

if (typeof document !== "undefined") {

    const contactForm = document.querySelector("#contact-form");

    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            const formData = new FormData(contactForm);

            const formStatus = document.getElementById("form-status");


            if (!validateForm(formData)) {

                if (formStatus) {
                    formStatus.textContent =
                        "Please correct the highlighted fields.";

                    formStatus.style.color = "#ff8585";
                }

                const firstInvalidField =
                    contactForm.querySelector('[aria-invalid="true"]');

                if (firstInvalidField) {
                    firstInvalidField.focus();
                }

                return;
            }


            if (formStatus) {
                formStatus.textContent =
                    "Your enquiry has passed validation! The demo form is ready for a submission service.";

                formStatus.style.color = "#D7FF3F";
            }

            contactForm.reset();

            ["name", "email", "service", "message"].forEach(clearError);

        });

    }

}


/* =========================================
   7. EXPORT FUNCTIONS FOR JEST
   Browser scripts safely ignore this section.
   ========================================= */

if (typeof module !== "undefined" && module.exports) {

    module.exports = {
        validateName,
        validateEmail,
        validateService,
        validateMessage,
        getValidationErrors,
        validateForm
    };

}
