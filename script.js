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

  // Replace temporary project placeholders with completed demonstrations.
  const demoGrid = document.querySelector(".coming-grid");
  if (demoGrid) {
    const demoStyles = document.createElement("link");
    demoStyles.rel = "stylesheet";
    demoStyles.href = "demos.css";
    document.head.append(demoStyles);

    demoGrid.className = "demo-showcase";
    demoGrid.setAttribute("aria-label", "Portfolio project demonstrations");
    demoGrid.innerHTML = `
      <article class="demo-card">
        <div class="demo-kicker">PYTHON · DATA CLEANUP</div>
        <h3>Python CSV Cleaner</h3>
        <p>A standard-library command-line tool that tidies CSV files, normalises headers, removes blank and exact duplicate rows, and produces a JSON summary. It refuses inconsistent-width rows instead of silently losing data.</p>
        <div class="demo-meta">13 AUTOMATED TESTS · PYTHON 3.10+</div>
        <div class="demo-actions">
          <a href="python_csv_cleaner/">Open demo ↗</a>
          <a href="assets/python_csv_cleaner.zip" download>Download source ↓</a>
        </div>
      </article>
      <article class="demo-card">
        <div class="demo-kicker">EXCEL · FEE MANAGEMENT</div>
        <h3>Student Fee Tracker Pro</h3>
        <p>A four-sheet workbook with a live dashboard, payment log, editable register, dropdown validation and formula-driven paid, balance and status fields.</p>
        <div class="demo-meta">20 FICTIONAL STUDENTS · 2 DASHBOARD CHARTS</div>
        <div class="demo-actions">
          <a href="https://github.com/Ashutoshiv/ashutoshiv/blob/main/excel_tracker/README.md" target="_blank" rel="noopener">View workbook formulas ↗</a>
          <a href="assets/student_fee_management_tracker.csv" download>Download CSV sample ↓</a>
        </div>
      </article>
      <article class="demo-card">
        <div class="demo-kicker">WEB · COACHING CENTRE</div>
        <h3>Aarohan Learning Studio</h3>
        <p>A responsive concept website for a fictional Patna coaching centre, with programme information, a sample timetable, mobile navigation and an enquiry-form preview.</p>
        <div class="demo-meta">RESPONSIVE STATIC SITE · FICTIONAL BRAND</div>
        <div class="demo-actions">
          <a href="coaching-centre-demo/">View website ↗</a>
          <a href="assets/coaching-centre-demo.zip" download>Download source ↓</a>
        </div>
      </article>
    `;
  }

})();