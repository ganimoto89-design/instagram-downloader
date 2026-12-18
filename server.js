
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
    name: "ClipVault"
  });
});

app.post("/api/preview", (req, res) => {
  const { url } = req.body || {};

  try {
    const parsed = new URL(url);

    if (
      parsed.protocol !== "https:" ||
      !["instagram.com", "www.instagram.com"].includes(parsed.hostname) ||
      !/^\/(reel|reels|p|tv)\//.test(parsed.pathname)
    ) {
      throw new Error("Invalid Instagram URL");
    }

    res.json({
      success: true,
      url: parsed.toString(),
      message: "Valid Instagram link"
    });
  } catch {
    res.status(400).json({
      success: false,
      message: "Please enter a valid Instagram Reel link."
    });
  }
});

app.post("/api/download", (req, res) => {
  res.status(501).json({
    success: false,
    message: "Download service not connected."
  });
});

app.listen(PORT, () => {
  console.log("ClipVault running on port " + PORT);
});
