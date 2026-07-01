# Jones Automation Exercise

This repository contains a Playwright automation exercise for a simple web form hosted at `https://test.netlify.app/`.

## What is included

- `tests/form-automation.spec.js` - the Playwright test that fills out the form, changes the employee count, takes a screenshot, submits the form, and logs a message when the thank-you page is reached.
- `answers for b.txt` - written answers for the UI mock-up review, sample test cases, and the suggested product fix for the most severe issue found.
- `package.json` and `playwright.config.js` - project configuration for running Playwright tests.
- `screenshots/` - folder where the automation saves the screenshot of the completed form.

## How to run it

1. Open a terminal in the project root
2. Install dependencies if needed:
   ```bash
   npm install
   ```
3. Run the Playwright test:
   ```bash
   npx playwright test tests/form-automation.spec.js
   ```

The test will run in the configured browsers and generate a screenshot in the `screenshots/` folder.

## What the test does

- Opens `https://test.netlify.app/`
- Fills in Name, Email, Phone, Company, and Website
- Changes the `Number of Employees` dropdown from `1-10` to `51-500`
- Takes a screenshot before clicking the `Request a call back` button
- Clicks the button and waits for the thank-you page
- Prints a confirmation message to the console

## Notes

- The automation is written with Playwright and uses the existing project configuration.
- If you want to rerun only one browser, use:
  ```bash
  npx playwright test tests/form-automation.spec.js --project=chromium
  ```

