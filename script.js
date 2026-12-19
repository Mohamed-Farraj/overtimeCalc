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

function logClientError(context, error, extra = {}) {
  console.group(`[Attendance Client] ${context}`);
  console.error("name:", error?.name);
  console.error("message:", error?.message);
  if (error?.code) {
    console.error("code:", error.code);
  }
  if (error?.stack) {
    console.error("stack:", error.stack);
  }
  if (Object.keys(extra).length > 0) {
    console.error("extra:", extra);
  }
  console.groupEnd();
}

document.addEventListener("DOMContentLoaded", () => {
  const tableBody = document.querySelector("#attendanceTable tbody");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const monthIndicator = document.getElementById("monthIndicator");
  const startDateInput = document.getElementById("startDate");
  const endDateInput = document.getElementById("endDate");

  const today = new Date();
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  const formatDateInputValue = (date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

  startDateInput.value = formatDateInputValue(monthStart);
  endDateInput.value = formatDateInputValue(monthEnd);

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
    const startDate = startDateInput.value;
    const endDate = endDateInput.value;
    const bearerToken = document.getElementById("bearerToken").value;

    if (!bearerToken) {
      alert("Please enter a Bearer Token");
      return;
    }

    // Call our local proxy server to bypass CORS instead of directly hitting the endpoint
    const url = `http://localhost:3000/api/scrape`;

    console.info("[Attendance Client] Sending scrape request", {
      proxyUrl: url,
      employeeId,
      startDate,
      endDate,
      bearerTokenProvided: Boolean(bearerToken),
    });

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

      console.info("[Attendance Client] Proxy response received", {
        ok: response.ok,
        status: response.status,
        statusText: response.statusText,
        contentType: response.headers.get("content-type"),
      });

      const responseText = await response.text();
      console.info(
        "[Attendance Client] Raw proxy response preview",
        responseText.slice(0, 1000),
      );

      let data;
      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch (parseError) {
        logClientError("Failed to parse proxy JSON response", parseError, {
          responseTextPreview: responseText.slice(0, 1000),
        });
        alert(
          "Proxy returned invalid JSON. Check the browser console and server terminal.",
        );
        return;
      }

      if (!response.ok) {
        console.error(
          "[Attendance Client] Proxy returned HTTP error payload",
          data,
        );
        alert(
          `Proxy error (${response.status}): ${data.message || response.statusText || "Unknown error"}`,
        );
        return;
      }

      if (data.status === 200 && data.data) {
        // Replace existing data with the fetched data
        // API returns a single object containing the date objects like local json.
        // We wrap it in an array to match original structure
        rawData = [data.data];
        console.info(
          "[Attendance Client] Attendance data loaded successfully",
          {
            dateCount: Object.keys(data.data).length,
            topLevelKeys: Object.keys(data.data).slice(0, 10),
          },
        );
        currentIndex = 0;
        renderData(currentIndex);
      } else {
        console.error("[Attendance Client] Unexpected payload shape", data);
        alert(`Failed to retrieve data: ${data.message || "Unknown error"}`);
      }
    } catch (error) {
      logClientError("Fetch to local proxy failed", error, {
        proxyUrl: url,
        likelyCause:
          "Connection error usually means the local Node proxy is not running, port 3000 is blocked, or the browser cannot reach localhost.",
      });
      alert(
        `Failed to retrieve data. Check console/terminal. ${error?.message ? `Details: ${error.message}` : ""}`,
      );
    }
  });

  // Initial render
  renderData(currentIndex);
});
