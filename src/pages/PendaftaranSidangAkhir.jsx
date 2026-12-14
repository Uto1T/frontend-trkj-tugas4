import FormPendaftaran from "../components/FormPendaftaran";

function PendaftaranSidangAkhir() {
  return (
    <main className="registration-page">
      <h1>Pendaftaran Sidang Akhir</h1>
      <p>Silakan isi formulir pendaftaran sidang akhir tugas.</p>
      <FormPendaftaran endpoint="/api/pendaftaran/sidang-akhir" />
    </main>
  );
}

export default PendaftaranSidangAkhir;
