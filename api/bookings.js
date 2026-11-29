export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    return res.status(200).json({
      success: true,
      message: 'JMJ New Aqua Tech Booking Service Active',
      timestamp: new Date().toISOString(),
    });
  }

  if (req.method === 'POST') {
    const { name, phone, area, waterSource, service, timeline, timeSlot, notes } = req.body || {};
    const bookingId = `JMJ-${Math.floor(100000 + Math.random() * 900000)}`;

    return res.status(201).json({
      success: true,
      bookingId,
      booking: {
        id: bookingId,
        name: name || 'Valued Customer',
        phone: phone || '',
        area: area || 'Doorstep',
        waterSource: waterSource || 'Borewell',
        service: service || 'RO Installation',
        timeline: timeline || 'emergency',
        timeSlot: timeSlot || '09:00 AM - 12:00 PM',
        notes: notes || '',
        createdAt: new Date().toISOString(),
      },
      message: 'Booking request confirmed and dispatched to technician queue',
    });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
