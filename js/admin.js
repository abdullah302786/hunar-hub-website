// Admin demo login and dashboard (simulation only)
var loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();
  var username = document.getElementById("username").value;
  var password = document.getElementById("password").value;
  var result = document.getElementById("loginResult");

  if (username === "admin" && password === "admin123") {
    document.getElementById("loginSection").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
  } else {
    result.textContent = "Wrong username or password. Try again.";
    result.className = "message fail";
  }
});

document.getElementById("logoutBtn").addEventListener("click", function () {
  document.getElementById("dashboard").style.display = "none";
  document.getElementById("loginSection").style.display = "block";
  loginForm.reset();
  document.getElementById("loginResult").textContent = "";
});
