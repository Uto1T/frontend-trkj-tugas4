import Card from "../components/Card";

function Yudisium() {
  return (
    <main>
      <h1>Informasi Yudisium</h1>

      <p>
        Informasi pelaksanaan yudisium bagi mahasiswa Program Studi TRKJ.
      </p>

      <section>
        <Card
          judul="Periode Yudisium"
          deskripsi="Informasi periode pelaksanaan yudisium."
        />

        <Card
          judul="Persyaratan Yudisium"
          deskripsi="Informasi persyaratan yang harus dipenuhi mahasiswa."
        />

        <Card
          judul="Jadwal Yudisium"
          deskripsi="Informasi jadwal dan lokasi pelaksanaan yudisium."
        />
      </section>
    </main>
  );
}

export default Yudisium;