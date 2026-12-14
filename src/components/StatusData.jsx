function StatusData({ loading, error, children }) {
  if (loading) return <p role="status">Memuat...</p>;
  if (error) return <p className="error-message" role="alert">Gagal memuat data: {error}</p>;
  return children;
}

export default StatusData;
