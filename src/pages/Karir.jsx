import { useMemo, useState } from 'react';
import Card from '../components/Card';
import StatusData from '../components/StatusData';
import useApiData from '../hooks/useApiData';

function Karir() {
  const { data, loading, error } = useApiData('/api/karir');
  const [kataKunci, setKataKunci] = useState('');
  const hasilPencarian = useMemo(() => {
    const daftar = Array.isArray(data) ? data : [];
    const kata = kataKunci.trim().toLowerCase();
    if (!kata) return daftar;
    return daftar.filter((item) =>
      `${item.posisi} ${item.perusahaan}`.toLowerCase().includes(kata)
    );
  }, [data, kataKunci]);

  return (
    <main>
      <h1>Informasi Karir</h1>
      <p>Informasi peluang karir dan lowongan pekerjaan untuk mahasiswa dan alumni TRKJ.</p>
      <label htmlFor="cari-karir">Cari berdasarkan posisi atau perusahaan</label>
      <input
        id="cari-karir"
        className="search-input"
        type="search"
        value={kataKunci}
        onChange={(event) => setKataKunci(event.target.value)}
        placeholder="Contoh: Web Developer atau PT Teknologi Nusantara"
      />
      <StatusData loading={loading} error={error}>
        {hasilPencarian.length > 0 ? (
          <section>
            {hasilPencarian.map((item) => (
              <Card
                key={item.id}
                judul={item.posisi}
                deskripsi={`${item.perusahaan} • ${item.lokasi}. Status: ${item.status}. Kualifikasi: ${item.kualifikasi.join(', ')}.`}
              />
            ))}
          </section>
        ) : (
          <p>Tidak ada lowongan yang cocok dengan pencarian.</p>
        )}
      </StatusData>
    </main>
  );
}

export default Karir;
