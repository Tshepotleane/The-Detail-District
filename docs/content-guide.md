# THE DETAIL DISTRICT
## Website Owner Guide

**Website:** The Detail District – Premium Car Wash & Auto Detailing  
**Developer:** Tshepo Tleane  
**Version:** 1.0.0  
**Location:** Soweto, Gauteng, South Africa

---

## 1. Introduction

Welcome to The Detail District website owner guide.

This document explains how to manage and maintain the website, update business information, change service descriptions and prices, and perform basic website checks.

The website was developed using HTML, CSS and JavaScript.

## 2. Website Pages

The website contains four main pages:

| Page | Purpose |
|---|---|
| Home | Introduces the business and highlights its services |
| Services | Displays available vehicle cleaning and detailing services |
| About | Explains the business and its values |
| Contact | Provides contact information, an enquiry form and weather information |

## 3. Updating Business Information

To update business information:

1. Open the project folder in Visual Studio Code.
2. Locate the relevant HTML file.
3. Find the section containing the information.
4. Update the text carefully.
5. Save the file.
6. Refresh the website in your browser.

For example, contact information is maintained in `contact.html`.

**Important:** Replace all fictional contact details with verified business information before launching the website publicly.

## 4. Updating Services and Prices

To update a service:

1. Open `services.html`.
2. Locate the relevant service card.
3. Update the service name or description.
4. Change the displayed price if necessary.
5. Save and refresh the page.

All prices currently displayed are indicative placeholders and must be confirmed by the business owner.

## 5. Updating Website Images

Website images are stored in:

`assets/images/`

To replace an image:

1. Add the new image to the images folder.
2. Open the relevant HTML or CSS file.
3. Update the image path.
4. Provide meaningful alternative text for informative images.
5. Save and test the page.

Use appropriately sized, optimised images to maintain website performance.

## 6. Website Theme

The website supports dark and light display modes.

Visitors can use the theme toggle button in the navigation bar.

The selected theme is saved in the browser using local storage.

## 7. Contact Form

The contact form includes validation for:

- Full name
- Email address
- Selected service
- Enquiry message

The current form is a front-end demonstration. It validates the information and displays a confirmation message but does not send or store enquiries.

A backend or form submission service must be connected before the business can receive real enquiries.

## 8. Weather Information

The contact page retrieves weather information using the Open-Meteo public API.

The feature requires an internet connection.

If weather information cannot load, the website should display an understandable error message.

## 9. Website Maintenance

Recommended maintenance activities:

- Review contact information regularly.
- Update service descriptions and prices when necessary.
- Replace outdated images.
- Check navigation links.
- Test the contact form after code changes.
- Check the weather API integration.
- Test the website on mobile and desktop.
- Review accessibility and performance.

## 10. Running the Website Locally

Install Python if it is not already available.

Open the project folder in VS Code and run:

`py -m http.server 5500`

Open the following address in your browser:

`http://localhost:5500`

Keep the terminal running while testing the website.

Press `Ctrl + C` to stop the local server.

## 11. Technical Support

For technical changes, refer to the project source files:

- `index.html`
- `services.html`
- `about.html`
- `contact.html`
- `css/style.css`
- `js/main.js`
- `js/validation.js`
- `js/api.js`

The automated validation tests are located in:

`tests/validation.test.js`

Run the tests using:

`npm test`

## 12. Final Notes

The Detail District website is a demonstration project developed for educational and portfolio purposes.

Before a real business launch, verify all business information, connect a working enquiry submission service and confirm the final service pricing.

---

**Prepared by:** Tshepo Tleane  
**Project Release:** Version 1.0.0