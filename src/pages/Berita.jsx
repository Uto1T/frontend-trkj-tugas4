import Card from "../components/Card";

function Berita() {
  return (
    <main>
      <h1>Berita dan Informasi</h1>

      <p>
        Informasi terbaru seputar kegiatan Program Studi TRKJ.
      </p>

      <section>
        <Card
          judul="Berita Akademik"
          deskripsi="Informasi terbaru mengenai kegiatan akademik."
        />

        <Card
          judul="Kegiatan Mahasiswa"
          deskripsi="Berbagai kegiatan mahasiswa Program Studi TRKJ."
        />

        <Card
          judul="Pengumuman"
          deskripsi="Pengumuman penting untuk mahasiswa TRKJ."
        />
      </section>
    </main>
  );
}

export default Berita;