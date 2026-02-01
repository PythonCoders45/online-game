
import {
  getProfile,
  getCharacters,
  getInventory,
  getSaves,
  startSession
} from "./api.js";



window.addEventListener("DOMContentLoaded", () => {
  loadMenu();
});



async function loadMenu() {
  const userId = localStorage.getItem("user_id");
  const sessionToken = localStorage.getItem("session_token");

  if (!userId || !sessionToken) {
    console.error("User not logged in");
    window.location.href = "login.html";
    return;
  }

  try {
    const profile = await getProfile(userId);

   
    document.getElementById("display-name").textContent = profile.display_name;
    document.getElementById("coins").textContent = profile.coins;
    document.getElementById("gems").textContent = profile.gems;
    document.getElementById("level").textContent = profile.level;
    document.getElementById("xp").textContent = profile.xp;

    console.log("Profile loaded:", profile);

  } catch (err) {
    console.error("Failed to load menu:", err);
  }
}


document.getElementById("btn-play").onclick = async () => {
  const userId = localStorage.getItem("user_id");

  try {
    const session = await startSession(userId);
    console.log("Game session started:", session);

    window.location.href = "game.html";

  } catch (err) {
    console.error("Failed to start session:", err);
    alert("Could not start game session");
  }
};


document.getElementById("btn-characters").onclick = async () => {
  const userId = localStorage.getItem("user_id");
  const chars = await getCharacters(userId);
  console.log("Characters:", chars);
  alert("Characters loaded — check console");
};

document.getElementById("btn-inventory").onclick = async () => {
  const userId = localStorage.getItem("user_id");
  const inv = await getInventory(userId);
  console.log("Inventory:", inv);
  alert("Inventory loaded — check console");
};

document.getElementById("btn-saves").onclick = async () => {
  const userId = localStorage.getItem("user_id");
  const saves = await getSaves(userId);
  console.log("Saves:", saves);
  alert("Game saves loaded — check console");
};

document.getElementById("btn-logout").onclick = () => {
  localStorage.removeItem("user_id");
  localStorage.removeItem("session_token");
  window.location.href = "login.html";
};
