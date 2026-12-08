import Card from "../components/Card";

function Pedoman() {
  return (
    <main className="halaman-pedoman">
      <h1>Pedoman Tugas Akhir</h1>

      <p>
        Panduan pelaksanaan dan penyelesaian tugas akhir mahasiswa TRKJ.
      </p>

      <section className="pedoman-grid">
        <Card
          judul="Tahap 1: Pengajuan Judul"
          deskripsi="Mahasiswa mengajukan judul tugas akhir."
        />

        <Card
          judul="Tahap 2: Pendaftaran Proposal"
          deskripsi="Mahasiswa mendaftarkan proposal tugas akhir."
        />

        <Card
          judul="Tahap 3: Seminar Proposal"
          deskripsi="Mahasiswa mempresentasikan proposal penelitian."
        />

        <Card
          judul="Tahap 4: Pengerjaan Tugas Akhir"
          deskripsi="Mahasiswa melaksanakan penelitian dan menyusun laporan."
        />

        <Card
          judul="Tahap 5: Sidang Akhir"
          deskripsi="Mahasiswa mempresentasikan hasil tugas akhir."
        />
      </section>
    </main>
  );
}

export default Pedoman;