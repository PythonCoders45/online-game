// auth.js
// Handles login, signup, logout, and token storage

const backend = "https://onlinegamebackendev--hihierston.replit.app";

/* ============================
   LOGIN
============================ */

export async function login(username, password) {
  try {
    const res = await fetch(`${backend}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    if (!res.ok) throw new Error("Invalid username or password");

    const data = await res.json();

    // Save session
    localStorage.setItem("user_id", data.user_id);
    localStorage.setItem("session_token", data.session_token);

    return { success: true, data };

  } catch (err) {
    console.error("Login failed:", err);
    return { success: false, error: err.message };
  }
}

/* ============================
   SIGNUP
============================ */

export async function signup(username, email, password) {
  try {
    const res = await fetch(`${backend}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password })
    });

    if (!res.ok) throw new Error("Signup failed");

    const data = await res.json();
    return { success: true, data };

  } catch (err) {
    console.error("Signup failed:", err);
    return { success: false, error: err.message };
  }
}

/* ============================
   LOGOUT
============================ */

export function logout() {
  localStorage.removeItem("user_id");
  localStorage.removeItem("session_token");
  window.location.href = "login.html";
}

/* ============================
   CHECK LOGIN STATUS
============================ */

export function isLoggedIn() {
  return (
    localStorage.getItem("user_id") &&
    localStorage.getItem("session_token")
  );
}

/* ============================
   AUTO-REDIRECT HELPERS
============================ */

// If user is logged in, redirect away from login/signup pages
export function redirectIfLoggedIn() {
  if (isLoggedIn()) {
    window.location.href = "menu.html";
  }
}

// If user is NOT logged in, redirect away from protected pages
export function requireLogin() {
  if (!isLoggedIn()) {
    window.location.href = "login.html";
  }
}
