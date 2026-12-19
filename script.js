(() => {
  "use strict";

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const toast = document.querySelector("#toast");
  let toastTimeout;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => toast.classList.remove("show"), 2600);
  }

  document.querySelectorAll("[data-service]").forEach((link) => {
    link.addEventListener("click", () => {
      const select = document.querySelector("#visitor-service");
      const messageField = document.querySelector("#visitor-message");
      const value = link.dataset.service;

      if (select) {
        const match = Array.from(select.options).find((option) =>
          option.textContent.toLowerCase() === value.toLowerCase()
        );
        if (match) select.value = match.value;
      }

      // Package buttons prefill a useful project brief; visitors can edit it.
      if (messageField && link.dataset.message) {
        messageField.value = link.dataset.message;
      }
    });
  });

  const copyButton = document.querySelector(".copy-email");
  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      const email = copyButton.dataset.copy;
      try {
        await navigator.clipboard.writeText(email);
        showToast("Email address copied.");
      } catch {
        showToast("Email: " + email);
      }
    });
  }

  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const service = String(data.get("service") || "").trim();
      const message = String(data.get("message") || "").trim();

      const subject = encodeURIComponent("Portfolio enquiry — " + service);
      const body = encodeURIComponent(
        "Hello Sunny,\n\n" +
        "My name is " + name + ".\n" +
        "My email: " + email + "\n" +
        "Service: " + service + "\n\n" +
        "Project details:\n" + message + "\n\n" +
        "Thank you."
      );
      const mailto = "mailto:ashutoshiv99@gmail.com?subject=" + subject + "&body=" + body;
      const feedback = document.querySelector("#form-feedback");
      if (feedback) feedback.textContent = "Opening your email app with the enquiry drafted…";
      window.location.href = mailto;
    });
  }
})();