import express from "express";
import cors from "cors";
import { nanoid } from "nanoid";

const app = express();
app.use(cors());
app.use(express.json());

// Simple in-memory store
const events = [
  {
    id: "e1",
    title: "Sunset Hike",
    description: "Easy 5km hike with sunset views.",
    location: { name: "Green Hill Park", lat: 28.6139, lng: 77.209 },
    date: "2025-11-15T17:30:00.000Z",
    maxParticipants: 30,
    currentParticipants: 8,
  },
];

// Helpers
function haversineDistance(lat1, lon1, lat2, lon2) {
  const toRad = (v) => (v * Math.PI) / 180;
  const R = 6371; // km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

// Create event
app.post("/api/events", (req, res) => {
  const { title, description, location, date, maxParticipants } = req.body;
  if (!title || !location || !date || !maxParticipants) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const ev = {
    id: nanoid(),
    title,
    description: description || "",
    location,
    date,
    maxParticipants: Number(maxParticipants),
    currentParticipants: 0,
  };
  events.push(ev);
  res.status(201).json(ev);
});

// List events (optional filters: q, locationName, lat,lng,radiusKm)
app.get("/api/events", (req, res) => {
  const { q, locationName, lat, lng, radiusKm } = req.query;
  let results = events.slice();

  if (q) {
    const ql = q.toLowerCase();
    results = results.filter(
      (e) =>
        e.title.toLowerCase().includes(ql) ||
        (e.description || "").toLowerCase().includes(ql)
    );
  }

  if (locationName) {
    const ln = locationName.toLowerCase();
    results = results.filter(
      (e) =>
        e.location &&
        e.location.name &&
        e.location.name.toLowerCase().includes(ln)
    );
  }

  if (lat && lng && radiusKm) {
    const lat1 = Number(lat);
    const lon1 = Number(lng);
    results = results.filter((e) => {
      if (!e.location || e.location.lat == null || e.location.lng == null)
        return false;
      const d = haversineDistance(lat1, lon1, e.location.lat, e.location.lng);
      return d <= Number(radiusKm);
    });
  }

  res.json(results);
});

// Get single event
app.get("/api/events/:id", (req, res) => {
  const ev = events.find((e) => e.id === req.params.id);
  if (!ev) return res.status(404).json({ message: "Event not found" });
  res.json(ev);
});

// Optional: Join an event (bonus)
app.post("/api/events/:id/join", (req, res) => {
  const ev = events.find((e) => e.id === req.params.id);
  if (!ev) return res.status(404).json({ message: "Event not found" });
  if (ev.currentParticipants >= ev.maxParticipants)
    return res.status(400).json({ message: "Event full" });
  ev.currentParticipants += 1;
  res.json(ev);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend listening on ${PORT}`));
