import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav>
      <h2>TRKJ</h2>

      <ul>
        <li>
          <Link to="/">Beranda</Link>
        </li>

        <li>
          <Link to="/dosen">Dosen</Link>
        </li>

        <li>
          <Link to="/berita">Berita</Link>
        </li>

        <li>
          <Link to="/karir">Karir</Link>
        </li>

        <li>
          <Link to="/admin">Admin</Link>
        </li>

        <li className={dropdownOpen ? "dropdown dropdown-open" : "dropdown"}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            Tugas Akhir
          </button>

          {dropdownOpen && (
            <ul className="dropdown-menu">
              <li>
                <Link to="/pedoman" onClick={() => setDropdownOpen(false)}>
                  Pedoman
                </Link>
              </li>

              <li>
                <Link to="/pendaftaran-proposal" onClick={() => setDropdownOpen(false)}>
                  Pendaftaran Proposal
                </Link>
              </li>

              <li>
                <Link to="/pendaftaran-sidang-akhir" onClick={() => setDropdownOpen(false)}>
                  Pendaftaran Sidang Akhir
                </Link>
              </li>

              <li>
                <Link to="/sidang-tutup" onClick={() => setDropdownOpen(false)}>
                  Sidang Tutup
                </Link>
              </li>

              <li>
                <Link to="/yudisium" onClick={() => setDropdownOpen(false)}>
                  Yudisium
                </Link>
              </li>
            </ul>
          )}
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;