document.addEventListener("DOMContentLoaded", () => {
  initContactForm();
});

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors(form);
    let valid = true;
    const required = ["fullName", "email", "phone", "subject", "message"];
    required.forEach((id) => {
      if (!fieldValue(id)) {
        setError(id, "This field is required.");
        valid = false;
      }
    });
    if (fieldValue("email") && !isEmail(fieldValue("email"))) {
      setError("email", "Enter a valid email address.");
      valid = false;
    }
    if (fieldValue("phone") && !isPhone(fieldValue("phone"))) {
      setError("phone", "Enter a valid phone number.");
      valid = false;
    }
    if (!valid) return;
    const messages = JSON.parse(localStorage.getItem("dm_contact_messages") || "[]");
    messages.push({
      name: fieldValue("fullName"),
      email: fieldValue("email"),
      phone: fieldValue("phone"),
      subject: fieldValue("subject"),
      message: fieldValue("message"),
      date: new Date().toISOString(),
    });
    localStorage.setItem("dm_contact_messages", JSON.stringify(messages));
    form.reset();
    showToast("Your message has been sent successfully.", "success");
  });
}
