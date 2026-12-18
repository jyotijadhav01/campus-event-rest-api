// Campus Events REST API
const express = require("express");
const app = express();
app.use(express.json());

// Data is kept in memory, so it resets when the server restarts
let events = [
  { id: 1, title: "Coding Contest", date: "2027-01-15", venue: "Lab 1" }
];
let nextId = 2;

const isValid = (b) => Boolean(b && b.title && b.date && b.venue);
const findEvent = (req) => events.find((e) => e.id === Number(req.params.id));

// Read all events
app.get("/api/events", (req, res) => res.json(events));

// Read one event
app.get("/api/events/:id", (req, res) => {
  const event = findEvent(req);
  if (!event) return res.status(404).json({ error: "Event not found" });
  res.json(event);
});

// Create an event
app.post("/api/events", (req, res) => {
  if (!isValid(req.body))
    return res.status(400).json({ error: "title, date and venue are required" });
  const { title, date, venue } = req.body;
  const event = { id: nextId++, title, date, venue };
  events.push(event);
  res.status(201).json(event);
});

// Update an event
app.put("/api/events/:id", (req, res) => {
  const event = findEvent(req);
  if (!event) return res.status(404).json({ error: "Event not found" });
  if (!isValid(req.body))
    return res.status(400).json({ error: "title, date and venue are required" });
  const { title, date, venue } = req.body;
  Object.assign(event, { title, date, venue });
  res.json(event);
});

// Delete an event
app.delete("/api/events/:id", (req, res) => {
  const event = findEvent(req);
  if (!event) return res.status(404).json({ error: "Event not found" });
  events = events.filter((e) => e !== event);
  res.status(204).send();
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));