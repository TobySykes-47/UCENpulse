const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const loginMessage = document.getElementById("loginMessage");

// If already logged in, skip login
if (localStorage.getItem("ucenpulseUser")) {
  window.location.href = "home.html";
}

// Handle login / create user
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = usernameInput.value.trim();

  if (!username) {
    loginMessage.textContent = "Please enter your name.";
    return;
  }

  // Save user
  localStorage.setItem("ucenpulseUser", username);

  // Redirect to dashboard
  window.location.href = "home.html";
});