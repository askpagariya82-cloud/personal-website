// ============================================================
// Mobile nav toggle (keyboard + screen-reader friendly)
// ============================================================
(function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".primary-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.getAttribute("data-open") === "true";
    nav.setAttribute("data-open", String(!isOpen));
    toggle.setAttribute("aria-expanded", String(!isOpen));
  });
})();

// ============================================================
// Accessible contact form validation
// - Errors are associated to fields via aria-describedby
// - aria-invalid toggled per field
// - A polite live region announces the overall result
// ============================================================
(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const status = document.getElementById("form-status");

  const fields = [
    {
      input: document.getElementById("name"),
      error: document.getElementById("name-error"),
      validate: (v) => v.trim().length > 1,
      message: "Please enter your full name.",
    },
    {
      input: document.getElementById("email"),
      error: document.getElementById("email-error"),
      validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
      message: "Please enter a valid email address.",
    },
    {
      input: document.getElementById("message"),
      error: document.getElementById("message-error"),
      validate: (v) => v.trim().length > 9,
      message: "Message should be at least 10 characters.",
    },
  ];

  function validateField(field) {
    const value = field.input.value;
    const isValid = field.validate(value);
    field.input.setAttribute("aria-invalid", String(!isValid));
    field.error.textContent = isValid ? "" : field.message;
    return isValid;
  }

  fields.forEach((field) => {
    field.input.addEventListener("blur", () => validateField(field));
    field.input.addEventListener("input", () => {
      if (field.input.getAttribute("aria-invalid") === "true") {
        validateField(field);
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const results = fields.map(validateField);
    const allValid = results.every(Boolean);

    status.hidden = false;
    if (allValid) {
      status.textContent = "Thanks! Your message looks good and is ready to send.";
      status.style.borderColor = "var(--accent-2)";
      form.reset();
      fields.forEach((f) => f.input.removeAttribute("aria-invalid"));
    } else {
      status.textContent = "Please fix the highlighted fields before sending.";
      status.style.borderColor = "var(--danger)";
      const firstInvalid = fields.find((f, i) => !results[i]);
      if (firstInvalid) firstInvalid.input.focus();
    }
  });
})();