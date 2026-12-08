import Card from "../components/Card";

function Dosen() {
  return (
    <main>
      <h1>Daftar Dosen</h1>

      <p>
        Informasi tenaga pengajar Program Studi TRKJ.
      </p>

      <section>
        <Card
          judul="Nama Dosen 1"
          deskripsi="Informasi dosen pertama."
        />

        <Card
          judul="Nama Dosen 2"
          deskripsi="Informasi dosen kedua."
        />

        <Card
          judul="Nama Dosen 3"
          deskripsi="Informasi dosen ketiga."
        />
      </section>
    </main>
  );
}

export default Dosen;