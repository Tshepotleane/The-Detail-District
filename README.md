# THE DETAIL DISTRICT
### Premium Car Wash & Auto Detailing Website

A modern, responsive multi-page website concept for **The Detail District**, a premium car wash and auto detailing business based in Soweto, Gauteng, South Africa.

The website is designed to provide customers with an accessible, user-friendly experience where they can explore detailing services, learn about the business, and submit an enquiry.

> **Project status:** Version 1.0.0 — Deployed 
> **Business details:** This is a fictional business concept. Contact details and service prices are placeholders and must be verified before any real-world launch.

---

## Project Preview

**Live Website:** https://the-detail-district.netlify.app

**GitHub Repository:** https://github.com/Tshepotleane/The-Detail-District

The Detail District uses a premium automotive-inspired visual identity, combining a charcoal background, neon-lime accents, modern typography, and vehicle detailing imagery.

## Features

- **Home page:** Business introduction and featured services.
- **Services page:** Overview of available car wash and detailing services.
- **About page:** Business background and brand information.
- **Contact page:** Customer enquiry form and local weather information.
- **Responsive design:** Layout adapts to mobile, tablet, and desktop screens.
- **Form validation:** JavaScript validates customer input and displays useful error messages.
- **Weather integration:** Uses the Open-Meteo API to retrieve current weather information for the Soweto area.
- **Dark/light theme:** Theme preference is saved in the browser using local storage.
- **Accessible navigation:** Includes a skip link, semantic HTML, and keyboard-friendly navigation.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive layouts |
| JavaScript | Interactivity and validation |
| Open-Meteo API | Weather information |
| Jest | Automated JavaScript testing |
| Git & GitHub | Version control and project hosting |

## Project Structure

```text
The-Detail-District/
│
├── index.html
├── services.html
├── about.html
├── contact.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── main.js
│   ├── validation.js
│   └── api.js
│
├── assets/
│   └── images/
│
├── docs/
│   ├── ux.md
│   ├── content-plan.md
│   ├── content-guide.md
│   └── test-log.md
│
├── tests/
│   └── validation.test.js
│
├── package.json
├── package-lock.json
├── README.md
└── RELEASE_NOTES.md
```

## Getting Started

### Requirements

- Visual Studio Code or another code editor
- Python 3 (for the local development server)
- Node.js and npm (for automated testing)
- A modern web browser

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project folder

```bash
cd The-Detail-District
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run the website locally

Using Python:

```bash
py -m http.server 5500
```

Open this address in your browser:

```text
http://localhost:5500
```

### 5. Run automated tests

```bash
npm test
```

## API Integration

The Contact page uses the **Open-Meteo API** to retrieve current weather information for the Soweto area.

The integration includes:
- A loading state while data is being retrieved.
- Weather information when the request succeeds.
- An error state when the API request fails.

API documentation: https://open-meteo.com/en/docs

## Testing

Automated JavaScript validation tests are written using Jest.

The current test suite contains five tests covering form validation behaviour.

Run the tests with:

```bash
npm test
```

Manual browser, accessibility, and responsive testing should also be completed and recorded in `docs/test-log.md`.

## Important Notes

- This is a demonstration website and does not currently process or store customer enquiries.
- The contact form performs client-side validation only.
- The business contact details and service prices are placeholders.
- The weather feature depends on the availability of the external Open-Meteo API.
- Images and business information should be reviewed before a public business launch.

## Project Documentation

Additional project documentation is available in the `docs/` folder:

- `ux.md` — User persona, website structure, accessibility considerations, and design decisions.
- `content-plan.md` — Website content planning.
- `content-guide.md` — Website maintenance and content update instructions.
- `test-log.md` — Manual and automated testing records.

## Future Improvements

Potential future
## UI/UX Design – Figma Wireframes

The Detail District website was planned using Figma wireframes before implementation.

The wireframes cover four website pages:
- Home
- About
- Services
- Contact

Both desktop and mobile layouts were designed to guide the website's structure, navigation and responsive behaviour.

### Wireframe Files

The exported Figma wireframes are available in:

`assets/wireframes/`

These designs served as the visual blueprint for the website's HTML, CSS and JavaScript implementation.