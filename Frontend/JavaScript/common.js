// Shared browser-only demo helpers.
const STORAGE_KEYS = { users: "skylens_users", current: "skylens_current_user", missions: "skylens_missions" };

function getUsers() { return JSON.parse(localStorage.getItem(STORAGE_KEYS.users) || "[]"); }
function getMissions() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.missions) || "null");
  if (saved) return saved;
  const demo = [
    {id:"SKY-1001",name:"North Field Survey",location:"Madurai, India",area:8.5,altitude:60,waypoints:24,latitude:9.9252,longitude:78.1198,status:"Completed",date:"2026-12-10",duration:"08:20"},
    {id:"SKY-1002",name:"Lake Boundary Mapping",location:"Thiruparankundram",area:4.2,altitude:45,waypoints:16,latitude:9.8816,longitude:78.0732,status:"Pending",date:"2026-12-12",duration:"05:10"},
    {id:"SKY-1003",name:"Campus Aerial Survey",location:"Madurai, India",area:2.8,altitude:50,waypoints:12,latitude:9.9391,longitude:78.1217,status:"Completed",date:"2026-12-14",duration:"03:45"}
  ];
  localStorage.setItem(STORAGE_KEYS.missions, JSON.stringify(demo));
  return demo;
}
function saveMissions(missions) { localStorage.setItem(STORAGE_KEYS.missions, JSON.stringify(missions)); }
function currentUser() { return JSON.parse(localStorage.getItem(STORAGE_KEYS.current) || "null"); }
function requireLogin() {
  if (!currentUser()) { window.location.href = "index.html"; return false; }
  return true;
}
function setupShell() {
  const user = currentUser();
  if (user) {
    const name = user.name || user.email || "Survey User";
    ["sideUserName"].forEach(id => { const el=document.getElementById(id); if(el) el.textContent=name; });
    ["userAvatar","topAvatar"].forEach(id => { const el=document.getElementById(id); if(el) el.textContent=name.charAt(0).toUpperCase(); });
  }
  const logout = document.getElementById("logoutBtn");
  if (logout) logout.addEventListener("click", () => { localStorage.removeItem(STORAGE_KEYS.current); window.location.href="index.html"; });
  const toggle = document.getElementById("menuToggle");
  if (toggle) toggle.addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
}
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
