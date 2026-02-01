// game.js
import {
  getProfile,
  updateCharacterPosition
} from "./api.js";

let scene, camera, renderer;
let player, keys = {};
let velocity = { x: 0, z: 0 };
const speed = 0.12;

const hudName = document.getElementById("player-name");
const hudPos = document.getElementById("player-pos");

let userId;

/* ============================
   INITIAL LOAD
============================ */

window.addEventListener("DOMContentLoaded", () => {
  initBackend();
  initThree();
  animate();
});

/* ============================
   BACKEND: LOAD PLAYER
============================ */

async function initBackend() {
  userId = localStorage.getItem("user_id");
  const sessionToken = localStorage.getItem("session_token");

  if (!userId || !sessionToken) {
    window.location.href = "login.html";
    return;
  }

  try {
    const profile = await getProfile(userId);
    hudName.textContent = profile.display_name || "Player";
  } catch (err) {
    console.error("Failed to load profile:", err);
    hudName.textContent = "Unknown";
  }
}

/* ============================
   THREE.JS SETUP
============================ */

function initThree() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x202030);

  camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.set(0, 5, 10);

  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.appendChild(renderer.domElement);

  // Lights
  scene.add(new THREE.AmbientLight(0xffffff, 0.6));

  const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
  dirLight.position.set(5, 10, 7);
  scene.add(dirLight);

  // Ground
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 200),
    new THREE.MeshStandardMaterial({ color: 0x303030 })
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  // Player cube
  player = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshStandardMaterial({ color: 0x00ff88 })
  );
  player.position.set(0, 0.5, 0);
  scene.add(player);

  // Input
  window.addEventListener("keydown", (e) => (keys[e.key.toLowerCase()] = true));
  window.addEventListener("keyup", (e) => (keys[e.key.toLowerCase()] = false));

  window.addEventListener("resize", onWindowResize);
}

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

/* ============================
   UPDATE LOOP
============================ */

function update() {
  velocity.x = 0;
  velocity.z = 0;

  if (keys["w"]) velocity.z -= speed;
  if (keys["s"]) velocity.z += speed;
  if (keys["a"]) velocity.x -= speed;
  if (keys["d"]) velocity.x += speed;

  player.position.x += velocity.x;
  player.position.z += velocity.z;

  // Camera follow
  camera.position.x = player.position.x;
  camera.position.z = player.position.z + 10;
  camera.lookAt(player.position);

  // HUD update
  hudPos.textContent =
    `${player.position.x.toFixed(2)}, ` +
    `${player.position.y.toFixed(2)}, ` +
    `${player.position.z.toFixed(2)}`;
}

/* ============================
   SYNC POSITION TO BACKEND
============================ */

let syncTimer = 0;

async function syncPosition() {
  syncTimer++;

  // Sync every 30 frames (~0.5 sec)
  if (syncTimer % 30 !== 0) return;

  try {
    await updateCharacterPosition(
      1, // TODO: replace with actual character ID
      player.position.x,
      player.position.y,
      player.position.z
    );
  } catch (err) {
    console.warn("Position sync failed:", err);
  }
}

/* ============================
   ANIMATE
============================ */

function animate() {
  requestAnimationFrame(animate);
  update();
  syncPosition();
  renderer.render(scene, camera);
}
