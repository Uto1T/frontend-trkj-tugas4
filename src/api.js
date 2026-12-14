// Saat frontend dan backend dijalankan pada perangkat yang sama, gunakan localhost.
export const API_BASE_URL = 'http://localhost:3000';

export async function ambilData(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
  const hasil = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(hasil.message || `Permintaan gagal (${response.status})`);
    error.status = response.status;
    throw error;
  }

  return hasil;
}
