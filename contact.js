document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let subject = document.getElementById("subject").value.trim();
  let message = document.getElementById("message").value.trim();
  let response = document.getElementById("formResponse");

  if (name === "" || email === "" || subject === "" || message === "") {
    response.className = "error";
    response.textContent = "⚠️ Please fill in all fields before submitting.";
    response.classList.remove("hidden");
    return;
  }

  // Simple Email Validation
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    response.className = "error";
    response.textContent = "⚠️ Please enter a valid email address.";
    response.classList.remove("hidden");
    return;
  }

  // If everything is fine
  response.className = "success";
  response.textContent = "✅ Thank you, " + name + "! Your message has been sent successfully.";
  response.classList.remove("hidden");

  // Reset form
  document.getElementById("contactForm").reset();
});
