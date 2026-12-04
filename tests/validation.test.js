
/* =========================================
   THE DETAIL DISTRICT
   Automated Form Validation Tests
   Testing framework: Jest
   Developer: Tshepo Tleane
   ========================================= */

const {
    validateName,
    validateEmail,
    validateService,
    validateMessage,
    getValidationErrors
} = require("../js/validation");


/* =========================================
   TEST 1: NAME VALIDATION
   ========================================= */

test("Name validation accepts valid names and rejects short names", () => {

    expect(validateName("Tshepo")).toBe(true);

    expect(validateName("T")).toBe(false);

    expect(validateName("   ")).toBe(false);

});


/* =========================================
   TEST 2: EMAIL VALIDATION
   ========================================= */

test("Email validation accepts valid emails and rejects invalid emails", () => {

    expect(validateEmail("tshepo@example.com")).toBe(true);

    expect(validateEmail("user@gmail.com")).toBe(true);

    expect(validateEmail("invalid-email")).toBe(false);

    expect(validateEmail("user@")).toBe(false);

});


/* =========================================
   TEST 3: SERVICE VALIDATION
   ========================================= */

test("Service validation requires a selected service", () => {

    expect(validateService("Exterior Wash")).toBe(true);

    expect(validateService("Premium Detailing")).toBe(true);

    expect(validateService("")).toBe(false);

    expect(validateService("   ")).toBe(false);

});


/* =========================================
   TEST 4: MESSAGE VALIDATION
   ========================================= */

test("Message validation requires at least 10 characters", () => {

    expect(validateMessage("My car needs cleaning")).toBe(true);

    expect(validateMessage("1234567890")).toBe(true);

    expect(validateMessage("Short")).toBe(false);

    expect(validateMessage("         ")).toBe(false);

});


/* =========================================
   TEST 5: COMPLETE FORM VALIDATION
   ========================================= */

test("Complete form validation identifies missing or invalid fields", () => {

    const validFormData = {
        get: (field) => ({
            name: "Tshepo Tleane",
            email: "tshepo@example.com",
            service: "Full Valet",
            message: "I would like to book a full valet."
        })[field]
    };

    const invalidFormData = {
        get: (field) => ({
            name: "T",
            email: "wrong-email",
            service: "",
            message: "Short"
        })[field]
    };


    // A valid form should have no errors.

    expect(getValidationErrors(validFormData)).toEqual({});

    // An invalid form should identify all four errors.

   expect(getValidationErrors(invalidFormData)).toEqual({

        name: "Please enter at least 2 characters.",

        email: "Please enter a valid email address.",

        service: "Please select a service.",

        message: "Please enter a message of at least 10 characters."

    });

});
