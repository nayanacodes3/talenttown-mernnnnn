import { useEffect, useState } from 'react';
import { api } from '../api.js';
import ConnectModal from '../components/ConnectModal.jsx';

const CATEGORIES = ['All', 'Music', 'Visual Arts', 'Dance', 'Comedy'];

export default function Home() {
  const [talents, setTalents] = useState([]);
  const [category, setCategory] = useState('All');
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(async () => {
      try {
        const params = new URLSearchParams({ category, q });
        setTalents(await api('/api/talents?' + params));
        setError('');
      } catch (e) { setError(e.message); }
      setLoading(false);
    }, 250);
    return () => clearTimeout(t);
  }, [category, q]);

  return (
    <>
      <section className="hero">
        <h1>Your city is full of people worth watching.</h1>
        <p>Find local musicians, painters, dancers and comedians, then book them for your next event.</p>
        <input className="search" placeholder="Search by name or city" value={q} onChange={e => setQ(e.target.value)} />
        <div className="pills">
          {CATEGORIES.map(c => (
            <button key={c} className={'pill' + (c === category ? ' on' : '')} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
      </section>

      <section className="wrap">
        {error && <p className="msg err">{error}</p>}
        {loading && !talents.length && <p className="muted">Loading artists...</p>}
        {!loading && !error && !talents.length && <p className="muted">No artists match that search. Try another city or category.</p>}
        <div className="grid">
          {talents.map(t => (
            <article className="card" key={t._id}>
              {t.imageUrl ? <img src={t.imageUrl} alt={t.name} loading="lazy" onError={e => { e.target.style.display = 'none'; }} /> : <div className="noimg">{t.name[0]}</div>}
              <div className="body">
                <span className="tag">{t.category}</span>
                <h3>{t.name}</h3>
                <p className="sub">{t.talentType} in {t.city}</p>
                <p>{t.bio}</p>
                <div className="row">
                  {t.workLink ? <a className="link" href={t.workLink} target="_blank" rel="noreferrer">View work</a> : <span />}
                  <button className="btn ink" onClick={() => setSelected(t)}>Connect / Book Artist</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      {selected && <ConnectModal talent={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
