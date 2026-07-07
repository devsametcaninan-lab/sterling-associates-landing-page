const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const menuLinks = mobileMenu ? mobileMenu.querySelectorAll("a") : [];
const consultationForm = document.getElementById("consultation-form");
const feedback = document.getElementById("form-feedback");
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isHidden = mobileMenu.classList.toggle("hidden");
    menuToggle.setAttribute("aria-expanded", String(!isHidden));
  });

  menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (!mobileMenu.classList.contains("hidden")) {
        mobileMenu.classList.add("hidden");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  });
}

function markFieldValidity(field) {
  if (field.checkValidity()) {
    field.classList.remove("form-invalid");
  } else {
    field.classList.add("form-invalid");
  }
}

if (consultationForm) {
  const formFields = consultationForm.querySelectorAll("input, select, textarea");

  formFields.forEach((field) => {
    field.addEventListener("input", () => markFieldValidity(field));
    field.addEventListener("blur", () => markFieldValidity(field));
  });

  consultationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let allValid = true;
    formFields.forEach((field) => {
      markFieldValidity(field);
      if (!field.checkValidity()) {
        allValid = false;
      }
    });

    feedback.classList.remove("hidden", "text-red-600", "text-emerald-700");

    if (!allValid) {
      feedback.textContent = "Please complete all required fields correctly before submitting.";
      feedback.classList.add("text-red-600");
      return;
    }

    feedback.textContent =
      "Thank you. Your consultation request has been received. Our legal team will contact you shortly.";
    feedback.classList.add("text-emerald-700");
    consultationForm.reset();
  });
}

if (window.lucide) {
  window.lucide.createIcons();
}
