"use client";

import { useEffect, useState } from "react";
import KartuMatkul from "../components/KartuMatkul";

// TODO 1.2: tampilkan 3 + (A mod 3) KartuMatkul dengan map dan key
const matkulAwal = [
  { kode: "IF25-22014", nama: "Pengembangan Aplikasi Web", sks: 3 },
];

// TODO 2: tombol Ambil mata kuliah, total SKS di atas, batas 20 + B SKS (butuh "use client")
const batasSKS = 22;

// TODO 3: ganti array tetap dengan data dari /matkul.json (useEffect, teks memuat, pesan gagal)

export default function Beranda() {
  const [matkul, setMatkul] = useState(matkulAwal);
  const [pilihan, setPilihan] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/matkul")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Gagal mengambil data");
        }
        return response.json();
      })
      .then((data) => {
        setMatkul(data);
        setMemuat(false);
      })
      .catch(() => {
        setError("Data mata kuliah gagal dimuat.");
        setMemuat(false);
      });
  }, []);

  const totalSKS = pilihan.reduce((total, m) => total + m.sks, 0);

  function ambilMatkul(m) {
    setPilihan((pilihanLama) => {
      if (pilihanLama.some((item) => item.kode === m.kode)) {
        return pilihanLama;
      }

      const total = pilihanLama.reduce((jumlah, item) => jumlah + item.sks, 0);

      if (total + m.sks > batasSKS) {
        alert("Jumlah SKS melebihi batas 22 SKS.");
        return pilihanLama;
      }

      return [...pilihanLama, m];
    });
  }

  return (
    <main>
      <h1>Mata kuliah</h1>

      <p>
        Total SKS: {totalSKS} / {batasSKS}
      </p>

      {memuat && <p>Memuat data...</p>}
      {error && <p>{error}</p>}

      {matkul.slice(0, 4).map((m) => (
        <div key={m.kode}>
          <KartuMatkul kode={m.kode} nama={m.nama} sks={m.sks} />
          <button onClick={() => ambilMatkul(m)}>Ambil mata kuliah</button>
        </div>
      ))}
    </main>
  );
}
