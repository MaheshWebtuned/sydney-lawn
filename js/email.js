(function () {
  emailjs.init("dlqxznL_viErptrWp");
})();

const serviceForm = document.getElementById("service-form");
if (serviceForm) {
  serviceForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const submitBtn = serviceForm.querySelector("button[type='submit']");
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    emailjs
      .sendForm("service_37g8kfa", "template_l80aaq2", serviceForm)
      .then(() => {
        alert("✅ Service enquiry sent successfully!");
        serviceForm.reset();
      })
      .catch((err) => {
        console.error("Service form error:", err);
        alert("❌ Failed to send service enquiry. Please try again later.");
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit";
      });
  });
}

const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const submitBtn = contactForm.querySelector("button[type='submit']");
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    emailjs
      .sendForm("service_37g8kfa", "template_96rfirf", contactForm)
      .then(() => {
        alert("✅ Message sent successfully!");
        contactForm.reset();
      })
      .catch((err) => {
        console.error("Contact form error:", err);
        alert("❌ Failed to send message. Please try again later.");
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit";
      });
  });
}
