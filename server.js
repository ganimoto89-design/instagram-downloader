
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
    message: "ClipVault Preview Server is running"
  });
});

// Instagram Reel Preview using Meta oEmbed
app.post("/api/preview", async (req, res) => {
  const { url } = req.body || {};

  if (!url || typeof url !== "string") {
    return res.status(400).json({
      success: false,
      message: "Please provide an Instagram URL."
    });
  }

  try {
    const parsed = new URL(url);

    if (
      parsed.protocol !== "https:" ||
      !["instagram.com", "www.instagram.com"].includes(parsed.hostname)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid Instagram URL."
      });
    }

    const apiUrl = new URL(
      "https://graph.facebook.com/v27.0/instagram_oembed"
    );

    apiUrl.searchParams.set("url", parsed.toString());
    apiUrl.searchParams.set("omitscript", "false");

    const response = await fetch(apiUrl);
    const data = await response.json();

    if (!response.ok) {
      return res.status(400).json({
        success: false,
        message: data.error?.message || "Instagram preview unavailable."
      });
    }

    return res.json({
      success: true,
      html: data.html
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Unable to load Instagram preview."
    });
  }
});

// Authorized downloads are not configured yet.
app.post("/api/download", (req, res) => {
  return res.status(501).json({
    success: false,
    message: "Authorized download service is not configured yet."
  });
});

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
