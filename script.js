// Enquiry form behavior for the portfolio website
// This code collects form data, validates it, and opens WhatsApp with a formatted message.

document.addEventListener("DOMContentLoaded", function () {
  const enquiryForm = document.getElementById("enquiry-form");
  const errorMessage = document.getElementById("form-error-message");
  const whatsappNumber = "918807436007"; // Replace with your WhatsApp number if needed

  function showError(text) {
    errorMessage.textContent = text;
    errorMessage.style.display = "block";
  }

  function clearError() {
    errorMessage.textContent = "";
    errorMessage.style.display = "none";
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidPhone(phone) {
    const digits = phone.replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 15;
  }

  function formatEnquiryMessage(values) {
    return [
      "New Enquiry:",
      `Name: ${values.fullName}`,
      `Phone: ${values.phone}`,
      `Email: ${values.email}`,
      `Subject: ${values.subject}`,
      `Message: ${values.message}`,
    ].join("\n");
  }

  enquiryForm.addEventListener("submit", function (event) {
    event.preventDefault();
    clearError();

    const formData = new FormData(enquiryForm);
    const values = {
      fullName: formData.get("fullName")?.trim() || "",
      phone: formData.get("phone")?.trim() || "",
      email: formData.get("email")?.trim() || "",
      subject: formData.get("subject")?.trim() || "",
      message: formData.get("message")?.trim() || "",
    };

    if (!values.fullName) {
      showError("Please enter your full name.");
      return;
    }

    if (!isValidPhone(values.phone)) {
      showError("Please enter a valid phone number with at least 10 digits.");
      return;
    }

    if (!isValidEmail(values.email)) {
      showError("Please enter a valid email address.");
      return;
    }

    if (!values.subject) {
      showError("Please choose a subject for your enquiry.");
      return;
    }

    if (!values.message) {
      showError("Please write a message before submitting.");
      return;
    }

    // If all validations pass, open the user’s email client with a prefilled message
    const subject = encodeURIComponent(`Enquiry: ${values.subject}`);
    const body = encodeURIComponent(formatEnquiryMessage(values));
    const mailtoLink = `mailto:krishnakumarkm2901@gmail.com?subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;
  });
});