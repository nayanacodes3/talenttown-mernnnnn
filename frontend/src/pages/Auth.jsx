import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../AuthContext.jsx';

export default function Auth({ mode }) {
  const signup = mode === 'signup';
  const [f, setF] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const set = k => e => setF({ ...f, [k]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const data = await api(signup ? '/api/auth/signup' : '/api/auth/login', { method: 'POST', body: f });
      login(data);
      navigate('/dashboard');
    } catch (err) { setError(err.message); }
    setBusy(false);
  };

  return (
    <form className="panel narrow" onSubmit={submit}>
      <h2>{signup ? 'Create your artist account' : 'Welcome back'}</h2>
      {signup && <label>Your name<input required value={f.name} onChange={set('name')} /></label>}
      <label>Email<input required type="email" value={f.email} onChange={set('email')} /></label>
      <label>Password<input required type="password" minLength="6" value={f.password} onChange={set('password')} /></label>
      {error && <p className="msg err">{error}</p>}
      <button className="btn gold wide" disabled={busy}>{busy ? 'Please wait...' : signup ? 'Sign up' : 'Log in'}</button>
      <p className="muted center">
        {signup ? <>Already have an account? <Link to="/login">Log in</Link></> : <>New here? <Link to="/signup">Create an account</Link></>}
      </p>
    </form>
  );
}
