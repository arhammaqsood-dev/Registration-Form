const form = document.getElementById("myForm");
const message = document.getElementById("message");


form.addEventListener("submit", handleSubmit);

function handleSubmit(event) {
  event.preventDefault();

  try {
    validateForm();
    message.innerText = "✅ Form Submitted Successfully!";
    message.style.color = "green";
    form.reset();
  } catch (error) {
    message.innerText = error.message;
    message.style.color = "red";
  }
}

function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (name === "") {
    throw new Error("Name is required");
  }

  if (email === "") {
    throw new Error("Email is required");
  }

  if (!email.includes("@")) {
    throw new Error("Enter a valid email");
  }

  if (password === "") {
    throw new Error("Password is required");
  }

  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters");
  }
}