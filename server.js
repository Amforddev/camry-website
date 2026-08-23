import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.post("/api/reserve", (req, res) => {
  const { ref, email, org, cart } = req.body || {};
  if (!email) return res.status(400).json({ error: "Email is required" });
  const reservationRef = ref || ("CAMRY-B01-" + Math.random().toString(36).substring(2, 7).toUpperCase());
  return res.status(200).json({
    success: true,
    message: "Batch 01 reservation confirmed",
    ref: reservationRef,
    email,
    org: org || null,
    items: cart?.length || 0,
    timestamp: Date.now()
  });
});

app.post("/api/waitlist", (req, res) => {
  const { email } = req.body || {};
  if (!email) return res.status(400).json({ error: "Email is required" });
  return res.status(200).json({
    success: true,
    message: "Added to Camry Batch 01 waitlist",
    email,
    timestamp: Date.now()
  });
});

// Serve static assets from project root
app.use(express.static(__dirname));

// Also serve the legacy folder if requested
app.use("/Camry AI Website (1)", express.static(path.join(__dirname, "Camry AI Website (1)")));

// Explicit routes for common pages
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/waitlist", (req, res) => {
  res.sendFile(path.join(__dirname, "Camry Waitlist.dc.html"));
});

app.get("/deck", (req, res) => {
  res.sendFile(path.join(__dirname, "Camry Pitch Deck.dc.html"));
});

app.get("/pitch-deck", (req, res) => {
  res.sendFile(path.join(__dirname, "Camry Pitch Deck.dc.html"));
});

// Fallback to index.html
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

export default app;
