import FormPendaftaran from "../components/FormPendaftaran";

function SidangTutup() {
  return (
    <main className="registration-page">
      <h1>Sidang Tutup</h1>
      <p>Silakan isi formulir pendaftaran sidang tutup tugas akhir.</p>
      <FormPendaftaran endpoint="/api/pendaftaran/sidang-tutup" />
    </main>
  );
}

export default SidangTutup;
