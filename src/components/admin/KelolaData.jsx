import { useState } from 'react';
import useApiData from '../../hooks/useApiData';
import StatusData from '../StatusData';
import Field from './Field';

// Dipakai bersama untuk Berita dan Karir; perbedaannya hanya di daftar field.
function KelolaData({ judul, endpoint, fields, kirim }) {
  const kosong = Object.fromEntries(fields.map((f) => [f.id, f.options?.[0] ?? '']));
  const { data, loading, error, muatUlang } = useApiData(endpoint);
  const [form, setForm] = useState(kosong);
  const [idEdit, setIdEdit] = useState(null);

  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function batal() {
    setIdEdit(null);
    setForm(kosong);
  }

  function edit(item) {
    setIdEdit(item.id);
    setForm(Object.fromEntries(
      fields.map((f) => [f.id, f.list ? item[f.id].join('\n') : item[f.id]])
    ));
    document.getElementById('form-admin')?.scrollIntoView({ behavior: 'smooth' });
  }

  async function simpan(e) {
    e.preventDefault();
    const body = { ...form };
    fields.filter((f) => f.list).forEach((f) => { body[f.id] = form[f.id].split('\n'); });
    const url = idEdit ? `${endpoint}/${idEdit}` : endpoint;
    if (await kirim(url, idEdit ? 'PUT' : 'POST', body)) {
      batal();
      muatUlang();
    }
  }

  async function hapus(item) {
    if (!window.confirm(`Hapus "${item[fields[0].id]}"?`)) return;
    if (await kirim(`${endpoint}/${item.id}`, 'DELETE')) {
      if (idEdit === item.id) batal();
      muatUlang();
    }
  }

  return (
    <>
      <form id="form-admin" onSubmit={simpan}>
        <h2>{idEdit ? 'Edit' : 'Tambah'} {judul}</h2>
        {fields.map((f) => <Field key={f.id} {...f} value={form[f.id]} onChange={ubah} />)}
        <button type="submit">{idEdit ? 'Simpan Perubahan' : 'Tambah'}</button>
        {idEdit && <button type="button" onClick={batal}>Batal</button>}
      </form>

      <StatusData loading={loading && !data} error={error}>
        <div className="info-panel tabel-wrap">
          <table>
            <thead>
              <tr>{fields.map((f) => <th key={f.id}>{f.kolom ?? f.label}</th>)}<th>Aksi</th></tr>
            </thead>
            <tbody>
              {data?.map((item) => (
                <tr key={item.id}>
                  {fields.map((f) => <td key={f.id}>{f.list ? item[f.id].join(', ') : item[f.id]}</td>)}
                  <td>
                    <div className="aksi">
                      <button type="button" className="btn" onClick={() => edit(item)}>Edit</button>
                      <button type="button" className="btn btn-hapus" onClick={() => hapus(item)}>Hapus</button>
                    </div>
                  </td>
                </tr>
              ))}
              {data?.length === 0 && <tr><td colSpan={fields.length + 1}>Belum ada data.</td></tr>}
            </tbody>
          </table>
        </div>
      </StatusData>
    </>
  );
}

export default KelolaData;
