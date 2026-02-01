import { signup } from "./auth.js";

document.getElementById("signup-btn").onclick = async () => {
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!username || !email || !password) {
    alert("Please fill in all fields");
    return;
  }

  const result = await signup(username, email, password);

  if (result.success) {
    alert("Account created! You can now log in.");
    window.location.href = "login.html";
  } else {
    alert(result.error);
  }
};
