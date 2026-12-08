/*--------------------------------------------------------------
# LW11: Contact form
--------------------------------------------------------------*/
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("cv-contact-form");

  // custom.js is loaded only on the Contact page, but we check anyway
  if (!form) {
    return;
  }

  const inputs = form.querySelectorAll("input");
  const submitBtn = document.getElementById("submit-btn");
  const clearBtn = document.getElementById("clear-btn");
  const resultBox = document.getElementById("form-result");
  const averageBox = document.getElementById("form-average");
  const phoneInput = document.getElementById("phone");

  /*------------------------------------------------------------
  # Complementary 1: validation rules
  ------------------------------------------------------------*/
  const lettersOnly = /^\p{L}+$/u;
  const emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneFormat = /^\+370 6\d{2} \d{5}$/;

  // Returns an error message, or "" when the value is correct
  function getError(input) {
    const value = input.value.trim();

    if (value === "") {
      return "This field is required.";
    }

    if (input.id === "first-name" || input.id === "last-name") {
      if (!lettersOnly.test(value)) {
        return "Only letters are allowed.";
      }
    }

    if (input.id === "email" && !emailFormat.test(value)) {
      return "Enter a valid email address, e.g. name@mail.com.";
    }

    if (input.id === "phone" && !phoneFormat.test(value)) {
      return "Enter the full number: +370 6xx xxxxx.";
    }

    if (input.type === "number") {
      const rating = Number(value);
      if (!Number.isInteger(rating) || rating < 1 || rating > 10) {
        return "The rating must be a whole number from 1 to 10.";
      }
    }

    return "";
  }

  // Shows or hides the error of one field
  function showError(input) {
    const message = getError(input);
    const errorBox = input.nextElementSibling;

    if (message === "") {
      input.classList.remove("is-invalid");
      errorBox.textContent = "";
    } else {
      input.classList.add("is-invalid");
      errorBox.textContent = message;
    }
  }

  // Task 6 + Complementary 1e: the button is active only when every field is correct
  function updateSubmitButton() {
    const allValid = Array.from(inputs).every(function (input) {
      return getError(input) === "";
    });
    submitBtn.disabled = !allValid;
  }

  /*------------------------------------------------------------
  # Complementary 2: phone formatting +370 6xx xxxxx
  ------------------------------------------------------------*/
  function formatPhone() {
    const value = phoneInput.value;

    // Only digits are kept
    let digits = value.replace(/\D/g, "");

    // The +370 part is added by the script, so it is not counted twice
    if (value.startsWith("+370")) {
      digits = digits.slice(3);
    }

    // If the user typed 370 by hand, it is also removed
    if (digits.startsWith("370")) {
      digits = digits.slice(3);
    }

    // Length limit: 8 digits after +370
    digits = digits.slice(0, 8);

    if (digits === "") {
      phoneInput.value = "";
      return;
    }

    let formatted = "+370 " + digits.slice(0, 3);
    if (digits.length > 3) {
      formatted += " " + digits.slice(3);
    }
    phoneInput.value = formatted;
  }

  // Real-time checks while the user types
  inputs.forEach(function (input) {
    input.addEventListener("input", function () {
      if (input === phoneInput) {
        formatPhone();
      }
      showError(input);
      updateSubmitButton();
    });

    // An empty field also shows an error when the user leaves it
    input.addEventListener("blur", function () {
      showError(input);
    });
  });

  updateSubmitButton();

  /*------------------------------------------------------------
  # Task 4 and 5: processing the form data
  ------------------------------------------------------------*/
  // Adds one line of text to a result box
  function addLine(box, text) {
    const line = document.createElement("p");
    line.textContent = text;
    box.appendChild(line);
  }

  form.addEventListener("submit", function (event) {
    // Task 4a: the page is not reloaded
    event.preventDefault();

    // Task 4b: all values are stored in one object
    const formData = {
      firstName: document.getElementById("first-name").value.trim(),
      lastName: document.getElementById("last-name").value.trim(),
      email: document.getElementById("email").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      address: document.getElementById("address").value.trim(),
      rating1: Number(document.getElementById("rating1").value),
      rating2: Number(document.getElementById("rating2").value),
      rating3: Number(document.getElementById("rating3").value)
    };

    // Task 4c: the object in the browser console
    console.log(formData);

    // Task 4d: the same values below the form
    resultBox.innerHTML = "";
    addLine(resultBox, "First name: " + formData.firstName);
    addLine(resultBox, "Last name: " + formData.lastName);
    addLine(resultBox, "Email: " + formData.email);
    addLine(resultBox, "Phone number: " + formData.phone);
    addLine(resultBox, "Address: " + formData.address);
    addLine(resultBox, "Rating 1: " + formData.rating1);
    addLine(resultBox, "Rating 2: " + formData.rating2);
    addLine(resultBox, "Rating 3: " + formData.rating3);

    // Task 5: average of the 3 ratings
    const average = (formData.rating1 + formData.rating2 + formData.rating3) / 3;
    averageBox.textContent = formData.firstName + " " + formData.lastName + ": " + average.toFixed(2);
  });

  /*------------------------------------------------------------
  # Complementary 3: clear button
  ------------------------------------------------------------*/
  clearBtn.addEventListener("click", function () {
    form.reset();

    inputs.forEach(function (input) {
      input.classList.remove("is-invalid");
      input.nextElementSibling.textContent = "";
    });

    resultBox.innerHTML = "";
    averageBox.textContent = "";
    updateSubmitButton();
  });
});