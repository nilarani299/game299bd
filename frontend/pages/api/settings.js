export default async function handler(req, res) {
  const backend = process.env.BACKEND_URL || 'http://localhost:4000';
  const r = await fetch(backend + '/api/settings');
  const json = await r.json();
  res.status(200).json(json);
}
