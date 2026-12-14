import { useMemo, useState } from 'react';
import { ambilData } from '../api';
import LoginAdmin from '../components/admin/LoginAdmin';
import KelolaPendaftar from '../components/admin/KelolaPendaftar';
import KelolaData from '../components/admin/KelolaData';
import KelolaYudisium from '../components/admin/KelolaYudisium';

const FIELD_BERITA = [
  { id: 'judul', label: 'Judul' },
  { id: 'tanggal', label: 'Tanggal', type: 'date' },
  { id: 'kategori', label: 'Kategori' },
  { id: 'isi', label: 'Isi', type: 'textarea' },
];

const FIELD_KARIR = [
  { id: 'posisi', label: 'Posisi' },
  { id: 'perusahaan', label: 'Perusahaan' },
  { id: 'lokasi', label: 'Lokasi' },
  { id: 'kualifikasi', label: 'Kualifikasi (satu per baris)', kolom: 'Kualifikasi', type: 'textarea', list: true },
  { id: 'status', label: 'Status', type: 'select', options: ['Dibuka', 'Ditutup'] },
];

const TAB = ['Pendaftar', 'Berita', 'Karir', 'Yudisium'];

function Admin() {
  const [token, setToken] = useState(() => sessionStorage.getItem('token') || '');
  const [tab, setTab] = useState(TAB[0]);
  const [notif, setNotif] = useState({ teks: '', gagal: false });
  const [pesanLogin, setPesanLogin] = useState('');
  const opsi = useMemo(() => ({ headers: { Authorization: `Bearer ${token}` } }), [token]);

  function masuk(tokenBaru) {
    sessionStorage.setItem('token', tokenBaru);
    setToken(tokenBaru);
    setPesanLogin('');
    setNotif({ teks: '', gagal: false });
  }

  function keluar(pesan = '') {
    sessionStorage.removeItem('token');
    setToken('');
    setPesanLogin(pesan);
  }

  // Mengirim perubahan ke backend. Mengembalikan true jika berhasil.
  async function kirim(endpoint, method, body) {
    try {
      const hasil = await ambilData(endpoint, {
        method,
        headers: { ...opsi.headers, 'Content-Type': 'application/json' },
        body: body && JSON.stringify(body),
      });
      setNotif({ teks: hasil.message, gagal: false });
      return true;
    } catch (err) {
      if (err.status === 401) keluar(err.message);
      else setNotif({ teks: err.message, gagal: true });
      return false;
    }
  }

  // Cek token lama (misalnya setelah server backend dimulai ulang).
  async function pilihTab(nama) {
    setTab(nama);
    setNotif({ teks: '', gagal: false });
    try {
      await ambilData('/api/pendaftaran', opsi);
    } catch (err) {
      if (err.status === 401) keluar(err.message);
    }
  }

  if (!token) {
    return (
      <main className="registration-page">
        <h1>Halaman Admin</h1>
        <LoginAdmin onLogin={masuk} pesanAwal={pesanLogin} />
      </main>
    );
  }

  return (
    <main className="admin">
      <h1>Halaman Admin</h1>
      <div className="admin-tab">
        {TAB.map((nama) => (
          <button key={nama} type="button" className={`btn ${tab === nama ? '' : 'btn-sekunder'}`} onClick={() => pilihTab(nama)}>
            {nama}
          </button>
        ))}
        <button type="button" className="btn btn-hapus" onClick={() => keluar()}>Keluar</button>
      </div>

      {notif.teks && (
        <p className={notif.gagal ? 'error-message' : 'success-message'} role="status">{notif.teks}</p>
      )}

      {tab === 'Pendaftar' && <KelolaPendaftar kirim={kirim} opsi={opsi} />}
      {tab === 'Berita' && <KelolaData key="berita" judul="Berita" endpoint="/api/berita" fields={FIELD_BERITA} kirim={kirim} />}
      {tab === 'Karir' && <KelolaData key="karir" judul="Karir" endpoint="/api/karir" fields={FIELD_KARIR} kirim={kirim} />}
      {tab === 'Yudisium' && <KelolaYudisium kirim={kirim} />}
    </main>
  );
}

export default Admin;
