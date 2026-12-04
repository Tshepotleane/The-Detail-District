
# THE DETAIL DISTRICT
## Manual Testing and Quality Assurance Log

**Project:** The Detail District – Premium Car Wash & Auto Detailing  
**Developer:** Tshepo Tleane  
**Location:** Soweto, Gauteng, South Africa  
**Testing Environment:** Google Chrome, Windows Desktop  
**Version:** 1.0.0  
**Testing Type:** Manual and Functional Testing

---

## 1. Testing Objectives

The purpose of this testing process is to verify that the website functions correctly, provides a consistent user experience, supports accessibility requirements and responds appropriately across different screen sizes.

## 2. Manual Test Cases

| ID | Test Scenario | Test Procedure | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC01 | Navigation links | Click each navigation link | Correct page opens | Pending | Not tested |
| TC02 | Mobile navigation | Resize browser and open menu | Menu opens and closes correctly | Pending | Not tested |
| TC03 | Theme toggle | Switch between dark and light mode | Website theme changes | Pending | Not tested |
| TC04 | Theme persistence | Change theme and refresh page | Selected theme remains active | Pending | Not tested |
| TC05 | Empty contact form | Submit without entering details | Validation errors appear | Pending | Not tested |
| TC06 | Invalid email | Enter an invalid email address | Email validation error appears | Pending | Not tested |
| TC07 | Service selection | Submit without selecting a service | Service validation error appears | Pending | Not tested |
| TC08 | Weather API loading | Open contact page | Weather information loads or a clear error appears | Pending | Not tested |
| TC09 | Weather API failure | Test with network unavailable | An understandable error message appears | Pending | Not tested |
| TC10 | Responsive layout | Test different screen widths | Content adapts without horizontal overflow | Pending | Not tested |

## 3. Automated Testing

Automated testing was performed using Jest.

**Test file:** `tests/validation.test.js`

| Test | Description | Result |
|---|---|---|
| 1 | Name validation | PASS |
| 2 | Email validation | PASS |
| 3 | Service validation | PASS |
| 4 | Message validation | PASS |
| 5 | Complete form validation | PASS |

**Automated test summary:**

- Test suites: 1 passed
- Tests: 5 passed
- Snapshots: 0
- Execution time: 0.853 seconds

## 4. Browser Compatibility

The website should be checked using:

- Google Chrome
- Mozilla Firefox
- Mobile browser

Browser testing results will be recorded after verification.

## 5. Responsive Testing

The following viewport sizes will be tested:

- 360px – Small mobile
- 390px – Standard mobile
- 768px – Tablet
- 1024px – Small desktop
- 1440px – Large desktop

## 6. Accessibility Testing

Accessibility checks will include:

- Keyboard navigation
- Visible focus indicators
- Skip-to-content functionality
- Form labels and validation feedback
- Image alternative text
- Appropriate heading structure
- Colour contrast
- Lighthouse accessibility score

## 7. Testing Conclusion

The five automated JavaScript validation tests have passed successfully.

Manual functional testing, browser compatibility checks and accessibility testing remain to be completed and documented.

Further improvements will be recorded before the final release.

---

**Prepared by:** Tshepo Tleane  
**Project:** The Detail District  
**Release:** Version 1.0.0
