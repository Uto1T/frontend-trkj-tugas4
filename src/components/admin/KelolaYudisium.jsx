import { useState } from 'react';
import useApiData from '../../hooks/useApiData';
import StatusData from '../StatusData';
import Field from './Field';

function FormYudisium({ awal, kirim }) {
  const [form, setForm] = useState({
    tanggal: awal.jadwal.tanggal,
    lokasi: awal.jadwal.lokasi,
    persyaratan: awal.persyaratan.join('\n'),
  });
  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function simpan(e) {
    e.preventDefault();
    kirim('/api/yudisium', 'PUT', { ...form, persyaratan: form.persyaratan.split('\n') });
  }

  return (
    <form onSubmit={simpan}>
      <h2>Info Yudisium</h2>
      <Field id="tanggal" label="Tanggal" type="date" value={form.tanggal} onChange={ubah} />
      <Field id="lokasi" label="Tempat" value={form.lokasi} onChange={ubah} />
      <Field id="persyaratan" label="Syarat (satu per baris)" type="textarea" value={form.persyaratan} onChange={ubah} />
      <button type="submit">Simpan</button>
    </form>
  );
}

function KelolaYudisium({ kirim }) {
  const { data, loading, error } = useApiData('/api/yudisium');
  return (
    <StatusData loading={loading} error={error}>
      {data && <FormYudisium awal={data} kirim={kirim} />}
    </StatusData>
  );
}

export default KelolaYudisium;
