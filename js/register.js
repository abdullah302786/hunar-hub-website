// Student registration form validation
var form = document.getElementById("registerForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  var name = document.getElementById("fullName").value.trim();
  var email = document.getElementById("email").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var course = document.getElementById("course").value;
  var result = document.getElementById("result");
  var valid = true;

  // Clear old error messages
  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("phoneError").textContent = "";
  document.getElementById("courseError").textContent = "";
  result.textContent = "";
  result.className = "";

  if (name === "") {
    document.getElementById("nameError").textContent = "Please enter your full name.";
    valid = false;
  }

  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    document.getElementById("emailError").textContent = "Please enter a valid email address.";
    valid = false;
  }

  var digits = phone.replace(/[^0-9]/g, "");
  if (digits.length < 10) {
    document.getElementById("phoneError").textContent = "Phone number must have at least 10 digits.";
    valid = false;
  }

  if (course === "") {
    document.getElementById("courseError").textContent = "Please select a course.";
    valid = false;
  }

  if (valid) {
    result.textContent = "Registration successful! Welcome, " + name;
    result.className = "message success";
    form.reset();
  } else {
    result.textContent = "Please fix the errors above.";
    result.className = "message fail";
  }
});
