const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/api/status", (req, res) => {
  res.json({
    status: "online",
    message: "Instagram Downloader is running"
  });
});

// Download only content the user owns or is authorized to download.
app.post("/api/download", (req, res) => {
  const { url, authorized } = req.body || {};

  if (!url || typeof url !== "string") {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid video URL."
    });
  }

  let parsedUrl;

  try {
    parsedUrl = new URL(url);
  } catch {
    return res.status(400).json({
      success: false,
      message: "Invalid URL."
    });
  }

  if (
    parsedUrl.protocol !== "https:" ||
    !["www.instagram.com", "instagram.com"].includes(parsedUrl.hostname)
  ) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid Instagram URL."
    });
  }

  if (authorized !== true) {
    return res.status(403).json({
      success: false,
      message: "Please confirm you own this content or have permission to download it."
    });
  }

  return res.status(501).json({
    success: false,
    message: "Authorized download service is not configured yet."
  });
});

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});

