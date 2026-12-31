# Cybersecurity Portfolio Website

A responsive, single-page portfolio template built with plain HTML, CSS and JavaScript.

## Files
- `index.html` — page content and sections
- `style.css` — visual design, responsive layout and effects
- `script.js` — mobile navigation and contact form submission
- `assets/` — add your profile photo and optional logo images here

## 1. Personalise the website
1. Add your professional photo as `assets/pavithra.jpg` (JPG/PNG is fine; keep the filename or update the path in `index.html`).
2. Replace the LinkedIn URL in `index.html` with your actual profile URL.
3. Replace the placeholder email address and location in the contact section.
4. Update the company description, company statistics and solution list using wording approved by Intime Solutions.
5. Replace partner and client text placeholders with approved logo images. Do not publish customer logos without permission.

## 2. Make the contact form email you
This template uses Formspree. The form will NOT send messages until this is configured.

1. Go to https://formspree.io/ and create a free account.
2. Create a new form and set the destination/recipient email to your company's mailbox.
3. Verify that mailbox when Formspree asks you to.
4. Copy the form endpoint. It looks like `https://formspree.io/f/xxxxxxxx`.
5. Open `script.js` and replace:
   `https://formspree.io/f/REPLACE_WITH_YOUR_FORM_ID`
   with your actual endpoint.
6. Save and test by submitting an enquiry. Check the company inbox and spam folder.

Free-plan limits can change; check Formspree's current plan before relying on it for business enquiries. Add a privacy notice and obtain any internal approval required for collecting personal data.

## 3. Publish free using GitHub Pages
1. Create/sign in to a GitHub account at https://github.com/.
2. Click **New repository**. Name it `portfolio` (or `yourusername.github.io` if you want the root GitHub Pages address). Set it to **Public**.
3. Upload `index.html`, `style.css`, `script.js`, `README.md`, and the `assets` folder. Keep the folder structure intact.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch **main** and folder **/(root)**, then click **Save**.
7. Wait for GitHub Pages to publish. Your site URL will appear in the Pages settings. For a repository named `portfolio`, it is normally `https://YOUR-USERNAME.github.io/portfolio/`.

## 4. Before sharing it with customers
- Test on mobile and desktop.
- Test every navigation link.
- Submit a test contact form and confirm the email arrives.
- Replace all sample content, contact details and logo placeholders.
- Confirm company claims, partner status and customer-logo permissions with Intime Solutions.
- Consider adding a custom domain later; GitHub Pages hosting can remain free, but a custom domain usually costs money.

## Important
The website is a static front-end. Formspree is a third-party form service that receives the form submission and forwards it to your verified email. Do not ask visitors to submit passwords, confidential business information or sensitive security details through this form.
