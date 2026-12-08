import Card from "../components/Card";

function Karir() {
  return (
    <main>
      <h1>Informasi Karir</h1>

      <p>
        Informasi peluang karir dan lowongan pekerjaan untuk mahasiswa dan alumni TRKJ.
      </p>

      <section>
        <Card
          judul="Web Developer"
          deskripsi="Peluang karir sebagai pengembang website."
        />

        <Card
          judul="Network Administrator"
          deskripsi="Peluang karir dalam pengelolaan jaringan komputer."
        />

        <Card
          judul="IT Support"
          deskripsi="Peluang karir dalam bidang dukungan teknologi informasi."
        />
      </section>
    </main>
  );
}

export default Karir;