export default async function handler(req,res){
  // Proxy login to backend to set httpOnly cookie
  const backend = process.env.BACKEND_URL || 'http://localhost:4000';
  const r = await fetch(backend + '/api/auth/login', {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify(req.body)
  });
  const text = await r.text();
  res.status(r.status).send(text);
}
