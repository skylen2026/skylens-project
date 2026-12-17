document.addEventListener("DOMContentLoaded", () => {
  if (!requireLogin()) return;
  setupShell();

  const map = document.getElementById("surveyMap");
  const pin = document.getElementById("mapPin");
  const coords = document.getElementById("mapCoordinates");
  const selected = document.getElementById("selectedLocation");
  const scheduleDate = document.getElementById("scheduleDate");
  const fromTime = document.getElementById("scheduleFromTime");
  const toTime = document.getElementById("scheduleToTime");

  // Default start to the next 15-minute slot and end one hour later.
  const now = new Date();
  now.setMinutes(Math.ceil(now.getMinutes() / 15) * 15, 0, 0);
  const localDate = date => {
    const offset = date.getTimezoneOffset();
    return new Date(date.getTime() - offset * 60000).toISOString().slice(0, 10);
  };
  const localTime = date => {
    const offset = date.getTimezoneOffset();
    return new Date(date.getTime() - offset * 60000).toISOString().slice(11, 16);
  };
  const defaultEnd = new Date(now.getTime() + 60 * 60000);
  scheduleDate.value = localDate(now);
  fromTime.value = localTime(now);
  toTime.value = localTime(defaultEnd);
  scheduleDate.min = localDate(now);

  function combinedSchedule(timeInput) {
    return scheduleDate.value && timeInput.value
      ? `${scheduleDate.value}T${timeInput.value}`
      : "";
  }

  function validateScheduleOrder() {
    const from = combinedSchedule(fromTime);
    const to = combinedSchedule(toTime);
    if (from && to && to <= from) {
      toTime.setCustomValidity("To Time must be after From Time on the selected date.");
    } else {
      toTime.setCustomValidity("");
    }
  }
  [scheduleDate, fromTime, toTime].forEach(input =>
    input.addEventListener("change", validateScheduleOrder)
  );

  let point = null, generated = null, zoom = 1;

  function setPoint(x, y) {
    const rect = map.getBoundingClientRect();
    const px = Math.max(5, Math.min(95, (x - rect.left) / rect.width * 100));
    const py = Math.max(8, Math.min(90, (y - rect.top) / rect.height * 100));
    point = {
      latitude: (9.9252 + (50 - py) * 0.0008).toFixed(6),
      longitude: (78.1198 + (px - 50) * 0.0008).toFixed(6)
    };
    pin.style.left = px + "%";
    pin.style.top = py + "%";
    coords.textContent = `Lat ${point.latitude} • Lng ${point.longitude}`;
    selected.textContent = `${point.latitude}, ${point.longitude}`;
  }

  map.addEventListener("click", e => setPoint(e.clientX, e.clientY));

  document.getElementById("searchLocation").addEventListener("click", () => {
    const q = document.getElementById("locationSearch").value.trim();
    if (!q) { alert("Enter a location name first."); return; }
    setPoint(map.getBoundingClientRect().left + map.clientWidth * .5,
             map.getBoundingClientRect().top + map.clientHeight * .5);
    selected.textContent = q + " (demo location)";
  });

  document.getElementById("zoomIn").onclick = () => {
    zoom = Math.min(1.5, zoom + .1);
    map.querySelector(".map-grid").style.backgroundSize = (48 * zoom) + "px " + (48 * zoom) + "px";
  };
  document.getElementById("zoomOut").onclick = () => {
    zoom = Math.max(.7, zoom - .1);
    map.querySelector(".map-grid").style.backgroundSize = (48 * zoom) + "px " + (48 * zoom) + "px";
  };

  document.getElementById("surveyForm").addEventListener("submit", e => {
    e.preventDefault();
    if (!point) { alert("Click on the map to select a survey point first."); return; }

    const fromValue = combinedSchedule(fromTime);
    const toValue = combinedSchedule(toTime);
    const from = new Date(fromValue);
    const to = new Date(toValue);
    if (!fromValue || !toValue || Number.isNaN(from.getTime()) || Number.isNaN(to.getTime())) {
      alert("Please select the mission date, From Time and To Time.");
      return;
    }
    if (to <= from) {
      alert("To Time must be after From Time on the selected date.");
      validateScheduleOrder();
      toTime.focus();
      return;
    }

    const area = Number(document.getElementById("areaSize").value);
    const altitude = Number(document.getElementById("altitude").value);
    const overlap = Number(document.getElementById("overlap").value);
    const waypoints = Math.max(4, Math.round(area * 3 * (overlap / 70)));

    generated = {
      id: "SKY-" + Date.now().toString().slice(-6),
      name: document.getElementById("missionName").value.trim(),
      location: document.getElementById("locationSearch").value.trim() || "Selected map area",
      area, altitude, overlap, waypoints,
      latitude: Number(point.latitude),
      longitude: Number(point.longitude),
      status: "Pending",
      date: scheduleDate.value,
      scheduleFrom: fromValue,
      scheduleTo: toValue,
      scheduleDate: scheduleDate.value,
      scheduleFromDate: scheduleDate.value,
      scheduleFromTime: fromTime.value,
      scheduleToDate: scheduleDate.value,
      scheduleToTime: toTime.value,
      duration: `${Math.max(2, Math.round(waypoints * .35))} min`
    };

    const formatSchedule = value => new Date(value).toLocaleString();
    document.getElementById("waypointResult").innerHTML =
      `<span class="result-icon">✓</span><div><strong>${waypoints} waypoints generated</strong><p class="muted">Altitude ${altitude} m • Area ${area} ha • Coordinates ${point.latitude}, ${point.longitude}<br>From: ${formatSchedule(generated.scheduleFrom)}<br>To: ${formatSchedule(generated.scheduleTo)}</p></div>`;
    document.getElementById("saveMission").disabled = false;
  });

  document.getElementById("saveMission").addEventListener("click", () => {
    if (!generated) return;
    const missions = getMissions();
    missions.unshift(generated);
    saveMissions(missions);
    alert("Demo mission and schedule saved to this browser's history.");
    window.location.href = "history.html";
  });
});