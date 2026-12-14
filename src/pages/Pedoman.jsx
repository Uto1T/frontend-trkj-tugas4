import Card from '../components/Card';
import StatusData from '../components/StatusData';
import useApiData from '../hooks/useApiData';

function Pedoman() {
  const { data, loading, error } = useApiData('/api/pedoman');
  return (
    <main className="halaman-pedoman">
      <h1>{data?.judul || 'Pedoman Tugas Akhir'}</h1>
      <p>{data?.deskripsi || 'Panduan pelaksanaan dan penyelesaian tugas akhir mahasiswa TRKJ.'}</p>
      <StatusData loading={loading} error={error}>
        <section className="pedoman-grid">
          {data?.tahapan?.map((tahap) => (
            <Card key={tahap.nomor} judul={`Tahap ${tahap.nomor}: ${tahap.nama}`} deskripsi={tahap.keterangan} />
          ))}
        </section>
        {data?.ketentuan?.length > 0 && (
          <div className="info-panel">
            <h2>Ketentuan</h2>
            <ul>{data.ketentuan.map((item, index) => <li key={index}>{item}</li>)}</ul>
          </div>
        )}
      </StatusData>
    </main>
  );
}

export default Pedoman;
