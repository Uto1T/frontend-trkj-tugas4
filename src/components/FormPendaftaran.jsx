import { useState } from 'react';
import { ambilData } from '../api';

function FormPendaftaran({ endpoint }) {
  const [form, setForm] = useState({ nama: '', nim: '', judul: '', dosenPembimbing: '' });
  const [loading, setLoading] = useState(false);
  const [pesan, setPesan] = useState('');
  const [error, setError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((sebelumnya) => ({ ...sebelumnya, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setPesan('');
    setError('');

    try {
      const hasil = await ambilData(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setPesan(hasil.message || 'Data berhasil dikirim.');
      setForm({ nama: '', nim: '', judul: '', dosenPembimbing: '' });
    } catch (err) {
      setError(err.message || 'Data gagal dikirim. Periksa koneksi backend.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Formulir Pendaftaran</h2>
      <label htmlFor="nama">Nama</label>
      <input id="nama" name="nama" value={form.nama} onChange={handleChange} placeholder="Masukkan nama" required />
      <label htmlFor="nim">NIM</label>
      <input id="nim" name="nim" value={form.nim} onChange={handleChange} placeholder="Masukkan NIM" required />
      <label htmlFor="judul">Judul</label>
      <input id="judul" name="judul" value={form.judul} onChange={handleChange} placeholder="Masukkan judul" required />
      <label htmlFor="dosenPembimbing">Dosen Pembimbing</label>
      <input id="dosenPembimbing" name="dosenPembimbing" value={form.dosenPembimbing} onChange={handleChange} placeholder="Masukkan nama dosen" required />
      <button type="submit" disabled={loading}>{loading ? 'Mengirim...' : 'Kirim'}</button>
      {pesan && <p className="success-message" role="status">{pesan}</p>}
      {error && <p className="error-message" role="alert">{error}</p>}
    </form>
  );
}

export default FormPendaftaran;
