import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useAuth } from '../AuthContext.jsx';

const EMPTY = { name: '', talentType: '', category: 'Music', city: '', bio: '', workLink: '', imageUrl: '' };

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [f, setF] = useState({ ...EMPTY, name: user?.name || '' });
  const [exists, setExists] = useState(false);
  const [inquiries, setInquiries] = useState([]);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(true);
  const set = k => e => setF({ ...f, [k]: e.target.value });

  const handle = err => {
    if (err.status === 401) logout();
    setMsg({ type: 'err', text: err.message });
  };

  const load = async () => {
    try {
      const mine = await api('/api/talents/mine');
      if (mine) {
        setExists(true);
        setF({ name: mine.name, talentType: mine.talentType, category: mine.category, city: mine.city, bio: mine.bio, workLink: mine.workLink, imageUrl: mine.imageUrl });
      }
      setInquiries(await api('/api/inquiries/mine'));
    } catch (err) { handle(err); }
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const save = async e => {
    e.preventDefault();
    setMsg({ type: '', text: '' });
    try {
      await api('/api/talents/mine', { method: 'PUT', body: f });
      setExists(true);
      setMsg({ type: 'ok', text: 'Saved. Your card is live on the home page.' });
    } catch (err) { handle(err); }
  };

  const remove = async () => {
    if (!window.confirm('Delete your listing? This also removes its booking requests.')) return;
    try {
      await api('/api/talents/mine', { method: 'DELETE' });
      setExists(false);
      setInquiries([]);
      setF({ ...EMPTY, name: user?.name || '' });
      setMsg({ type: 'ok', text: 'Your listing was deleted.' });
    } catch (err) { handle(err); }
  };

  if (loading) return <p className="muted center pad">Loading...</p>;

  return (
    <div className="wrap two">
      <form className="panel" onSubmit={save}>
        <h2>{exists ? 'Update your showcase card' : 'Create your showcase card'}</h2>
        <label>Name or stage name<input required value={f.name} onChange={set('name')} /></label>
        <label>What you do<input required value={f.talentType} onChange={set('talentType')} placeholder="e.g. Tabla player, Muralist, Stand-up comedian" /></label>
        <label>Category
          <select value={f.category} onChange={set('category')}>
            {['Music', 'Visual Arts', 'Dance', 'Comedy'].map(c => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label>City<input required value={f.city} onChange={set('city')} /></label>
        <label>Short bio<textarea required rows="4" maxLength="500" value={f.bio} onChange={set('bio')} /></label>
        <label>Link to your work (YouTube, Instagram, portfolio)<input type="url" value={f.workLink} onChange={set('workLink')} placeholder="https://" /></label>
        <label>Photo URL (optional)<input type="url" value={f.imageUrl} onChange={set('imageUrl')} placeholder="https://" /></label>
        {msg.text && <p className={msg.type === 'ok' ? 'msg ok' : 'msg err'}>{msg.text}</p>}
        <div className="row">
          {exists ? <button type="button" className="btn danger" onClick={remove}>Delete listing</button> : <span />}
          <button className="btn gold">{exists ? 'Save changes' : 'Publish card'}</button>
        </div>
      </form>

      <section className="panel">
        <h2>Booking requests ({inquiries.length})</h2>
        {!exists && <p className="muted">Publish your card to start receiving requests.</p>}
        {exists && !inquiries.length && <p className="muted">No requests yet. Share your card with event organizers.</p>}
        {inquiries.map(i => (
          <div className="inq" key={i._id}>
            <strong>{i.senderName}</strong> <a href={'mailto:' + i.senderEmail}>{i.senderEmail}</a>
            {i.eventDate && <div className="sub">Event date: {i.eventDate}</div>}
            <p>{i.message}</p>
            <div className="sub">{new Date(i.createdAt).toLocaleString()}</div>
          </div>
        ))}
      </section>
    </div>
  );
}
