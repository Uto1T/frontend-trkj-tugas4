import { useState } from "react";

function FormPendaftaran() {
  const [terkirim, setTerkirim] = useState(false);

/** @param {import("react").FormEvent<HTMLFormElement>} e */
function handleSubmit(e) {
  e.preventDefault();
  setTerkirim(true);
}

  return (
    <form onSubmit={handleSubmit}>
      <h2>Formulir Pendaftaran</h2>

      <label>Nama</label>
      <input type="text" placeholder="Masukkan nama" required />

      <label>NIM</label>
      <input type="text" placeholder="Masukkan NIM" required />

      <label>Judul</label>
      <input type="text" placeholder="Masukkan judul" required />

      <label>Dosen Pembimbing</label>
      <input type="text" placeholder="Masukkan nama dosen" required />

      <button type="submit">Kirim</button>

      {terkirim && <p>Data terkirim</p>}
    </form>
  );
}

export default FormPendaftaran;