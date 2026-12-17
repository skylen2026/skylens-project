document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("registerForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;
    const confirm = document.getElementById("confirmPassword").value;
    const message = document.getElementById("registerMessage");
    if (password !== confirm) { message.textContent = "Passwords do not match."; return; }
    const users = JSON.parse(localStorage.getItem("skylens_users") || "[]");
    if (users.some(user => user.email === email)) { message.textContent = "This email is already registered."; return; }
    users.push({name,email,password});
    localStorage.setItem("skylens_users", JSON.stringify(users));
    message.textContent = "Account created! Redirecting to login...";
    setTimeout(() => window.location.href = "login.html", 900);
  });
});
