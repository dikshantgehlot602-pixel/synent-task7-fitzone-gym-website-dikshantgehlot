/**
 * FitZone - shared behaviour for all pages
 * 1. Mobile navigation
 * 2. Header shadow on scroll
 * 3. Image fallback and footer year
 * 4. Contact form validation (front-end demo only)
 */
(() => {
  "use strict";

  /* 1. Mobile navigation ------------------------------------------------- */
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-menu");

  if (toggle && menu) {
    const setMenu = (open) => {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      toggle.querySelector("i").className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
    };
    const isOpen = () => menu.classList.contains("is-open");

    toggle.addEventListener("click", () => setMenu(!isOpen()));

    // Close when a link is chosen, on outside click, or with Escape
    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("click", (event) => {
      if (isOpen() && !event.target.closest(".site-header")) setMenu(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isOpen()) {
        setMenu(false);
        toggle.focus();
      }
    });

    // Reset when resizing to the desktop layout
    window.matchMedia("(min-width: 821px)").addEventListener("change", () => setMenu(false));
  }

  /* 2. Header shadow ----------------------------------------------------- */
  const header = document.querySelector(".site-header");
  const updateHeader = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  /* 3. Image fallback and footer year ------------------------------------ */
  const useFallback = (img) => {
    img.src = "assets/images/fallback.svg";
  };
  document.querySelectorAll("main img").forEach((img) => {
    // Covers images that failed before this script ran, and later failures
    if (img.complete && img.naturalWidth === 0 && img.loading !== "lazy") useFallback(img);
    else img.addEventListener("error", () => useFallback(img), { once: true });
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* 4. Contact form ------------------------------------------------------ */
  const form = document.getElementById("contact-form");
  if (!form) return;

  const status = document.getElementById("form-status");
  const submitButton = form.querySelector('button[type="submit"]');
  const fields = [...form.querySelectorAll("input, textarea")];

  // JavaScript shows its own messages, using the HTML5 validity rules
  form.noValidate = true;
  submitButton.disabled = false;

  const getError = (field) => {
    const label = field.dataset.label;
    const { validity } = field;

    if (!field.value.trim()) return `Please enter your ${label}.`;
    if (field.type === "email" && (validity.typeMismatch || validity.patternMismatch)) {
      return "Please enter a valid email address, such as name@example.com.";
    }
    if (validity.patternMismatch) return "Use 7–20 digits, spaces, or + ( ) - characters.";

    const min = Number(field.getAttribute("minlength"));
    if (min && field.value.trim().length < min) {
      return `Your ${label} must be at least ${min} characters.`;
    }
    return "";
  };

  const validateField = (field) => {
    const message = getError(field);
    field.setAttribute("aria-invalid", String(Boolean(message)));
    document.getElementById(`${field.id}-error`).textContent = message;
    return !message;
  };

  fields.forEach((field) => {
    field.addEventListener("blur", () => {
      if (field.value) validateField(field);
    });
    field.addEventListener("input", () => {
      status.textContent = "";
      if (field.getAttribute("aria-invalid") === "true") validateField(field);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Nothing is sent anywhere
    status.textContent = "";

    const invalid = fields.filter((field) => !validateField(field));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }

    const firstName = form.elements.fullName.value.trim().split(/\s+/)[0];
    form.reset();
    fields.forEach((field) => field.removeAttribute("aria-invalid"));
    status.textContent = `Thank you, ${firstName}! Your form passed validation. This is a demo website, so no message was sent or stored.`;
    status.scrollIntoView({ block: "nearest" });
  });
})();
