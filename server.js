
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "10kb" }));
app.use(express.static(__dirname));

// Backend status
app.get("/api/status", (req, res) => {
  res.json({
    status: "online",
    message: "Instagram Downloader backend is running"
  });
});

// Download API
app.post("/api/download", async (req, res) => {
  try {
    const { url } = req.body || {};

    if (!url) {
      return res.status(400).json({
        success: false,
        message: "Please provide an Instagram URL."
      });
    }

    let parsed;

    try {
      parsed = new URL(url);
    } catch {
      return res.status(400).json({
        success: false,
        message: "Invalid URL."
      });
    }

    if (
      parsed.protocol !== "https:" ||
      !["instagram.com", "www.instagram.com"].includes(parsed.hostname)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid Instagram URL."
      });
    }

    return res.status(501).json({
      success: false,
      message: "Download service is not configured yet. Only authorized content can be processed."
    });

  } catch (error) {
    console.error("Download API error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error. Please try again later."
    });
  }
});

// Homepage
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
