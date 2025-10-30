/* ---------------- */
/* Mobile Navigation */
/* ---------------- */
const humToggle = document.querySelector("[data-hum-toggle]");
const nav = document.querySelector("[data-nav]");
const iconOpen = document.querySelector("[data-icon-open]");
const iconClose = document.querySelector("[data-icon-close]");

humToggle.addEventListener("click", () => {
  // Toggle the nav-open class on the body
  document.body.classList.toggle("nav-open");

  // Show/hide the correct icon
  if (document.body.classList.contains("nav-open")) {
    iconOpen.style.display = "none";
    iconClose.style.display = "block";
  } else {
    iconOpen.style.display = "block";
    iconClose.style.display = "none";
  }
});

/* ---------------- */
/* Features Tabs */
/* ---------------- */
const tabsContainer = document.querySelector("[data-tabs]");
if (tabsContainer) {
  const tabLinks = tabsContainer.querySelectorAll("[data-tab-target]");
  const tabPanels = tabsContainer.querySelectorAll(".tab-panel");

  tabLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const targetPanel = document.querySelector(link.dataset.tabTarget);

      // Remove active class from all links and panels
      tabLinks.forEach((l) => l.classList.remove("active"));
      tabPanels.forEach((p) => p.classList.remove("active"));

      // Add active class to the clicked link and its target panel
      link.classList.add("active");
      targetPanel.classList.add("active");
    });
  });
}

/* ---------------- */
/* FAQ Accordion */
/* ---------------- */
const accordion = document.querySelector("[data-accordion]");
if (accordion) {
  const accordionItems = accordion.querySelectorAll(".accordion-item");

  accordionItems.forEach((item) => {
    const question = item.querySelector(".accordion-question");

    question.addEventListener("click", () => {
      // Toggle the active class on the item
      item.classList.toggle("active");
    });
  });
}

/* ---------------- */
/* Contact Form Validation */
/* ---------------- */
const contactForm = document.querySelector("[data-contact-form]");
if (contactForm) {
  const emailInput = contactForm.querySelector("[data-email-input]");
  const inputWrapper = emailInput.closest(".form-input-wrapper");

  // Simple email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  contactForm.addEventListener("submit", (e) => {
    const emailValue = emailInput.value.trim();

    if (emailValue === "" || !emailRegex.test(emailValue)) {
      // Prevent form submission
      e.preventDefault();
      // Show error state
      inputWrapper.classList.add("error");
    } else {
      // Hide error state if it was previously shown
      inputWrapper.classList.remove("error");
      // Allow form to submit (or handle with AJAX, etc.)
      console.log("Form submitted successfully!");
    }
  });

  // Remove error when user starts typing again
  emailInput.addEventListener("input", () => {
    if (inputWrapper.classList.contains("error")) {
      inputWrapper.classList.remove("error");
    }
  });
}
