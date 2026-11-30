import { useEffect, useState } from 'react';

// Every request goes to /api on the same address the page came from.
// nginx (see nginx.conf) forwards /api to the backend.

const CATEGORIES = ['Electrical', 'Plumbing', 'Wi-Fi', 'Furniture', 'Mess', 'Other'];

export default function App() {
  const [complaints, setComplaints] = useState([]);
  const [version, setVersion] = useState(null);
  const [error, setError] = useState('');
  const [room, setRoom] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [description, setDescription] = useState('');

  async function load() {
    try {
      const v = await fetch('/api/version');
      if (!v.ok) throw new Error(`GET /api/version returned ${v.status}`);
      setVersion(await v.json());

      const c = await fetch('/api/complaints');
      if (!c.ok) throw new Error(`GET /api/complaints returned ${c.status}`);
      setComplaints(await c.json());
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  async function addComplaint(e) {
    e.preventDefault();
    const res = await fetch('/api/complaints', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ room, category, description }),
    });
    if (!res.ok) {
      setError(`POST /api/complaints returned ${res.status}`);
      return;
    }
    setRoom('');
    setCategory(CATEGORIES[0]);
    setDescription('');
    load();
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <main>
      <header>
        <h1>Hostel Complaints</h1>
        {version && (
          <p className="version">
            Backend <strong>{version.version}</strong> · served by {version.host}
          </p>
        )}
      </header>

      {error && <p className="error">Cannot reach the backend: {error}</p>}

      <form onSubmit={addComplaint}>
        <input placeholder="Room (e.g. A-104)" value={room} onChange={(e) => setRoom(e.target.value)} required />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <input placeholder="What is wrong?" value={description} onChange={(e) => setDescription(e.target.value)} required />
        <button type="submit">Raise complaint</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Room</th>
            <th>Category</th>
            <th>Description</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.room}</td>
              <td>{c.category}</td>
              <td>{c.description}</td>
              <td className={c.status}>{c.status === 'resolved' ? 'Resolved' : 'Open'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="refresh" onClick={load}>Refresh</button>
    </main>
  );
}
