let rawData = [];
const EXPECTED_HOURS_PER_WORKDAY = 8;
const WORKDAY_MINUTES = EXPECTED_HOURS_PER_WORKDAY * 60;

function parseTimeString(str) {
  if (!str) return null;
  const match = str.match(/(\d{2}):(\d{2})/);
  if (match) {
    return { hour: parseInt(match[1], 10), minute: parseInt(match[2], 10) };
  }
  return null;
}

function format12Hour(timeObj) {
  if (!timeObj) return "";
  let { hour, minute } = timeObj;
  const ampm = hour >= 12 ? "PM" : "AM";
  hour = hour % 12;
  hour = hour ? hour : 12;
  const minStr = minute < 10 ? "0" + minute : minute;
  return `${hour}:${minStr} ${ampm}`;
}

function calculateDiffMinutes(inTime, outTime) {
  if (!inTime || !outTime) return 0;
  const inMins = inTime.hour * 60 + inTime.minute;
  const outMins = outTime.hour * 60 + outTime.minute;
  return Math.max(0, outMins - inMins);
}

function formatHours(totalMinutes) {
  const isNegative = totalMinutes < 0;
  const absMins = Math.abs(totalMinutes);
  const h = Math.floor(absMins / 60);
  const m = absMins % 60;
  const prefix = isNegative ? "-" : "";
  return `${prefix}${h}h ${m}m`;
}

document.addEventListener("DOMContentLoaded", () => {
  const tableBody = document.querySelector("#attendanceTable tbody");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const monthIndicator = document.getElementById("monthIndicator");

  let currentIndex = 0;

  function renderData(index) {
    tableBody.innerHTML = "";
    let totalWorkedMinutes = 0;
    let expectedWorkMinutes = 0;
    let absenceDaysCount = 0;

    if (rawData.length === 0) return;

    const monthData = rawData[index];

    // Set an indicator based on the first valid date of this object
    const dates = Object.keys(monthData);
    if (dates.length > 0) {
      const firstDate = new Date(dates[0]);
      monthIndicator.textContent = firstDate.toLocaleString("default", {
        month: "long",
        year: "numeric",
      });
    } else {
      monthIndicator.textContent = `Record ${index + 1}`;
    }

    for (const [date, info] of Object.entries(monthData)) {
      const inTime = parseTimeString(info.checkIn);
      const outTime = parseTimeString(info.checkOut);

      let workedMinutes = calculateDiffMinutes(inTime, outTime);
      let currentExpectedMinutes = 0;

      let expectedMinutesForDay = WORKDAY_MINUTES;
      // Ramadan special case: 9 AM to 3 PM (6 hours)
      if (date >= "2026-02-19" && date <= "2026-03-18") {
        expectedMinutesForDay = 6 * 60;
      }

      if (info.dayType === "absent") {
        absenceDaysCount++;
        currentExpectedMinutes = 0; // Absence expects no hours, preventing automatic undertime deduction
      } else if (info.dayType === "workday") {
        currentExpectedMinutes = expectedMinutesForDay;
      }

      totalWorkedMinutes += workedMinutes;
      expectedWorkMinutes += currentExpectedMinutes;

      let overtimeMinutes = workedMinutes - currentExpectedMinutes;

      let inDisplay = format12Hour(inTime) || info.checkIn;
      let outDisplay = format12Hour(outTime) || info.checkOut;

      let overtimeColorClass = "";
      let overtimeStr = "";

      if (info.dayType === "absent") {
        overtimeStr = "0h 0m";
        overtimeColorClass = "";
      } else {
        if (overtimeMinutes > 0) {
          overtimeStr = `+${formatHours(overtimeMinutes)}`;
          overtimeColorClass = "text-green";
        } else if (overtimeMinutes < 0) {
          overtimeStr = `${formatHours(overtimeMinutes)}`;
          overtimeColorClass = "text-red";
        } else {
          overtimeStr = "0h 0m";
        }

        if (info.dayType !== "workday" && info.dayType !== "absent") {
          overtimeStr = "-";
          overtimeColorClass = "";
        }
      }

      let displayedWorkedHours = "-";
      if (info.dayType === "absent") {
        displayedWorkedHours = "0h 0m";
      } else if (workedMinutes > 0) {
        displayedWorkedHours = formatHours(workedMinutes);
      }

      const tr = document.createElement("tr");
      tr.innerHTML = `
                <td>${date}</td>
                <td>${info.dayType}</td>
                <td>${inDisplay}</td>
                <td>${outDisplay}</td>
                <td>${displayedWorkedHours}</td>
                <td class="${overtimeColorClass}">${overtimeStr}</td>
            `;
      tableBody.appendChild(tr);
    }

    const overtimeTotal = totalWorkedMinutes - expectedWorkMinutes;
    document.getElementById("totalExpected").textContent =
      formatHours(expectedWorkMinutes);
    document.getElementById("totalWorked").textContent =
      formatHours(totalWorkedMinutes);

    const overtimeEl = document.getElementById("totalOvertime");
    overtimeEl.textContent =
      (overtimeTotal >= 0 ? "+" : "") + formatHours(overtimeTotal);
    overtimeEl.className =
      overtimeTotal >= 0 ? "text-green font-bold" : "text-red font-bold";

    document.getElementById("totalAbsence").textContent = absenceDaysCount;

    // Update button states
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === rawData.length - 1;
  }

  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      renderData(currentIndex);
    }
  });

  nextBtn.addEventListener("click", () => {
    if (currentIndex < rawData.length - 1) {
      currentIndex++;
      renderData(currentIndex);
    }
  });

  const searchBtn = document.getElementById("searchBtn");
  searchBtn.addEventListener("click", async () => {
    const employeeId = document.getElementById("employeeId").value;
    const startDate = document.getElementById("startDate").value;
    const endDate = document.getElementById("endDate").value;
    const bearerToken = document.getElementById("bearerToken").value;

    if (!bearerToken) {
      alert("Please enter a Bearer Token");
      return;
    }

    // Call our local proxy server to bypass CORS instead of directly hitting the endpoint
    const url = `http://localhost:3000/api/scrape`;

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          employeeId,
          startDate,
          endDate,
          bearerToken,
        }),
      });

      const data = await response.json();

      if (data.status === 200 && data.data) {
        // Replace existing data with the fetched data
        // API returns a single object containing the date objects like local json.
        // We wrap it in an array to match original structure
        rawData = [data.data];
        currentIndex = 0;
        renderData(currentIndex);
      } else {
        alert("Failed to retrieve data: " + (data.message || "Unknown error"));
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      alert("Error fetching data. Check console for details.");
    }
  });

  // Initial render
  renderData(currentIndex);
});
