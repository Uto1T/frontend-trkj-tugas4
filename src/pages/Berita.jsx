import Card from '../components/Card';
import StatusData from '../components/StatusData';
import useApiData from '../hooks/useApiData';

function Berita() {
  const { data, loading, error } = useApiData('/api/berita');
  return (
    <main>
      <h1>Berita dan Informasi</h1>
      <p>Informasi terbaru seputar kegiatan Program Studi TRKJ.</p>
      <StatusData loading={loading} error={error}>
        <section>
          {data?.map((item) => (
            <Card key={item.id} judul={item.judul} deskripsi={`${item.tanggal} • ${item.kategori}. ${item.isi}`} />
          ))}
        </section>
      </StatusData>
    </main>
  );
}

export default Berita;
