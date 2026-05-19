(function initContact() {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");
  if (!form) return;

  const fields = {
    name: { required: true, min: 2 },
    email: { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
    subject: { required: true, min: 3 },
    message: { required: true, min: 10 },
  };

  function validate() {
    let valid = true;
    Object.keys(fields).forEach((key) => {
      const input = form.elements[key];
      const group = input?.closest(".form-group");
      const errorEl = group?.querySelector(`[data-for="${key}"]`);
      const rules = fields[key];
      let message = "";

      group?.classList.remove("is-error", "is-success");
      const value = (input?.value || "").trim();

      if (rules.required && !value) {
        message = "This field is required.";
      } else if (rules.min && value.length < rules.min) {
        message = `Minimum ${rules.min} characters.`;
      } else if (rules.pattern && !rules.pattern.test(value)) {
        message = "Please enter a valid email.";
      }

      if (message) {
        valid = false;
        group?.classList.add("is-error");
        if (errorEl) errorEl.textContent = message;
      } else {
        group?.classList.add("is-success");
        if (errorEl) errorEl.textContent = "";
      }
    });
    return valid;
  }

  function setStatus(message, type) {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.className = `form-status is-${type}`;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validate()) {
      setStatus("Please fix the errors above.", "error");
      return;
    }

    const btn = form.querySelector('button[type="submit"]');
    const label = btn?.querySelector(".btn__label");
    btn?.setAttribute("disabled", "true");
    if (label) label.textContent = "Sending...";

    const payload = {
      from_name: form.elements.name.value.trim(),
      from_email: form.elements.email.value.trim(),
      subject: form.elements.subject.value.trim(),
      message: form.elements.message.value.trim(),
    };

    try {
      const configured =
        typeof EMAILJS_CONFIG !== "undefined" &&
        EMAILJS_CONFIG.publicKey !== "YOUR_PUBLIC_KEY" &&
        typeof emailjs !== "undefined";

      if (configured) {
        emailjs.init(EMAILJS_CONFIG.publicKey);
        await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, payload);
        setStatus("Message sent successfully! I'll get back to you soon.", "success");
        form.reset();
        form.querySelectorAll(".form-group").forEach((g) => g.classList.remove("is-success", "is-error"));
      } else {
        /* Fallback: open mail client */
        const mailto = `mailto:ebtehalneseem0407@gmail.com?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(
          `Name: ${payload.from_name}\nEmail: ${payload.from_email}\n\n${payload.message}`
        )}`;
        window.location.href = mailto;
        setStatus("Email client opened. Configure EmailJS in js/data.js for in-form delivery.", "success");
      }
    } catch (err) {
      console.error(err);
      setStatus("Something went wrong. Please try WhatsApp or email directly.", "error");
    } finally {
      btn?.removeAttribute("disabled");
      if (label) label.textContent = "Send Message";
    }
  });

  form.querySelectorAll("input, textarea").forEach((input) => {
    input.addEventListener("blur", () => validate());
  });
})();
