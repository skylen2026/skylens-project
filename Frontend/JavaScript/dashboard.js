document.addEventListener("DOMContentLoaded", () => {
  if (!requireLogin()) return;
  setupShell();
  const missions = getMissions();
  const completed = missions.filter(m => m.status === "Completed").length;
  document.getElementById("totalMissions").textContent = String(missions.length).padStart(2,"0");
  document.getElementById("completedMissions").textContent = String(completed).padStart(2,"0");
  document.getElementById("pendingMissions").textContent = String(missions.length-completed).padStart(2,"0");
  document.getElementById("recentMissionRows").innerHTML = missions.slice(0,5).map(m => `
    <tr><td><strong>${escapeHTML(m.name)}</strong></td><td>${escapeHTML(m.location)}</td><td>${escapeHTML(m.date)}</td><td>${m.area} ha</td><td><span class="status-pill ${m.status==="Pending"?"pending":""}">${m.status}</span></td></tr>
  `).join("");
});
