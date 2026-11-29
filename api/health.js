export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.status(200).json({
    status: 'online',
    platform: 'Vercel Serverless',
    brand: 'JMJ New Aqua Tech',
    timestamp: new Date().toISOString(),
  });
}
