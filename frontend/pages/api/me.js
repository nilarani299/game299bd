export default async function handler(req,res){
  const backend = process.env.BACKEND_URL || 'http://localhost:4000';
  // forward cookies for auth
  const r = await fetch(backend + '/api/me', {
    headers: {
      cookie: req.headers.cookie || '',
      authorization: req.headers.authorization || ''
    }
  });
  const json = await r.json().catch(()=>null);
  res.status(r.status).json(json);
}
