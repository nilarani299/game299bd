import { useState } from 'react';
import Router from 'next/router';

export default function AdminLogin(){
  const [email,setEmail] = useState('admin@game299bd.com');
  const [password,setPassword] = useState('admin123');
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState(null);

  async function submit(e){
    e.preventDefault();
    setLoading(true);
    setError(null);
    try{
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ email, password })
      });
      if(res.ok){
        Router.push('/admin/dashboard');
      } else {
        const j = await res.json();
        setError(j.error || 'Login failed');
      }
    } catch(err){
      setError('Network error');
    } finally { setLoading(false); }
  }

  return (
    <div className="container">
      <h1>Admin Login — game299bd</h1>
      <form onSubmit={submit} style={{maxWidth:400}}>
        <label>Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} />
        <label>Password</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button type="submit" disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
        {error && <p style={{color:'red'}}>{error}</p>}
      </form>
      <p style={{marginTop:20}}>Default admin credentials are in README (change after first login).</p>
    </div>
  );
}
