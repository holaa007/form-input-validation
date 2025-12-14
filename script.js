// getting all the input fields and the form the html file
const form = document.getElementById("registrationForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const age = document.getElementById("age");

// this runs when the user clicks the register button
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop form from submitting

  // ===== checking if the full name is empty =====
  if (fullName.value.trim() === "") {
    alert("Full name cannot be empty.");
    return;
  }
  // ===== making sure the user enters at least two names =====
  const nameParts = fullName.value.trim().split(" ");
  if (nameParts.length < 2) {
    alert("Please enter at least first name and last name.");
    return;
  }

  // ===== checking if the email address format is correct =====
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value)) {
    alert("Please enter a valid email address.");
    return;
  }

  // ===== checking password strength =====
  const passwordPattern =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  if (!passwordPattern.test(password.value)) {
    alert(
      "Password must be at least 8 characters, include one uppercase letter, one number, and one special character."
    );
    return;
  }

  // ===== Confirming that both passwords matches=====
  if (password.value !== confirmPassword.value) {
    alert("Passwords do not match.");
    return;
  }

  // ===== confirming user age =====
  if (age.value < 18) {
    alert("You must be at least 18 years old to register.");
    return;
  }

  // ===== success message if all checks pass =====
  alert("Registration successful!");
});
