import { useEffect, useState } from 'react';
import { ambilData } from '../api';

// Objek kosong tetap, agar useEffect tidak berjalan berulang.
const TANPA_OPSI = {};

export default function useApiData(endpoint, opsi = TANPA_OPSI) {
  const [versi, setVersi] = useState(0);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function muatData() {
      setLoading(true);
      setError('');
      try {
        const hasil = await ambilData(endpoint, { ...opsi, signal: controller.signal });
        setData(hasil.data);
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message || 'Gagal memuat data.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    muatData();
    return () => controller.abort();
  }, [endpoint, opsi, versi]);

  return { data, loading, error, muatUlang: () => setVersi((v) => v + 1) };
}
