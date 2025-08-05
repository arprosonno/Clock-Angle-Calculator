function calculateAngle() {
  const time = document.getElementById("timeInput").value;
  const result = document.getElementById("angleResult");

  if (!time) {
    result.innerText = "Please select a valid time.";
    return;
  }

  const [hourStr, minuteStr] = time.split(":");
  let hour = parseInt(hourStr);
  const minute = parseInt(minuteStr);

  hour = hour % 12;

  const hourAngle = 30 * hour + 0.5 * minute;
  const minuteAngle = 6 * minute;

  let angle = Math.abs(hourAngle - minuteAngle);
  angle = Math.min(angle, 360 - angle); // Smaller angle

  result.innerText = `⏱️ The angle is ${angle.toFixed(2)}°`;
}

function findTimes() {
  const angle = parseFloat(document.getElementById("angleInput").value);
  const results = document.getElementById("timeResults");

  if (isNaN(angle) || angle < 0 || angle > 180) {
    results.innerHTML = "<p>Please enter a valid angle between 0 and 180 degrees.</p>";
    return;
  }

  const possibleTimes = [];
  for (let h = 0; h < 12; h++) {
    for (let m = 0; m < 60; m++) {
      const hourAngle = 30 * h + 0.5 * m;
      const minuteAngle = 6 * m;
      let currentAngle = Math.abs(hourAngle - minuteAngle);
      currentAngle = Math.min(currentAngle, 360 - currentAngle);

      if (Math.abs(currentAngle - angle) < 0.5) {
        const hourFormatted = h === 0 ? 12 : h;
        const minuteFormatted = m.toString().padStart(2, "0");
        possibleTimes.push(`${hourFormatted}:${minuteFormatted}`);
      }
    }
  }

  if (possibleTimes.length === 0) {
    results.innerHTML = "<p>No exact match found.</p>";
  } else {
    results.innerHTML = `<p>🕒 Possible times: <br>${possibleTimes.join(" &nbsp; | &nbsp; ")}</p>`;
  }
}
