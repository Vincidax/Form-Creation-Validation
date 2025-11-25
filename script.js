document.addEventListener('DOMContentLoaded', function() {

  // The form and feedback div
  const form = document.getElementById("registration-form");
  const feedbackDiv = document.getElementById("form-feedback");

  // check event for form submission
  form.addEventListener('submit', (event) => {
    event.preventDefault(); // prevent page refresh

    // Retrieve and trim user inputs
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Initialize validation variables
    let isValid = true;
    let messages = [];

    // --- Validation rules ---

    // Username: at least 3 characters
    if (username.length < 3) {
      isValid = false;
      messages.push("Username must have at least 3 characters.");
    }

    // Email: must contain '@' and '.'
    if (!email.includes("@") || !email.includes(".")) {
      isValid = false;
      messages.push("Email must be valid and include '@' and '.'");
    }

    // Password: at least 8 characters
    if (password.length < 8) {
      isValid = false;
      messages.push("Password must be at least 8 characters long.");
    }

    // --- Display feedback ---
    feedbackDiv.style.display = "block"; // make it visible

    if (isValid) {
      feedbackDiv.textContent = "Registration successful!";
      feedbackDiv.style.color = "#28a745"; // green for success
    } else {
      feedbackDiv.innerHTML = messages.join("<br>");
      feedbackDiv.style.color = "#dc3545"; // red for errors
    }
  });

});
