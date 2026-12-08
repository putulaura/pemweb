-- Bagian 1 Nomor 1: Membuat database
-- Database: krs_124140021

-- Membuat tabel
CREATE TABLE mahasiswa (
  id SERIAL PRIMARY KEY,
  nim CHAR(9) UNIQUE NOT NULL,
  nama TEXT NOT NULL
);

CREATE TABLE matkul (
  id SERIAL PRIMARY KEY,
  kode VARCHAR(12) UNIQUE NOT NULL,
  nama TEXT NOT NULL,
  sks INT NOT NULL CHECK (sks BETWEEN 1 AND 6)
);

CREATE TABLE krs (
  mahasiswa_id INT REFERENCES mahasiswa(id) ON DELETE CASCADE,
  matkul_id INT REFERENCES matkul(id),
  semester INT NOT NULL,
  PRIMARY KEY (mahasiswa_id, matkul_id, semester)
);

-- Memasukkan data awal
INSERT INTO mahasiswa (nim, nama) VALUES
  ('124140101', 'Rani'), ('124140102', 'Bima'), ('124150103', 'Sari');

INSERT INTO matkul (kode, nama, sks) VALUES
  ('IF25-22014', 'Pengembangan Aplikasi Web', 3),
  ('IF25-22017', 'Pengembangan Aplikasi Mobile', 3),
  ('IF25-21012', 'Basis Data', 3),
  ('IF25-21020', 'Jaringan Komputer', 3),
  ('IF25-21099', 'Kerja Praktik', 2);

INSERT INTO krs (mahasiswa_id, matkul_id, semester) VALUES
  (1, 1, 3), (1, 2, 3), (1, 3, 3),
  (2, 1, 3), (2, 4, 3), (3, 3, 3);

-- Bagian 1 Nomor 2: Menambahkan mahasiswa dan mengambil 3 mata kuliah

INSERT INTO mahasiswa (nim, nama)
VALUES ('124140021', 'Putu Laura Claudia Ardani');

INSERT INTO krs (mahasiswa_id, matkul_id, semester)
SELECT m.id, mk.id, 3
FROM mahasiswa m
CROSS JOIN matkul mk
WHERE m.nim = '124140021'
AND mk.kode IN (
    'IF25-22014',
    'IF25-22017',
    'IF25-21012'
);

-- Mengecek KRS mahasiswa semester 3
SELECT m.nim, m.nama, mk.kode,
       mk.nama AS mata_kuliah, mk.sks, k.semester
FROM krs k
JOIN mahasiswa m ON k.mahasiswa_id = m.id
JOIN matkul mk ON k.matkul_id = mk.id
WHERE m.nim = '124140021'
AND k.semester = 3;

-- Bagian 1 Nomor 3: Menampilkan seluruh KRS semester 3

SELECT
    m.nim,
    m.nama,
    mk.kode,
    mk.nama AS mata_kuliah,
    mk.sks,
    k.semester
FROM krs k
JOIN mahasiswa m ON k.mahasiswa_id = m.id
JOIN matkul mk ON k.matkul_id = mk.id
WHERE k.semester = 3;

-- Bagian 1 Nomor 4: Menghitung total SKS setiap mahasiswa

SELECT
    m.nim,
    m.nama,
    SUM(mk.sks) AS total_sks
FROM krs k
JOIN mahasiswa m ON k.mahasiswa_id = m.id
JOIN matkul mk ON k.matkul_id = mk.id
GROUP BY m.nim, m.nama
HAVING SUM(mk.sks) > 6;