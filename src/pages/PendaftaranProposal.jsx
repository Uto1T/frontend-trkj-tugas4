import FormPendaftaran from "../components/FormPendaftaran";

function PendaftaranProposal() {
  return (
    <main className="registration-page">
      <h1>Pendaftaran Proposal</h1>
      <p>Silakan isi formulir pendaftaran proposal tugas akhir.</p>
      <FormPendaftaran endpoint="/api/pendaftaran/proposal" />
    </main>
  );
}

export default PendaftaranProposal;
