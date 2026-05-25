export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method === 'POST') {
    return res.status(200).json({ ok: true, message: 'Lead captured' });
  }
  if (req.method === 'GET') {
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="scorekeeper-leads.csv"');
    return res.status(200).send('Name,Email,Source,Timestamp\n');
  }
  return res.status(405).send('Method not allowed');
}
