import { login, redirectIfLoggedIn } from "./auth.js";

redirectIfLoggedIn();

document.getElementById("login-btn").onclick = async () => {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!username || !password) {
    alert("Please fill in all fields");
    return;
  }

  const result = await login(username, password);

  if (result.success) {
    window.location.href = "menu.html";
  } else {
    alert(result.error);
  }
};
