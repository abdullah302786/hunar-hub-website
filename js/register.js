// Hunar Hub student registration form validation
(function () {
  var form = document.getElementById("registerForm");
  if (!form) return;

  var fields = {
    fullName: document.getElementById("fullName"),
    email: document.getElementById("email"),
    phone: document.getElementById("phone"),
    course: document.getElementById("course"),
    gender: document.getElementById("gender"),
    city: document.getElementById("city"),
    message: document.getElementById("message")
  };
  var errors = {
    fullName: document.getElementById("nameError"),
    email: document.getElementById("emailError"),
    phone: document.getElementById("phoneError"),
    course: document.getElementById("courseError")
  };
  var successMessage = document.getElementById("successMessage");

  // Preselect a course when arriving from pages/courses.html,
  // e.g. register.html?course=web-development
  var courseSlugs = {
    "web-development": "Web Development",
    "graphic-design": "Graphic Design",
    "digital-marketing": "Digital Marketing",
    "ecommerce": "E-Commerce",
    "e-commerce": "E-Commerce",
    "video-editing": "Video Editing"
  };
  var requestedCourse = new URLSearchParams(window.location.search).get("course");
  if (requestedCourse && courseSlugs[requestedCourse]) {
    fields.course.value = courseSlugs[requestedCourse];
  }

  function setError(fieldName, message) {
    errors[fieldName].textContent = message;
    fields[fieldName].setAttribute("aria-invalid", message ? "true" : "false");
    return !message;
  }

  function validateField(fieldName) {
    var value = fields[fieldName].value.trim();

    if (fieldName === "fullName") {
      if (value.length < 3) return setError(fieldName, "Please enter your full name.");
      if (!/^[A-Za-z][A-Za-z .'-]*$/.test(value)) {
        return setError(fieldName, "Name should contain letters, spaces, hyphens or apostrophes only.");
      }
    }

    if (fieldName === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        return setError(fieldName, "Please enter a valid email address, e.g. name@example.com.");
      }
    }

    if (fieldName === "phone") {
      var digits = value.replace(/\D/g, "");
      if (!/^[+()\d\s-]+$/.test(value) || digits.length < 10 || digits.length > 15) {
        return setError(fieldName, "Enter a valid phone number with 10–15 digits.");
      }
    }

    if (fieldName === "course" && !value) {
      return setError(fieldName, "Please select a course.");
    }

    return setError(fieldName, "");
  }

  Object.keys(errors).forEach(function (fieldName) {
    fields[fieldName].addEventListener("input", function () {
      if (errors[fieldName].textContent) validateField(fieldName);
    });
    fields[fieldName].addEventListener("change", function () {
      validateField(fieldName);
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    successMessage.textContent = "";

    var firstInvalid = null;
    Object.keys(errors).forEach(function (fieldName) {
      if (!validateField(fieldName) && !firstInvalid) firstInvalid = fields[fieldName];
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    var registration = {
      fullName: fields.fullName.value.trim(),
      email: fields.email.value.trim().toLowerCase(),
      phone: fields.phone.value.trim(),
      course: fields.course.value,
      gender: fields.gender.value,
      city: fields.city.value.trim(),
      message: fields.message.value.trim(),
      registeredAt: new Date().toISOString()
    };

    var registrations = [];
    try {
      registrations = JSON.parse(localStorage.getItem("hunarHubRegistrations")) || [];
    } catch (error) {
      registrations = [];
    }

    var alreadyRegistered = registrations.some(function (item) {
      return item.email === registration.email && item.course === registration.course;
    });
    if (alreadyRegistered) {
      setError("email", "This email is already registered for " + registration.course + ".");
      fields.email.focus();
      return;
    }

    registrations.push(registration);
    localStorage.setItem("hunarHubRegistrations", JSON.stringify(registrations));

    successMessage.textContent =
      "Thank you, " + registration.fullName + "! You have successfully registered for " +
      registration.course + ". We will contact you at " + registration.email + ".";
    form.reset();
    Object.keys(errors).forEach(function (fieldName) { setError(fieldName, ""); });
  });
})();
