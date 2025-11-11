// server.js
import express from "express";
import cors from "cors";

const app = express();
const PORT = 8000;

app.use(cors());
app.use(express.json());

// in-memory data
let hosts = [
  { gpn: "43746091", name: "MUHAMMAD AZLAN BIN HASSAN" },
  { gpn: "43746115", name: "CHEW SHI DA, ERIC" },
  { gpn: "43746222", name: "Tan, Debbie" },
  { gpn: "43746333", name: "Lee, Glennond" },
  { gpn: "43746444", name: "Wong, Josiah" },
  { gpn: "43746555", name: "Gan, Kai Xian" },
];

let events = [];

// GET hosts
app.get("/api/hosts", (req, res) => {
  res.json({ hosts });
});

// GET events
app.get("/api/events", (req, res) => {
  res.json({ events });
});

// POST new event
app.post("/api/events", (req, res) => {
  const event = req.body;
  if (!event.eventTitle || !event.eventHost || !event.eventDate) {
    return res.status(400).json({ message: "Missing required fields" });
  }
  const newEvent = {
    id: events.length ? Math.max(...events.map((e) => e.id)) + 1 : 1,
    status: event.status || "Open",
    eventDate: event.eventDate,
    rsvpBy: event.rsvpBy || null,
    eventTitle: event.eventTitle,
    eventHost: event.eventHost,
    eventLocation: event.eventLocation || "",
    pax: event.pax || 0,
  };
  events.push(newEvent);
  res.status(201).json(newEvent);
});

// DELETE event
app.delete("/api/events/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const exists = events.find((e) => e.id === id);
  if (!exists) return res.status(404).json({ message: "Event not found" });

  events = events.filter((e) => e.id !== id);
  res.json({ message: "Event deleted successfully" });
});

// Root
app.get("/", (req, res) => res.send("Backend running"));

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
