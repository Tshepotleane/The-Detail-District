# Deployment Checklist

## THE DETAIL DISTRICT — Version 1.0.0

**Candidate:** Tshepo Tleane  
**Programme:** CAPACITI Advanced Digital Skills Academy  
**Project:** The Detail District  
**Planned submission:** 10 December 2026, 16:00

---

## 1. Pre-Deployment Preparation

- [ ] Confirm all four HTML pages exist.
- [ ] Check that all navigation links work.
- [ ] Confirm CSS and JavaScript files load correctly.
- [ ] Check that all images display correctly.
- [ ] Confirm the website works at 360px mobile width.
- [ ] Check tablet and desktop layouts.
- [ ] Check that the mobile navigation works.
- [ ] Check that the dark/light theme works.
- [ ] Confirm the selected theme persists after refreshing.
- [ ] Check contact form validation.
- [ ] Check API loading and error states.
- [ ] Confirm there are no unexpected browser console errors.
- [ ] Confirm there are no broken internal links.

## 2. Automated Testing

- [x] Jest installed and configured.
- [x] Five automated validation tests passing.
- [ ] Run the complete test suite again before submission.
- [ ] Capture a screenshot of the successful test output.

Command:

```bash
npm test
```

## 3. Responsive Testing

Test the website using browser developer tools at these viewport widths:

| Device category | Width | Result |
|---|---:|---|
| Small mobile | 360px | Pending |
| Standard mobile | 390px | Pending |
| Tablet | 768px | Pending |
| Laptop | 1024px | Pending |
| Desktop | 1440px | Pending |

For each width, check:

- No unwanted horizontal scrolling.
- Text remains readable.
- Navigation remains usable.
- Images resize correctly.
- Buttons and forms remain accessible.
- Content does not overlap.

## 4. Browser Compatibility

Test using:

- [ ] Google Chrome
- [ ] Mozilla Firefox
- [ ] Mobile browser

Check navigation, theme switching, form validation and API functionality.

Record actual results in `docs/test-log.md`.

## 5. Accessibility and Performance

Run Google Lighthouse using Chrome DevTools.

Required accessibility target:

**Accessibility score: 90 or higher.**

Check:

- [ ] All images have appropriate alternative text.
- [ ] Form fields have accessible labels.
- [ ] Colour contrast is sufficient.
- [ ] Keyboard navigation works.
- [ ] Skip link works.
- [ ] Heading structure is logical.
- [ ] Focus indicators are visible.
- [ ] No major accessibility issues are reported.

Capture the Lighthouse report as evidence.

## 6. API Verification

The Contact page uses Open-Meteo.

- [ ] Weather data loads successfully.
- [ ] Loading message appears while fetching data.
- [ ] Error message appears if the request fails.
- [ ] Weather information is displayed clearly.
- [ ] Website remains usable if the API is unavailable.

API documentation: https://open-meteo.com/en/docs

## 7. GitHub Preparation

- [ ] Confirm all project files are included.
- [ ] Confirm `README.md` is present.
- [ ] Confirm `RELEASE_NOTES.md` is present.
- [ ] Confirm the `docs` folder is included.
- [ ] Confirm the `tests` folder is included.
- [ ] Check that `node_modules` is excluded from Git.
- [ ] Review the final Git status.
- [ ] Commit the final project changes.
- [ ] Push the project to GitHub.

Suggested commands:

```powershell
git status
git add .
git commit -m "Prepare The Detail District v1.0.0"
git push origin main
```

## 8. Public Deployment

Deployment platform: Netlify or GitHub Pages.

- [ ] Choose the deployment platform.
- [ ] Connect the GitHub repository or upload the project.
- [ ] Deploy the website.
- [ ] Open the public URL.
- [ ] Confirm the home page loads.
- [ ] Test all four pages using the public URL.
- [ ] Check images, CSS and JavaScript on the deployed version.
- [ ] Test the weather API on the deployed version.
- [ ] Test the contact form validation on the deployed version.
- [ ] Capture a screenshot of the deployed website.
- [ ] Record the final public URL.

## 9. Final Submission

- [ ] GitHub repository link included.
- [ ] Public website URL included.
- [ ] README completed.
- [ ] Release notes completed.
- [ ] UX documentation completed.
- [ ] Content plan completed.
- [ ] Content guide completed.
- [ ] SFIA evidence sheet completed.
- [ ] Testing log completed with actual results.
- [ ] Lighthouse report captured.
- [ ] Wireframes and persona evidence included.
- [ ] Owner guide included.
- [ ] Final screenshots organised.

---

## 10. Final Deployment Record

**Hosting platform:** To be confirmed

**GitHub repository:** To be added

**Public website URL:** To be added

**Deployment date:** To be completed

**Release version:** 1.0.0

**Final accessibility score:** To be recorded

**Deployment status:** Pending verification

---

**THE DETAIL DISTRICT**

*Driven by Detail. Defined by Quality.*