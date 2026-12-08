/*--------------------------------------------------------------
# LW11: Contact form (Mandatory)
--------------------------------------------------------------*/
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("cv-contact-form");

  // custom.js is loaded only on the Contact page, but we check anyway
  if (!form) {
    return;
  }

  const inputs = form.querySelectorAll("input");
  const submitBtn = document.getElementById("submit-btn");
  const resultBox = document.getElementById("form-result");
  const averageBox = document.getElementById("form-average");

  // Task 6: the submit button is active only when all required fields are filled
  function allFieldsFilled() {
    return Array.from(inputs).every(function (input) {
      return input.value.trim() !== "";
    });
  }

  function updateSubmitButton() {
    submitBtn.disabled = !allFieldsFilled();
  }

  inputs.forEach(function (input) {
    input.addEventListener("input", updateSubmitButton);
  });

  updateSubmitButton();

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
});