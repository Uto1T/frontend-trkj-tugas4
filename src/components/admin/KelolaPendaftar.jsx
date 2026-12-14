import useApiData from '../../hooks/useApiData';
import StatusData from '../StatusData';

const JENIS = [
  ['proposal', 'Proposal'],
  ['sidang-akhir', 'Sidang Akhir'],
  ['sidang-tutup', 'Sidang Tutup'],
];

function KelolaPendaftar({ kirim, opsi }) {
  const { data, loading, error, muatUlang } = useApiData('/api/pendaftaran', opsi);

  async function ubahStatus(jenis, id, status) {
    if (await kirim(`/api/pendaftaran/${jenis}/${id}`, 'PATCH', { status })) muatUlang();
  }

  async function hapus(jenis, item) {
    if (!window.confirm(`Hapus pendaftaran ${item.nama}?`)) return;
    if (await kirim(`/api/pendaftaran/${jenis}/${item.id}`, 'DELETE')) muatUlang();
  }

  return (
    <StatusData loading={loading && !data} error={error}>
      <button type="button" className="btn btn-sekunder" onClick={muatUlang}>Muat ulang</button>
      {JENIS.map(([jenis, label]) => (
        <div key={jenis} className="info-panel">
          <h2>Pendaftar {label} ({data?.[jenis].length ?? 0})</h2>
          <div className="tabel-wrap">
            <table>
              <thead>
                <tr><th>Nama</th><th>NIM</th><th>Judul</th><th>Dosen Pembimbing</th><th>Status</th><th>Aksi</th></tr>
              </thead>
              <tbody>
                {data?.[jenis].map((item) => (
                  <tr key={item.id}>
                    <td>{item.nama}</td>
                    <td>{item.nim}</td>
                    <td>{item.judul}</td>
                    <td>{item.dosenPembimbing}</td>
                    <td>
                      <select
                        className={`status status-${item.status.toLowerCase()}`}
                        aria-label={`Status ${item.nama}`}
                        value={item.status}
                        onChange={(e) => ubahStatus(jenis, item.id, e.target.value)}
                      >
                        <option>Menunggu</option>
                        <option>Disetujui</option>
                        <option>Ditolak</option>
                      </select>
                    </td>
                    <td><button type="button" className="btn btn-hapus" onClick={() => hapus(jenis, item)}>Hapus</button></td>
                  </tr>
                ))}
                {data?.[jenis].length === 0 && <tr><td colSpan="6">Belum ada pendaftar.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </StatusData>
  );
}

export default KelolaPendaftar;
