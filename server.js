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

app.post("/api/scrape", async (req, res) => {
  const { employeeId, startDate, endDate, bearerToken } = req.body;

  if (!employeeId || !startDate || !endDate || !bearerToken) {
    return res.status(400).json({ error: "Missing required parameters" });
  }

  const url = `https://attendance.capu.edu.eg:5156/api/Attendance/calendar?EmployeeId=${employeeId}&StartDate=${startDate}&EndDate=${endDate}`;

  try {
    console.log(`[Scraper] Fetching data for Employee: ${employeeId}...`);

    // Making the server-side request to bypass browser CORS
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${bearerToken}`,
        "Content-Type": "application/json",
      },
      agent: httpsAgent, // Helps prevent SSL certificate errors
    });

    const data = await response.json();

    // Pass the external API's response directly to our frontend
    res.json(data);
  } catch (error) {
    console.error("[Scraper] Error fetching data:", error.message);
    res.status(500).json({
      status: 500,
      message: "Error fetching data from the external API",
      errors: error.message,
    });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Scraping Proxy Server running on http://localhost:${PORT}`);
  console.log(
    `Make sure your frontend calls http://localhost:${PORT}/api/scrape`,
  );
});
