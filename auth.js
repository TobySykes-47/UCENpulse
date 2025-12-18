document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();

  if (username) {
    localStorage.setItem("ucenpulseUser", username);
    window.location.href = "home.html";
  }
});