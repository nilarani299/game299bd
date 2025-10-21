import useSWR from 'swr';

const fetcher = (url) => fetch(url).then(r => r.json());

export default function Dashboard(){
  const { data: me, error: meErr } = useSWR('/api/me', fetcher);
  const { data: settings } = useSWR('/api/settings', fetcher);

  if (meErr) return <div className="container"><p>Unauthorized. Please <a href="/admin/login">login</a>.</p></div>;
  if (!me) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      <h1>Admin Dashboard</h1>
      <p>Welcome, {me.name || me.email} (role: {me.role})</p>
      <section style={{marginTop:20}}>
        <h3>Site Settings</h3>
        <p>Site name: {settings?.siteName}</p>
        <p>Primary color: <span style={{color: settings?.primaryColor}}>{settings?.primaryColor}</span></p>
        <p>Open AdminJS panel: <a href="http://localhost:4000/admin" target="_blank" rel="noreferrer">/admin</a></p>
      </section>
    </div>
  );
}
