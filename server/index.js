import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const DATA_DIR = path.join(__dirname, 'data');
const BOOKINGS_FILE = path.join(DATA_DIR, 'bookings.json');

// Ensure data directory and bookings file exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(BOOKINGS_FILE)) {
  fs.writeFileSync(BOOKINGS_FILE, JSON.stringify([], null, 2), 'utf-8');
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    brand: 'JMJ New Aqua Tech',
    timestamp: new Date().toISOString(),
  });
});

// Get all bookings
app.get('/api/bookings', (req, res) => {
  try {
    const rawData = fs.readFileSync(BOOKINGS_FILE, 'utf-8');
    const bookings = JSON.parse(rawData || '[]');
    res.json({ success: true, count: bookings.length, bookings });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to read bookings' });
  }
});

// Create new booking
app.post('/api/bookings', (req, res) => {
  try {
    const { name, phone, area, waterSource, service, timeline, timeSlot, notes } = req.body;

    const bookingId = `JMJ-${Math.floor(100000 + Math.random() * 900000)}`;
    const newBooking = {
      id: bookingId,
      name: name || 'Valued Customer',
      phone: phone || '',
      area: area || 'Chennai & Suburbs',
      waterSource: waterSource || 'Borewell',
      service: service || 'RO Installation / Service',
      timeline: timeline || 'emergency',
      timeSlot: timeSlot || '09:00 AM - 12:00 PM',
      notes: notes || '',
      status: 'pending_dispatch',
      createdAt: new Date().toISOString(),
    };

    const rawData = fs.readFileSync(BOOKINGS_FILE, 'utf-8');
    const bookings = JSON.parse(rawData || '[]');
    bookings.unshift(newBooking);

    fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2), 'utf-8');

    console.log(`[JMJ Aqua Tech] New Booking Received: ${bookingId} - ${newBooking.name} (${newBooking.phone})`);

    res.status(201).json({
      success: true,
      bookingId,
      booking: newBooking,
      message: 'Booking request confirmed and dispatched to technician queue',
    });
  } catch (err) {
    console.error('[JMJ Aqua Tech] Error saving booking:', err);
    res.status(500).json({ success: false, error: 'Failed to process booking' });
  }
});

// Serve frontend static files
const distPath = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  // Catch-all route to serve SPA index.html
  app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api')) {
      return res.sendFile(path.join(distPath, 'index.html'));
    }
    next();
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 JMJ New Aqua Tech Server running on http://0.0.0.0:${PORT}`);
  console.log(`📡 API Endpoints:`);
  console.log(`   - POST /api/bookings`);
  console.log(`   - GET  /api/bookings`);
  console.log(`   - GET  /api/health`);
});
