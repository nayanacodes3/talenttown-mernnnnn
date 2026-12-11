import { useState } from 'react';
import { api } from '../api.js';

export default function ConnectModal({ talent, onClose }) {
  const [f, setF] = useState({ senderName: '', senderEmail: '', eventDate: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [busy, setBusy] = useState(false);
  const set = k => e => setF({ ...f, [k]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    setBusy(true);
    setStatus({ type: '', text: '' });
    try {
      await api(`/api/talents/${talent._id}/inquiries`, { method: 'POST', body: f });
      setStatus({ type: 'ok', text: `Sent! ${talent.name} will see your request in their dashboard.` });
      setF({ senderName: '', senderEmail: '', eventDate: '', message: '' });
    } catch (err) {
      setStatus({ type: 'err', text: err.message });
    }
    setBusy(false);
  };

  return (
    <div className="overlay" onClick={onClose}>
      <form className="modal" onClick={e => e.stopPropagation()} onSubmit={submit}>
        <h2>Book {talent.name}</h2>
        <p className="muted">{talent.talentType} in {talent.city}</p>
        <label>Your name<input required value={f.senderName} onChange={set('senderName')} /></label>
        <label>Your email<input required type="email" value={f.senderEmail} onChange={set('senderEmail')} /></label>
        <label>Event date (optional)<input type="date" value={f.eventDate} onChange={set('eventDate')} /></label>
        <label>Message<textarea required rows="4" maxLength="1000" value={f.message} onChange={set('message')} placeholder="Tell them about your event, venue and budget" /></label>
        {status.text && <p className={status.type === 'ok' ? 'msg ok' : 'msg err'}>{status.text}</p>}
        <div className="row">
          <button type="button" className="btn ghost dark" onClick={onClose}>Close</button>
          <button className="btn gold" disabled={busy}>{busy ? 'Sending...' : 'Send request'}</button>
        </div>
      </form>
    </div>
  );
}
