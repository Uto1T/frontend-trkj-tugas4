import { useState } from 'react';
import { ambilData } from '../../api';

function LoginAdmin({ onLogin, pesanAwal }) {
  const [akun, setAkun] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const ubah = (e) => setAkun({ ...akun, [e.target.name]: e.target.value });

  async function kirim(e) {
    e.preventDefault();
    setError('');
    try {
      const hasil = await ambilData('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(akun),
      });
      onLogin(hasil.data.token);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={kirim}>
      <h2>Login Admin</h2>
      <label htmlFor="username">Username</label>
      <input id="username" name="username" value={akun.username} onChange={ubah} required />
      <label htmlFor="password">Password</label>
      <input id="password" name="password" type="password" value={akun.password} onChange={ubah} required />
      <button type="submit">Masuk</button>
      {(error || pesanAwal) && <p className="error-message" role="alert">{error || pesanAwal}</p>}
    </form>
  );
}

export default LoginAdmin;
