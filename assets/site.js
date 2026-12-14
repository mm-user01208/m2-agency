(() => {
  "use strict";
  const header = document.querySelector("[data-header]");
  const menuButton = document.querySelector("[data-menu-button]");
  const nav = document.querySelector("[data-nav]");
  const form = document.getElementById("contact-form");
  const openedAt = Date.now();
  const updateHeader = () => header?.classList.toggle("is-scrolled", window.scrollY > 24);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
  const closeMenu = () => {
    if (!menuButton || !nav) return;
    menuButton.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };
  menuButton?.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    nav?.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });
  nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reducedMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
  } else {
    document.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
  }
  const query = new URLSearchParams(window.location.search);
  if (query.get("sent") === "1") {
    const success = document.getElementById("form-success");
    if (success) success.hidden = false;
    window.history.replaceState({}, "", `${window.location.pathname}#contact`);
  }
  form?.addEventListener("submit", (event) => {
    const error = document.getElementById("form-error");
    if (error) error.hidden = true;
    form.querySelectorAll("[aria-invalid]").forEach((field) => field.removeAttribute("aria-invalid"));
    if (!form.checkValidity()) {
      event.preventDefault();
      const invalidFields = [...form.querySelectorAll(":invalid")];
      invalidFields.forEach((field) => field.setAttribute("aria-invalid", "true"));
      if (error) error.hidden = false;
      invalidFields[0]?.focus();
      return;
    }
    const honey = form.elements.namedItem("_honey");
    if ((honey instanceof HTMLInputElement && honey.value) || Date.now() - openedAt < 3000) {
      event.preventDefault();
      form.reset();
      const success = document.getElementById("form-success");
      if (success) success.hidden = false;
      return;
    }
    const recipient = window.atob("aW5mb0BtMi1hZ2VuY3kubmV0");
    form.action = `https://formsubmit.co/${recipient}`;
  });
})();
