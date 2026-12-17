document.addEventListener("DOMContentLoaded", () => {
  if (!requireLogin()) return;
  setupShell();
  const select=document.getElementById("reportMission");
  function load(){
    const missions=getMissions();
    select.innerHTML=missions.map(m=>`<option value="${escapeHTML(m.id)}">${escapeHTML(m.name)} (${escapeHTML(m.id)})</option>`).join("");
    render();
  }
  function render(){
    const m=getMissions().find(item=>item.id===select.value);
    if(!m)return;
    document.getElementById("reportTitle").textContent=m.name;
    document.getElementById("reportDate").textContent="Mission date: "+m.date;
    document.getElementById("reportArea").textContent=m.area+" ha";
    document.getElementById("reportWaypoints").textContent=m.waypoints;
    document.getElementById("reportAltitude").textContent=m.altitude+" m";
    document.getElementById("reportDuration").textContent=m.duration||"Estimated";
    document.getElementById("reportLocation").textContent=m.location;
    document.getElementById("reportCoords").textContent=`${m.latitude}, ${m.longitude}`;
    document.getElementById("reportFrom").textContent=m.scheduleFrom ? `${m.scheduleFromDate || m.scheduleFrom.slice(0, 10)} ${m.scheduleFromTime || m.scheduleFrom.slice(11, 16)}` : "Not scheduled";
    document.getElementById("reportTo").textContent=m.scheduleTo ? `${m.scheduleToDate || m.scheduleTo.slice(0, 10)} ${m.scheduleToTime || m.scheduleTo.slice(11, 16)}` : "Not scheduled";
    document.getElementById("reportStatus").textContent=m.status;
    document.getElementById("reportSummary").textContent=`The ${m.name} mission is recorded for ${m.location}. The planned survey covers ${m.area} hectares using an estimated ${m.waypoints} waypoints at an altitude of ${m.altitude} metres. The scheduled window is ${m.scheduleFrom ? `${m.scheduleFromDate || m.scheduleFrom.slice(0, 10)} ${m.scheduleFromTime || m.scheduleFrom.slice(11, 16)}` : "not specified"} to ${m.scheduleTo ? `${m.scheduleToDate || m.scheduleTo.slice(0, 10)} ${m.scheduleToTime || m.scheduleTo.slice(11, 16)}` : "not specified"}. This is sample project data for the SKYLENS frontend demonstration.`;
  }
  select.addEventListener("change",render);
  document.getElementById("printReport").addEventListener("click",()=>window.print());
  load();
});
