import Card from '../components/Card';
import StatusData from '../components/StatusData';
import useApiData from '../hooks/useApiData';

function Dosen() {
  const { data, loading, error } = useApiData('/api/dosen');
  return (
    <main>
      <h1>Daftar Dosen</h1>
      <p>Informasi tenaga pengajar Program Studi TRKJ.</p>
      <StatusData loading={loading} error={error}>
        <section>
          {data?.map((dosen) => (
            <Card key={dosen.id} judul={dosen.nama} deskripsi={`${dosen.jabatan} — ${dosen.bidang}`} />
          ))}
        </section>
      </StatusData>
    </main>
  );
}

export default Dosen;
