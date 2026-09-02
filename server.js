const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch"); // Using node-fetch for compatibility with older Node versions
const https = require("https");

const app = express();

// Allow requests from your local HTML file
app.use(cors());
app.use(express.json());

// Create a custom agent to bypass self-signed certificate issues if any (common with some academic/internal endpoints)
const httpsAgent = new https.Agent({
  rejectUnauthorized: false,
});

function logRequestPrefix(employeeId, startDate, endDate) {
  return `[Scraper] EmployeeId=${employeeId} StartDate=${startDate} EndDate=${endDate}`;
}

function redactSensitiveData(value) {
  if (Array.isArray(value)) {
    return value.map(redactSensitiveData);
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, nestedValue]) => [
        key,
        /authorization|bearer|token|password|secret/i.test(key)
          ? "[REDACTED]"
          : redactSensitiveData(nestedValue),
      ]),
    );
  }

  return value;
}

function logReadable(label, value) {
  const safeValue = redactSensitiveData(value);
  const formattedValue =
    typeof safeValue === "string"
      ? safeValue
      : JSON.stringify(safeValue, null, 2);

  console.log(`\n========== ${label} ==========`);
  console.log(formattedValue);
  console.log("================================\n");
}

function parseResponseForLog(responseText) {
  try {
    return JSON.parse(responseText);
  } catch {
    return responseText;
  }
}

app.post("/api/scrape", async (req, res) => {
  const { employeeId, startDate, endDate, bearerToken } = req.body;

  logReadable("[Scraper] Payload received from frontend", req.body);

  if (!employeeId || !startDate || !endDate || !bearerToken) {
    console.warn("[Scraper] Rejected request: missing required parameters", {
      hasEmployeeId: Boolean(employeeId),
      hasStartDate: Boolean(startDate),
      hasEndDate: Boolean(endDate),
      hasBearerToken: Boolean(bearerToken),
    });
    return res.status(400).json({ error: "Missing required parameters" });
  }

  const url = `https://attendance.capu.edu.eg:5156/api/Attendance/calendar?EmployeeId=${employeeId}&StartDate=${startDate}&EndDate=${endDate}`;

  try {
    logReadable("[Scraper] Request sent to upstream API", {
      method: "GET",
      url,
      headers: {
        Authorization: `Bearer ${bearerToken}`,
        "Content-Type": "application/json",
      },
    });

    // Making the server-side request to bypass browser CORS
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${bearerToken}`,
        "Content-Type": "application/json",
      },
      agent: httpsAgent, // Helps prevent SSL certificate errors
    });

    console.log(
      `${logRequestPrefix(employeeId, startDate, endDate)} -> upstream status ${response.status} ${response.statusText}`,
    );

    const contentType = response.headers.get("content-type") || "unknown";
    console.log(
      `${logRequestPrefix(employeeId, startDate, endDate)} -> upstream content-type ${contentType}`,
    );

    const responseText = await response.text();

    if (!response.ok) {
      logReadable(
        "[Scraper] Error response received from upstream API",
        parseResponseForLog(responseText),
      );

      console.error(
        `${logRequestPrefix(employeeId, startDate, endDate)} -> upstream returned non-OK status`,
        {
          status: response.status,
          statusText: response.statusText,
          bodyPreview: responseText.slice(0, 1000),
        },
      );

      return res.status(502).json({
        status: response.status,
        message: "Upstream API returned a non-OK response",
        errors: {
          status: response.status,
          statusText: response.statusText,
          body: responseText,
        },
      });
    }

    let data;
    try {
      data = JSON.parse(responseText);
    } catch (parseError) {
      console.error(
        `${logRequestPrefix(employeeId, startDate, endDate)} -> failed to parse upstream JSON`,
        {
          errorName: parseError.name,
          errorMessage: parseError.message,
          bodyPreview: responseText.slice(0, 1000),
        },
      );

      return res.status(502).json({
        status: 502,
        message: "Upstream API returned invalid JSON",
        errors: {
          name: parseError.name,
          message: parseError.message,
          body: responseText,
        },
      });
    }

    logReadable("[Scraper] Response received from upstream API", data);

    // Pass the external API's response directly to our frontend
    res.json(data);
  } catch (error) {
    console.error(
      `${logRequestPrefix(employeeId, startDate, endDate)} -> network or fetch failure`,
      {
        errorName: error.name,
        errorMessage: error.message,
        errorCode: error.code,
        stack: error.stack,
      },
    );
    res.status(500).json({
      status: 500,
      message: "Error fetching data from the external API",
      errors: {
        name: error.name,
        message: error.message,
        code: error.code || null,
      },
    });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Scraping Proxy Server running on http://localhost:${PORT}`);
  console.log(
    `Make sure your frontend calls http://localhost:${PORT}/api/scrape`,
  );
  console.log(
    "[Scraper] Ready to accept POST requests with employeeId, startDate, endDate, and bearerToken",
  );
});
