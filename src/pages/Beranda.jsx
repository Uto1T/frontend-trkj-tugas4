import Card from "../components/Card";

function Beranda() {
  return (
    <main>
      <h1>Selamat Datang di Website TRKJ</h1>

      <p>
        Program Studi Teknik Rekayasa Komputer
      </p>

      <section>
        <Card
          judul="Tentang TRKJ"
          deskripsi="Mengenal Program Studi Teknik Rekayasa Komputer."
        />

        <Card
          judul="Informasi Akademik"
          deskripsi="Informasi kegiatan dan layanan akademik TRKJ."
        />

        <Card
          judul="Layanan Mahasiswa"
          deskripsi="Informasi layanan untuk mahasiswa TRKJ."
        />
      </section>
    </main>
  );
}

export default Beranda;