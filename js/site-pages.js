const contactForm = document.querySelector("#contact-form");
const contactSuccess = document.querySelector("#contact-success");

if (contactForm instanceof HTMLFormElement && contactSuccess) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    contactForm.classList.add("was-validated");
    contactSuccess.hidden = true;

    if (!contactForm.checkValidity()) {
      contactForm.querySelector(":invalid")?.focus();
      return;
    }

    contactSuccess.hidden = false;
  });
}

document.querySelectorAll(".newsletter-form").forEach((form) => {
  const notice = form.nextElementSibling;

  if (!(form instanceof HTMLFormElement) || !(notice instanceof HTMLElement)) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    notice.hidden = false;
  });
});
