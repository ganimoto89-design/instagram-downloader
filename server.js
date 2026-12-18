
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "10kb" }));
app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/api/status", (req, res) => {
  res.json({
    success: true,
    status: "online",
    name: "ClipVault",
    message: "ClipVault server is running"
  });
});

app.post("/api/preview", (req, res) => {
  const { url } = req.body || {};

  if (!url || typeof url !== "string") {
    return res.status(400).json({
      success: false,
      message: "Please enter a video URL."
    });
  }

  try {
    const parsed = new URL(url);

    if (
      parsed.protocol !== "https:" ||
      !["instagram.com", "www.instagram.com"].includes(parsed.hostname) ||
      !/^\/(reel|reels|p|tv)\//.test(parsed.pathname)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid Instagram URL."
      });
    }

    res.json({
      success: true,
      message: "Valid Instagram URL",
      url: parsed.toString()
    });

  } catch {
    res.status(400).json({
      success: false,
      message: "Invalid URL."
    });
  }
});

app.post("/api/download", (req, res) => {
  res.status(501).json({
    success: false,
    message: "Download provider is not connected yet."
  });
});

app.listen(PORT, () => {
  console.log("ClipVault running on port " + PORT);
});
