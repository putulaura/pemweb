"use client";

import { useEffect, useState } from "react";
import KartuMatkul from "../components/KartuMatkul";
import styles from "../components/kartu.module.css";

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

  const [form, setForm] = useState({
    kode: "",
    nama: "",
    sks: "",
  });

  const [errors, setErrors] = useState({});
  const [pesan, setPesan] = useState("");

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

  async function tambahMatkul(e) {
    e.preventDefault();
    setErrors({});
    setPesan("");

    try {
      const response = await fetch("http://127.0.0.1:8000/matkul", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          sks: Number(form.sks),
        }),
      });

      const data = await response.json();

      if (response.status === 422) {
        const kesalahan = {};

        data.detail.forEach((item) => {
          const kolom = item.loc[item.loc.length - 1];
          kesalahan[kolom] = item.msg;
        });

        setErrors(kesalahan);
        return;
      }

      if (!response.ok) {
        setPesan(data.detail || "Gagal menambahkan mata kuliah.");
        return;
      }

      setMatkul((lama) => [...lama, data]);
      setForm({ kode: "", nama: "", sks: "" });
      setPesan("Mata kuliah berhasil ditambahkan.");
    } catch {
      setPesan("Tidak bisa terhubung ke server.");
    }
  }

  return (
    <main>
      <h1>Mata kuliah</h1>

      <p>
        Total SKS: {totalSKS} / {batasSKS}
      </p>

      {memuat && <p>Memuat data...</p>}
      {error && <p>{error}</p>}

      {matkul.map((m) => (
        <div key={m.kode}>
          <KartuMatkul kode={m.kode} nama={m.nama} sks={m.sks} />
          <button onClick={() => ambilMatkul(m)}>Ambil mata kuliah</button>
        </div>
      ))}

      <hr />
      <section className={styles.kartu}>
        <h2>Tambah Mata Kuliah</h2>

        <form onSubmit={tambahMatkul}>
          <div>
            <label>Kode Mata Kuliah</label>
            <br />
            <input
              type="text"
              value={form.kode}
              onChange={(e) => setForm({ ...form, kode: e.target.value })}
            />
            {errors.kode && <p style={{ color: "red" }}>{errors.kode}</p>}
          </div>

          <div>
            <label>Nama Mata Kuliah</label>
            <br />
            <input
              type="text"
              value={form.nama}
              onChange={(e) => setForm({ ...form, nama: e.target.value })}
            />
            {errors.nama && <p style={{ color: "red" }}>{errors.nama}</p>}
          </div>

          <div>
            <label>SKS</label>
            <br />
            <input
              type="number"
              value={form.sks}
              onChange={(e) => setForm({ ...form, sks: e.target.value })}
            />
            {errors.sks && <p style={{ color: "red" }}>{errors.sks}</p>}
          </div>

          <button type="submit">Tambah Mata Kuliah</button>
        </form>

        {pesan && <p>{pesan}</p>}
      </section>
    </main>
  );
}
