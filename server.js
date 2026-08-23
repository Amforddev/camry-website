import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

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

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});
