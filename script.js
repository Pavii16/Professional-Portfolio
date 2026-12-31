// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Contact form
// Before publishing: replace FORMSPREE_ENDPOINT with your own Formspree endpoint.
// Formspree forwards submissions to the email address you verify in your Formspree account.
const FORM_ENDPOINT = "https://formspree.io/f/xnpvwpzp";
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitButton = contactForm.querySelector('button[type="submit"]');

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  if (FORM_ENDPOINT.includes("REPLACE_WITH_YOUR_FORM_ID")) {
    formStatus.textContent = "Form setup is not complete yet. Follow the Formspree setup steps in README.md.";
    formStatus.className = "form-status error";
    return;
  }

  const originalText = submitButton.innerHTML;
  submitButton.disabled = true;
  submitButton.textContent = "Sending...";
  formStatus.textContent = "";

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      body: new FormData(contactForm),
      headers: { Accept: "application/json" }
    });

    if (response.ok) {
      contactForm.reset();
      formStatus.textContent = "Thank you! Your enquiry has been submitted.";
      formStatus.className = "form-status";
    } else {
      throw new Error("Submission failed");
    }
  } catch (error) {
    formStatus.textContent = "Sorry, we couldn't send your enquiry. Please try again or contact us by email.";
    formStatus.className = "form-status error";
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = originalText;
  }
});
