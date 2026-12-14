
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Beranda from "./pages/Beranda";
import Dosen from "./pages/Dosen";
import Berita from "./pages/Berita";
import Karir from "./pages/Karir";
import Pedoman from "./pages/Pedoman";
import PendaftaranProposal from "./pages/PendaftaranProposal";
import PendaftaranSidangAkhir from "./pages/PendaftaranSidangAkhir";
import SidangTutup from "./pages/SidangTutup";
import Yudisium from "./pages/Yudisium";
import Admin from "./pages/Admin";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route path="/dosen" element={<Dosen />} />
        <Route path="/berita" element={<Berita />} />
        <Route path="/karir" element={<Karir />} />
        <Route path="/pedoman" element={<Pedoman />} />
        <Route path="/pendaftaran-proposal" element={<PendaftaranProposal />} />
        <Route path="/pendaftaran-sidang-akhir" element={<PendaftaranSidangAkhir />} />
        <Route path="/sidang-tutup" element={<SidangTutup />} />
        <Route path="/yudisium" element={<Yudisium />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;