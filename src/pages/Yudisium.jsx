import Card from '../components/Card';
import StatusData from '../components/StatusData';
import useApiData from '../hooks/useApiData';

function Yudisium() {
  const { data, loading, error } = useApiData('/api/yudisium');
  return (
    <main>
      <h1>Informasi Yudisium</h1>
      <p>Informasi pelaksanaan yudisium bagi mahasiswa Program Studi TRKJ.</p>
      <StatusData loading={loading} error={error}>
        {data && (
          <>
            <section>
              <Card judul="Periode Yudisium" deskripsi={`${data.namaKegiatan} — ${data.periode}`} />
              <Card judul="Persyaratan Yudisium" deskripsi={data.persyaratan.join(' • ')} />
              <Card judul="Jadwal Yudisium" deskripsi={`${data.jadwal.tanggal}, ${data.jadwal.waktu}, ${data.jadwal.lokasi}. Status: ${data.status}.`} />
            </section>
            <p className="info-panel">{data.deskripsi}</p>
          </>
        )}
      </StatusData>
    </main>
  );
}

export default Yudisium;
