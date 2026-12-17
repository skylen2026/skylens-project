document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const message = document.getElementById("loginMessage");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const users = JSON.parse(localStorage.getItem("skylens_users") || "[]");
    const user = users.find(item => item.email === email && item.password === password);
    if (!user) {
      message.textContent = "Account not found. Register first, or check your details.";
      return;
    }
    localStorage.setItem("skylens_current_user", JSON.stringify({name:user.name,email:user.email}));
    window.location.href = "dashboard.html";
  });
  document.getElementById("forgotLink").addEventListener("click", e => {
    e.preventDefault();
    message.textContent = "Demo mode: password reset is not connected. Create a new demo account if needed.";
  });
});
