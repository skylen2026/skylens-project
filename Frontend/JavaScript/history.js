document.addEventListener("DOMContentLoaded", () => {
  if (!requireLogin()) return;
  setupShell();
  const body = document.getElementById("historyRows");
  const formatSchedule = value => value ? new Date(value).toLocaleString() : "Not scheduled";

  function render() {
    const q = document.getElementById("historySearch").value.toLowerCase();
    const status = document.getElementById("statusFilter").value;
    const missions = getMissions().filter(m =>
      (status === "all" || m.status === status) &&
      (`${m.id} ${m.name} ${m.location}`).toLowerCase().includes(q)
    );

    body.innerHTML = missions.map(m => {
      const schedule = m.scheduleFrom && m.scheduleTo
        ? `From: ${escapeHTML(m.scheduleFromDate || m.scheduleFrom.slice(0, 10))} ${escapeHTML(m.scheduleFromTime || m.scheduleFrom.slice(11, 16))}<br>To: ${escapeHTML(m.scheduleToDate || m.scheduleTo.slice(0, 10))} ${escapeHTML(m.scheduleToTime || m.scheduleTo.slice(11, 16))}`
        : "Not scheduled";
      return `<tr><td>${escapeHTML(m.id)}</td><td><strong>${escapeHTML(m.name)}</strong></td><td>${escapeHTML(m.location)}</td><td>${m.area} ha</td><td>${m.altitude} m</td><td>${schedule}</td><td><span class="status-pill ${m.status === "Pending" ? "pending" : ""}">${escapeHTML(m.status)}</span></td><td><button class="action-btn" data-id="${escapeHTML(m.id)}">Mark complete</button></td></tr>`;
    }).join("");

    document.getElementById("emptyHistory").hidden = missions.length > 0;
    body.querySelectorAll("button[data-id]").forEach(btn => btn.addEventListener("click", () => {
      const all = getMissions();
      const item = all.find(m => m.id === btn.dataset.id);
      if (item) { item.status = "Completed"; saveMissions(all); render(); }
    }));
  }

  document.getElementById("historySearch").addEventListener("input", render);
  document.getElementById("statusFilter").addEventListener("change", render);
  render();
});