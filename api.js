const backend = "https://onlinegamebackendev--hihierston.replit.app";

/* ============================
   INTERNAL HELPERS
============================ */

async function apiGet(path) {
  const res = await fetch(backend + path);
  if (!res.ok) throw new Error(`GET ${path} failed: ${res.status}`);
  return res.json();
}

async function apiPost(path, body = {}) {
  const res = await fetch(backend + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error(`POST ${path} failed: ${res.status}`);
  return res.json();
}

/* ============================
   USERS
============================ */

export async function getUsers() {
  return apiGet("/users");
}

export async function getUser(id) {
  return apiGet(`/users/${id}`);
}

export async function createUser(username, email, password_hash) {
  return apiPost("/users", { username, email, password_hash });
}

/* ============================
   AUTH
============================ */

export async function register(username, email, password) {
  return apiPost("/auth/register", { username, email, password });
}

export async function login(username, password) {
  return apiPost("/auth/login", { username, password });
}

export async function logout(session_token) {
  return apiPost("/auth/logout", { session_token });
}

/* ============================
   PROFILES
============================ */

export async function getProfile(user_id) {
  return apiGet(`/profiles/${user_id}`);
}

export async function createProfile(user_id, display_name) {
  return apiPost(`/profiles/${user_id}`, { display_name });
}

/* ============================
   CHARACTERS
============================ */

export async function getCharacters(user_id) {
  return apiGet(`/characters/${user_id}`);
}

export async function createCharacter(user_id, name) {
  return apiPost("/characters", { user_id, name });
}

export async function updateCharacterPosition(char_id, x, y, z) {
  return apiPost("/characters/update_position", { char_id, x, y, z });
}

/* ============================
   INVENTORY
============================ */

export async function getInventory(user_id) {
  return apiGet(`/inventory/${user_id}`);
}

export async function addItem(user_id, item_id, qty = 1) {
  return apiPost("/inventory/add", { user_id, item_id, qty });
}

/* ============================
   ITEMS
============================ */

export async function getItems() {
  return apiGet("/items");
}

export async function createItem(name, description, rarity) {
  return apiPost("/items", { name, description, rarity });
}

/* ============================
   SAVES
============================ */

export async function saveGame(user_id, save_data) {
  return apiPost(`/saves/${user_id}`, { save_data });
}

export async function getSaves(user_id) {
  return apiGet(`/saves/${user_id}`);
}

/* ============================
   SESSIONS
============================ */

export async function startSession(user_id) {
  return apiPost(`/sessions/start/${user_id}`);
}

export async function endSession(session_id) {
  return apiPost(`/sessions/end/${session_id}`);
}

/* ============================
   MODERATION
============================ */

export async function logModeration(user_id, action, details) {
  return apiPost("/moderation/log", { user_id, action, details });
}

export async function getModerationLogs() {
  return apiGet("/moderation");
}
