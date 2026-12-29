// Dark/light mode button, contact form email check and a back to top button.
const themeButton = document.getElementById("theme");

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    themeButton.textContent = "Light mode";
  } else {
    themeButton.textContent = "Dark mode";
  }
});

const form = document.getElementById("form");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const email = document.getElementById("email").value;
  const status = document.getElementById("status");

  if (email === "") {
    status.textContent = "Error: email is empty";
  } else if (!email.includes("@") || !email.includes(".")) {
    status.textContent = "Error: email is wrong";
  } else {
    status.textContent = "Thank you, your details look correct.";
  }
});

const topButton = document.getElementById("top");

window.addEventListener("scroll", function () {
  topButton.style.display = window.scrollY > 300 ? "block" : "none";
});

topButton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
