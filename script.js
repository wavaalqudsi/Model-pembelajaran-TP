/* ==========================================================================
   DataBengkel Edisi Pemula v3.0 — Guided Database Learning Engine
   Ramah Siswa Kelas X SMK • Tanpa Beban Ketik Berlebih • 100% Sesuai Modul Ajar
   ========================================================================== */

const STORAGE_KEY = "databengkel_pemula_v3_0_state";
const K3LH_INTERVAL_MS = 20 * 60 * 1000;

/* ==================== 3 SOAL PEMANASAN RAMAH PEMULA (TAHAP 1A) ==================== */
const WARMUP_QUESTIONS = [
  {
    id: "wq_elemen",
    question: "1. Di dalam sebuah tabel, satu baris data lengkap milik satu siswa (misal: NIS, Nama, Kelas, No HP) disebut...",
    options: [
      { val: "", label: "-- Pilih Jawaban --" },
      { val: "Field", label: "Field (1 Kolom Saja)" },
      { val: "Record", label: "Record (1 Baris Utuh)" },
      { val: "File", label: "File (1 Map Tabel)" }
    ],
    answer: "Record"
  },
  {
    id: "wq_skema",
    question: "2. Tampilan aplikasi untuk Siswa berbeda dengan tampilan untuk Admin/Petugas. Pengaturan tampilan pengguna ini disebut...",
    options: [
      { val: "", label: "-- Pilih Jawaban --" },
      { val: "penyimpanan", label: "Skema Penyimpanan (Harddisk)" },
      { val: "konseptual", label: "Skema Konseptual (Relasi Tabel)" },
      { val: "eksternal", label: "Skema Eksternal (Tampilan Pengguna)" }
    ],
    answer: "eksternal"
  },
  {
    id: "wq_dbms",
    question: "3. Apa keuntungan utama memakai aplikasi DBMS (seperti MySQL) dibanding buku tulis manual?",
    options: [
      { val: "", label: "-- Pilih Jawaban --" },
      { val: "cegah_duplikat", label: "Mencegah data ganda (redundansi) & menjaga data tetap konsisten" },
      { val: "tanpa_komputer", label: "Bisa berjalan sendiri tanpa perangkat keras komputer" },
      { val: "bebas_dobel", label: "Membuat nama siswa ditulis berulang-ulang di setiap halaman" }
    ],
    answer: "cegah_duplikat"
  }
];

/* ==================== PILIHAN DROPDOWN RAMAH PEMULA (TAHAP 2) ==================== */
const FRIENDLY_TYPES = [
  { val: "", label: "-- Pilih Jenis Data --" },
  { val: "VARCHAR", label: "VARCHAR (Teks / Kode)" },
  { val: "INT", label: "INT (Angka Hitung)" },
  { val: "DATE", label: "DATE (Tanggal)" },
  { val: "BOOLEAN", label: "BOOLEAN (Ya / Tidak)" }
];

const VARCHAR_SIZES = [
  { val: "", label: "-- Pilih Ukuran --" },
  { val: "5", label: "5 (Sangat Pendek - Rawan Potong!)" },
  { val: "10", label: "10 (Pendek - Kode / NIS)" },
  { val: "20", label: "20 (Sedang - Kelas / No HP)" },
  { val: "50", label: "50 (Panjang Aman - Nama / Judul)" }
];

/* ==================== DATA 3 STUDI KASUS LKPD ==================== */
const CASE_DATA = {
  perpustakaan: {
    title: "Kasus 1: Sistem Perpustakaan Sekolah",
    shortTitle: "Perpustakaan Sekolah",
    dbName: "db_perpustakaan_smkn2",
    manualHeaders: ["Tgl", "NIS", "Nama Anggota (Berulang)", "No HP (Beda-beda)", "Kode", "Judul Buku", "Stok", "Kembali"],
    manualRows: [
      ["10-08", "250101", "Ahmad Fauzan", "0812-3344-5566", "BK-01", "Dasar-Dasar PPLG Kelas X", "5", "Belum"],
      ["10-08", "250102", "Ahmad Fauzan", "0857-9900-1122", "BK-02", "Basis Data Fathansyah", "4", "Sudah"],
      ["11-08", "250101", "Ahmad Fauzan", "0812-3344-0000", "BK-03", "Algoritma & Pemrograman", "6", "Belum"]
    ],
    tables: {
      master1: {
        key: "master1",
        name: "tabel_anggota",
        roleLabel: "Map Master 1 (Data Anggota)",
        fields: [
          { id: "nis", name: "nis", expType: "VARCHAR", expLen: "10", expKey: "PK", expNN: true, focus: "key", hint: "Jadikan 🔑 PK (Kode Unik Siswa)" },
          { id: "nama_anggota", name: "nama_anggota", expType: "VARCHAR", expLen: "50", expKey: "", expNN: true, focus: "none" },
          { id: "kelas", name: "kelas", expType: "VARCHAR", expLen: "20", expKey: "", expNN: true, focus: "none" },
          { id: "no_hp", name: "no_hp", expType: "VARCHAR", expLen: "20", expKey: "", expNN: false, focus: "none" }
        ]
      },
      master2: {
        key: "master2",
        name: "tabel_buku",
        roleLabel: "Map Master 2 (Data Buku)",
        fields: [
          { id: "kode_buku", name: "kode_buku", expType: "VARCHAR", expLen: "10", expKey: "PK", expNN: true, focus: "key", hint: "Jadikan 🔑 PK (Kode Unik Buku)" },
          { id: "judul_buku", name: "judul_buku", expType: "VARCHAR", expLen: "50", expKey: "", expNN: true, focus: "length", hint: "Ubah ukuran ke 50 agar judul tak terpotong!" },
          { id: "stok_buku", name: "stok_buku", expType: "INT", expLen: "4", expKey: "", expNN: true, focus: "type", hint: "Pilih INT karena stok dihitung angka" },
          { id: "tersedia", name: "tersedia", expType: "BOOLEAN", expLen: "-", expKey: "", expNN: false, focus: "none" }
        ]
      },
      master3: {
        key: "master3",
        name: "tabel_petugas",
        roleLabel: "Map Master 3 (Petugas - Jalur C)",
        jalurCOnly: true,
        fields: [
          { id: "id_petugas", name: "id_petugas", expType: "VARCHAR", expLen: "10", expKey: "PK", expNN: true, focus: "key", hint: "Jadikan 🔑 PK Petugas" },
          { id: "nama_petugas", name: "nama_petugas", expType: "VARCHAR", expLen: "50", expKey: "", expNN: true, focus: "none" },
          { id: "shift_jaga", name: "shift_jaga", expType: "VARCHAR", expLen: "20", expKey: "", expNN: false, focus: "none" }
        ]
      },
      trans: {
        key: "trans",
        name: "tabel_peminjaman_buku",
        roleLabel: "Map Transaksi (Catatan Pinjam)",
        fields: [
          { id: "id_transaksi", name: "id_transaksi", expType: "VARCHAR", expLen: "10", expKey: "PK", expNN: true, focus: "key", hint: "Jadikan 🔑 PK Transaksi" },
          { id: "fk_nis", name: "nis", expType: "VARCHAR", expLen: "10", expKey: "FK", expNN: true, refTable: "master1", refField: "nis", focus: "fk", hint: "Pilih 🔗 FK & hubungkan dari PK nis" },
          { id: "fk_kode_buku", name: "kode_buku", expType: "VARCHAR", expLen: "10", expKey: "FK", expNN: true, refTable: "master2", refField: "kode_buku", focus: "fk", hint: "Pilih 🔗 FK & hubungkan dari PK kode_buku" },
          { id: "fk_id_petugas", name: "id_petugas", expType: "VARCHAR", expLen: "10", expKey: "FK", expNN: true, refTable: "master3", refField: "id_petugas", jalurCOnly: true, focus: "fk", hint: "Pilih 🔗 FK & hubungkan dari PK id_petugas" },
          { id: "tanggal_pinjam", name: "tanggal_pinjam", expType: "DATE", expLen: "-", expKey: "", expNN: true, focus: "typeB", hint: "Pilih DATE untuk tanggal" },
          { id: "status_kembali", name: "status_kembali", expType: "BOOLEAN", expLen: "-", expKey: "", expNN: true, focus: "typeB", hint: "Pilih BOOLEAN (Sudah/Belum)" }
        ]
      }
    },
    trapCards: [
      { id: "trap_nama_dup", label: "nama_anggota", reason: "Nama anggota sudah tersimpan di tabel_anggota! Jangan masukkan nama_anggota lagi ke tabel_peminjaman_buku supaya tidak dobel-dobel (cukup diwakili oleh nis)." },
      { id: "trap_judul_dup", label: "judul_buku", reason: "Judul buku sudah tersimpan di tabel_buku! Di tabel transaksi cukup panggil kode_buku saja sebagai Kunci Tamu (FK)." }
    ],
    sampleRecords: {
      master1: [
        { nis: "250101", nama_anggota: "Ahmad Fauzan", kelas: "X PPLG 1", no_hp: "081233445566" },
        { nis: "250102", nama_anggota: "Ahmad Fauzan", kelas: "X PPLG 2", no_hp: "085799001122" },
        { nis: "250103", nama_anggota: "Siti Nurhaliza", kelas: "X PPLG 1", no_hp: "081377889900" }
      ],
      master2: [
        { kode_buku: "BK-01", judul_buku: "Dasar-Dasar PPLG Kelas X", stok_buku: "5", tersedia: "TRUE" },
        { kode_buku: "BK-02", judul_buku: "Basis Data Fathansyah", stok_buku: "4", tersedia: "TRUE" },
        { kode_buku: "BK-03", judul_buku: "Algoritma & Pemrograman", stok_buku: "6", tersedia: "TRUE" }
      ],
      master3: [
        { id_petugas: "PTG-01", nama_petugas: "Ibu Ratna Sari", shift_jaga: "Pagi" },
        { id_petugas: "PTG-02", nama_petugas: "Bapak Hendra", shift_jaga: "Siang" },
        { id_petugas: "PTG-03", nama_petugas: "Ibu Dewi", shift_jaga: "Pagi" }
      ],
      trans: [
        { id_transaksi: "TRX-01", nis: "250101", kode_buku: "BK-01", id_petugas: "PTG-01", tanggal_pinjam: "2026-08-10", status_kembali: "FALSE" },
        { id_transaksi: "TRX-02", nis: "250102", kode_buku: "BK-02", id_petugas: "PTG-02", tanggal_pinjam: "2026-08-10", status_kembali: "TRUE" },
        { id_transaksi: "TRX-03", nis: "250103", kode_buku: "BK-03", id_petugas: "PTG-03", tanggal_pinjam: "2026-08-11", status_kembali: "FALSE" }
      ]
    },
    sampleItemName: "Dasar-Dasar PPLG Kelas X",
    sampleStockField: "stok_buku",
    sampleSubjectField: "nis",
    s4Scenarios: [
      { cat: "Mengatur Wadah", html: "Petugas IT ingin <strong>membuat wadah tabel baru</strong> bernama <code>tabel_buku</code> untuk menyimpan daftar koleksi buku.", op: "CREATE TABLE", explain: "CREATE TABLE dipakai saat membuat struktur/wadah tabel baru pertama kali.", sql: "CREATE TABLE tabel_buku (kode_buku VARCHAR(10) PRIMARY KEY, judul_buku VARCHAR(50), stok_buku INT(4));" },
      { cat: "Isi Data Harian", html: "Siswa datang meminjam buku, lalu petugas <strong>menambahkan 1 baris catatan peminjaman baru</strong> ke dalam tabel.", op: "INSERT", explain: "INSERT dipakai untuk memasukkan baris data (record) baru ke dalam tabel.", sql: "INSERT INTO tabel_peminjaman_buku VALUES ('TRX-03', '250103', 'BK-03', '2026-08-11', FALSE);" },
      { cat: "Isi Data Harian", html: "Siswa mengetik kata kunci di komputer perpustakaan untuk <strong>mencari dan melihat</strong> apakah buku 'Basis Data' masih tersedia.", op: "RETRIEVE/SEARCH", explain: "RETRIEVE / SEARCH (perintah SELECT) dipakai untuk mencari dan menampilkan data.", sql: "SELECT judul_buku, stok_buku FROM tabel_buku WHERE judul_buku LIKE '%Basis Data%';" },
      { cat: "Isi Data Harian", html: "Buku sudah dikembalikan! Petugas <strong>mengubah / memperbarui</strong> nilai <code>status_kembali</code> dari FALSE menjadi TRUE.", op: "UPDATE", explain: "UPDATE dipakai untuk mengubah/memperbarui isi data yang sudah ada sebelumnya.", sql: "UPDATE tabel_peminjaman_buku SET status_kembali = TRUE WHERE id_transaksi = 'TRX-01';" },
      { cat: "Isi Data Harian", html: "Operator tidak sengaja salah input transaksi tes, lalu ingin <strong>menghapus 1 baris data</strong> yang salah tersebut.", op: "DELETE", explain: "DELETE dipakai untuk menghapus baris data (record) tertentu tanpa menghapus tabelnya.", sql: "DELETE FROM tabel_peminjaman_buku WHERE id_transaksi = 'TRX-SALAH';" },
      { cat: "Mengatur Wadah", html: "Sebelum membuat tabel apa pun, admin server <strong>membuat rumah/basis data utama baru</strong> bernama <code>db_perpustakaan_smkn2</code>.", op: "CREATE DATABASE", explain: "CREATE DATABASE adalah langkah paling awal untuk membuat rumah besar penyimpan seluruh tabel.", sql: "CREATE DATABASE db_perpustakaan_smkn2;" },
      { cat: "Mengatur Wadah", html: "Ada tabel percobaan lama <code>tabel_denda_lama</code> yang sudah tak terpakai, lalu admin ingin <strong>menghapus seluruh struktur tabel</strong> tersebut.", op: "DROP TABLE", explain: "DROP TABLE menghapus satu wadah tabel beserta seluruh isinya sekaligus.", sql: "DROP TABLE tabel_denda_lama;" },
      { cat: "Mengatur Wadah", html: "Server sekolah dibersihkan dengan <strong>menghapus keseluruhan basis data latihan lama</strong> <code>db_latihan_2020</code>.", op: "DROP DATABASE", explain: "DROP DATABASE menghapus seluruh rumah basis data dari server.", sql: "DROP DATABASE db_latihan_2020;" }
    ]
  },

  bengkel: {
    title: "Kasus 2: Sistem Bengkel Praktik PPLG",
    shortTitle: "Bengkel Praktik PPLG",
    dbName: "db_bengkel_pplg",
    manualHeaders: ["Tgl", "NIS", "Nama Siswa (Berulang)", "No HP (Beda-beda)", "Kode", "Nama Alat", "Stok", "Kembali"],
    manualRows: [
      ["10-08", "250101", "Ahmad Fauzan", "0812-3344-5566", "ALT-01", "Proyektor Epson EB-X500", "3", "Belum"],
      ["10-08", "250102", "Ahmad Fauzan", "0857-9900-1122", "ALT-02", "Tang Crimping RJ45", "12", "Sudah"],
      ["11-08", "250101", "Ahmad Fauzan", "0812-3344-0000", "ALT-03", "LAN Cable Tester", "8", "Belum"]
    ],
    tables: {
      master1: {
        key: "master1",
        name: "tabel_siswa",
        roleLabel: "Map Master 1 (Data Siswa)",
        fields: [
          { id: "nis", name: "nis", expType: "VARCHAR", expLen: "10", expKey: "PK", expNN: true, focus: "key", hint: "Jadikan 🔑 PK (Kode Unik Siswa)" },
          { id: "nama_siswa", name: "nama_siswa", expType: "VARCHAR", expLen: "50", expKey: "", expNN: true, focus: "none" },
          { id: "kelas", name: "kelas", expType: "VARCHAR", expLen: "20", expKey: "", expNN: true, focus: "none" },
          { id: "no_hp", name: "no_hp", expType: "VARCHAR", expLen: "20", expKey: "", expNN: false, focus: "none" }
        ]
      },
      master2: {
        key: "master2",
        name: "tabel_alat",
        roleLabel: "Map Master 2 (Data Alat Praktik)",
        fields: [
          { id: "kode_alat", name: "kode_alat", expType: "VARCHAR", expLen: "10", expKey: "PK", expNN: true, focus: "key", hint: "Jadikan 🔑 PK (Kode Unik Alat)" },
          { id: "nama_alat", name: "nama_alat", expType: "VARCHAR", expLen: "50", expKey: "", expNN: true, focus: "length", hint: "Ubah ukuran ke 50 agar nama alat tak terpotong!" },
          { id: "jumlah_stok", name: "jumlah_stok", expType: "INT", expLen: "4", expKey: "", expNN: true, focus: "type", hint: "Pilih INT karena jumlah stok dihitung" },
          { id: "kondisi_baik", name: "kondisi_baik", expType: "BOOLEAN", expLen: "-", expKey: "", expNN: false, focus: "none" }
        ]
      },
      master3: {
        key: "master3",
        name: "tabel_petugas",
        roleLabel: "Map Master 3 (Toolman - Jalur C)",
        jalurCOnly: true,
        fields: [
          { id: "id_petugas", name: "id_petugas", expType: "VARCHAR", expLen: "10", expKey: "PK", expNN: true, focus: "key", hint: "Jadikan 🔑 PK Petugas" },
          { id: "nama_petugas", name: "nama_petugas", expType: "VARCHAR", expLen: "50", expKey: "", expNN: true, focus: "none" },
          { id: "shift", name: "shift", expType: "VARCHAR", expLen: "20", expKey: "", expNN: false, focus: "none" }
        ]
      },
      trans: {
        key: "trans",
        name: "tabel_peminjaman",
        roleLabel: "Map Transaksi (Catatan Pinjam)",
        fields: [
          { id: "id_pinjam", name: "id_pinjam", expType: "VARCHAR", expLen: "10", expKey: "PK", expNN: true, focus: "key", hint: "Jadikan 🔑 PK Peminjaman" },
          { id: "fk_nis", name: "nis", expType: "VARCHAR", expLen: "10", expKey: "FK", expNN: true, refTable: "master1", refField: "nis", focus: "fk", hint: "Pilih 🔗 FK & hubungkan dari PK nis" },
          { id: "fk_kode_alat", name: "kode_alat", expType: "VARCHAR", expLen: "10", expKey: "FK", expNN: true, refTable: "master2", refField: "kode_alat", focus: "fk", hint: "Pilih 🔗 FK & hubungkan dari PK kode_alat" },
          { id: "fk_id_petugas", name: "id_petugas", expType: "VARCHAR", expLen: "10", expKey: "FK", expNN: true, refTable: "master3", refField: "id_petugas", jalurCOnly: true, focus: "fk", hint: "Pilih 🔗 FK & hubungkan dari PK id_petugas" },
          { id: "tanggal_pinjam", name: "tanggal_pinjam", expType: "DATE", expLen: "-", expKey: "", expNN: true, focus: "typeB", hint: "Pilih DATE untuk tanggal" },
          { id: "status_kembali", name: "status_kembali", expType: "BOOLEAN", expLen: "-", expKey: "", expNN: true, focus: "typeB", hint: "Pilih BOOLEAN (Sudah/Belum)" }
        ]
      }
    },
    trapCards: [
      { id: "trap_nama_dup", label: "nama_siswa", reason: "Nama siswa cukup disimpan 1 kali saja di tabel_siswa! Di tabel_peminjaman tidak boleh menulis nama_siswa lagi supaya tidak dobel (cukup pakai kode nis)." },
      { id: "trap_hp_dup", label: "no_hp", reason: "Nomor HP cukup disimpan di tabel_siswa! Kalau ditaruh di tabel_peminjaman, petugas harus mengedit puluhan baris saat siswa ganti nomor HP." }
    ],
    sampleRecords: {
      master1: [
        { nis: "250101", nama_siswa: "Ahmad Fauzan", kelas: "X PPLG 1", no_hp: "081233445566" },
        { nis: "250102", nama_siswa: "Ahmad Fauzan", kelas: "X PPLG 2", no_hp: "085799001122" },
        { nis: "250103", nama_siswa: "Budi Santoso", kelas: "X PPLG 1", no_hp: "081922334455" }
      ],
      master2: [
        { kode_alat: "ALT-01", nama_alat: "Proyektor Epson EB-X500", jumlah_stok: "3", kondisi_baik: "TRUE" },
        { kode_alat: "ALT-02", nama_alat: "Tang Crimping RJ45", jumlah_stok: "12", kondisi_baik: "TRUE" },
        { kode_alat: "ALT-03", nama_alat: "LAN Cable Tester", jumlah_stok: "8", kondisi_baik: "TRUE" }
      ],
      master3: [
        { id_petugas: "PTG-01", nama_petugas: "Pak Danang Toolman", shift: "Pagi" },
        { id_petugas: "PTG-02", nama_petugas: "Pak Wahyu Lab", shift: "Siang" },
        { id_petugas: "PTG-03", nama_petugas: "Bu Rina Teknisi", shift: "Pagi" }
      ],
      trans: [
        { id_pinjam: "PJM-01", nis: "250101", kode_alat: "ALT-01", id_petugas: "PTG-01", tanggal_pinjam: "2026-08-10", status_kembali: "FALSE" },
        { id_pinjam: "PJM-02", nis: "250102", kode_alat: "ALT-02", id_petugas: "PTG-02", tanggal_pinjam: "2026-08-10", status_kembali: "TRUE" },
        { id_pinjam: "PJM-03", nis: "250103", kode_alat: "ALT-03", id_petugas: "PTG-03", tanggal_pinjam: "2026-08-11", status_kembali: "FALSE" }
      ]
    },
    sampleItemName: "Proyektor Epson EB-X500",
    sampleStockField: "jumlah_stok",
    sampleSubjectField: "nis",
    s4Scenarios: [
      { cat: "Mengatur Wadah", html: "Teknisi lab ingin <strong>membuat wadah tabel baru</strong> bernama <code>tabel_alat</code> untuk mencatat daftar inventaris bengkel.", op: "CREATE TABLE", explain: "CREATE TABLE digunakan untuk membuat struktur/wadah tabel baru.", sql: "CREATE TABLE tabel_alat (kode_alat VARCHAR(10) PRIMARY KEY, nama_alat VARCHAR(50), jumlah_stok INT(4));" },
      { cat: "Isi Data Harian", html: "Budi meminjam LAN Tester, lalu petugas bengkel <strong>menambahkan 1 baris data peminjaman baru</strong> ke aplikasi.", op: "INSERT", explain: "INSERT digunakan setiap kali kita menambah baris data (record) baru ke dalam tabel.", sql: "INSERT INTO tabel_peminjaman VALUES ('PJM-03', '250103', 'ALT-03', '2026-08-11', FALSE);" },
      { cat: "Isi Data Harian", html: "Guru mengetik kata 'Proyektor' di kolom pencarian untuk <strong>melihat / mengecek sisa stok</strong> proyektor yang tersedia.", op: "RETRIEVE/SEARCH", explain: "RETRIEVE / SEARCH (SELECT) digunakan untuk mencari dan menampilkan data di layar.", sql: "SELECT nama_alat, jumlah_stok FROM tabel_alat WHERE nama_alat LIKE '%Proyektor%';" },
      { cat: "Isi Data Harian", html: "Selesai praktik, alat dikembalikan sehingga petugas <strong>mengubah / memperbarui</strong> kolom <code>status_kembali</code> menjadi TRUE.", op: "UPDATE", explain: "UPDATE digunakan untuk mengubah nilai pada baris data yang sudah tersimpan.", sql: "UPDATE tabel_peminjaman SET status_kembali = TRUE WHERE id_pinjam = 'PJM-01';" },
      { cat: "Isi Data Harian", html: "Ada 1 catatan transaksi uji coba yang salah ketik, lalu petugas ingin <strong>menghapus 1 baris record</strong> tersebut saja.", op: "DELETE", explain: "DELETE digunakan untuk menghapus baris record tertentu dari dalam tabel.", sql: "DELETE FROM tabel_peminjaman WHERE id_pinjam = 'PJM-TES99';" },
      { cat: "Mengatur Wadah", html: "Saat memasang aplikasi pertama kali, admin <strong>membuat rumah basis data baru</strong> bernama <code>db_bengkel_pplg</code> di server.", op: "CREATE DATABASE", explain: "CREATE DATABASE digunakan untuk menyiapkan rumah besar basis data sebelum membuat tabel.", sql: "CREATE DATABASE db_bengkel_pplg;" },
      { cat: "Mengatur Wadah", html: "Tabel sementara <code>tabel_import_lama</code> sudah selesai dipakai dan admin ingin <strong>menghapus seluruh tabel</strong> tersebut.", op: "DROP TABLE", explain: "DROP TABLE menghapus struktur tabel beserta seluruh isinya secara permanen.", sql: "DROP TABLE tabel_import_lama;" },
      { cat: "Mengatur Wadah", html: "Admin membersihkan komputer server dengan <strong>menghapus keseluruhan basis data percobaan</strong> <code>db_latihan_lama</code>.", op: "DROP DATABASE", explain: "DROP DATABASE menghapus satu basis data utuh dari server.", sql: "DROP DATABASE db_latihan_lama;" }
    ]
  },

  penilaian: {
    title: "Kasus 3: Sistem Penilaian Akademik",
    shortTitle: "Penilaian Akademik",
    dbName: "db_penilaian_pplg",
    manualHeaders: ["Tgl", "NIS", "Nama Siswa (Berulang)", "No HP (Beda-beda)", "Kode", "Nama Mapel", "KKM", "Nilai"],
    manualRows: [
      ["10-08", "250101", "Ahmad Fauzan", "0812-3344-5566", "MP-01", "Dasar-Dasar Pengembangan Gim", "75", "88"],
      ["10-08", "250102", "Ahmad Fauzan", "0857-9900-1122", "MP-01", "Dasar-Dasar Pengembangan Gim", "75", "92"],
      ["11-08", "250101", "Ahmad Fauzan", "0812-3344-0000", "MP-02", "Pemrograman Web Dasar", "75", "90"]
    ],
    tables: {
      master1: {
        key: "master1",
        name: "tabel_siswa",
        roleLabel: "Map Master 1 (Data Siswa)",
        fields: [
          { id: "nis", name: "nis", expType: "VARCHAR", expLen: "10", expKey: "PK", expNN: true, focus: "key", hint: "Jadikan 🔑 PK (Kode Unik Siswa)" },
          { id: "nama_siswa", name: "nama_siswa", expType: "VARCHAR", expLen: "50", expKey: "", expNN: true, focus: "none" },
          { id: "kelas", name: "kelas", expType: "VARCHAR", expLen: "20", expKey: "", expNN: true, focus: "none" },
          { id: "no_hp", name: "no_hp", expType: "VARCHAR", expLen: "20", expKey: "", expNN: false, focus: "none" }
        ]
      },
      master2: {
        key: "master2",
        name: "tabel_mapel",
        roleLabel: "Map Master 2 (Mata Pelajaran)",
        fields: [
          { id: "kode_mapel", name: "kode_mapel", expType: "VARCHAR", expLen: "10", expKey: "PK", expNN: true, focus: "key", hint: "Jadikan 🔑 PK (Kode Mapel)" },
          { id: "nama_mapel", name: "nama_mapel", expType: "VARCHAR", expLen: "50", expKey: "", expNN: true, focus: "length", hint: "Ubah ukuran ke 50 agar nama mapel tak terpotong!" },
          { id: "kkm", name: "kkm", expType: "INT", expLen: "4", expKey: "", expNN: true, focus: "type", hint: "Pilih INT karena KKM berupa angka batas nilai" },
          { id: "aktif", name: "aktif", expType: "BOOLEAN", expLen: "-", expKey: "", expNN: false, focus: "none" }
        ]
      },
      master3: {
        key: "master3",
        name: "tabel_guru",
        roleLabel: "Map Master 3 (Data Guru - Jalur C)",
        jalurCOnly: true,
        fields: [
          { id: "id_guru", name: "id_guru", expType: "VARCHAR", expLen: "10", expKey: "PK", expNN: true, focus: "key", hint: "Jadikan 🔑 PK Guru" },
          { id: "nama_guru", name: "nama_guru", expType: "VARCHAR", expLen: "50", expKey: "", expNN: true, focus: "none" },
          { id: "bidang_studi", name: "bidang_studi", expType: "VARCHAR", expLen: "20", expKey: "", expNN: false, focus: "none" }
        ]
      },
      trans: {
        key: "trans",
        name: "tabel_nilai",
        roleLabel: "Map Transaksi (Daftar Nilai)",
        fields: [
          { id: "id_nilai", name: "id_nilai", expType: "VARCHAR", expLen: "10", expKey: "PK", expNN: true, focus: "key", hint: "Jadikan 🔑 PK Nilai" },
          { id: "fk_nis", name: "nis", expType: "VARCHAR", expLen: "10", expKey: "FK", expNN: true, refTable: "master1", refField: "nis", focus: "fk", hint: "Pilih 🔗 FK & hubungkan dari PK nis" },
          { id: "fk_kode_mapel", name: "kode_mapel", expType: "VARCHAR", expLen: "10", expKey: "FK", expNN: true, refTable: "master2", refField: "kode_mapel", focus: "fk", hint: "Pilih 🔗 FK & hubungkan dari PK kode_mapel" },
          { id: "fk_id_guru", name: "id_guru", expType: "VARCHAR", expLen: "10", expKey: "FK", expNN: true, refTable: "master3", refField: "id_guru", jalurCOnly: true, focus: "fk", hint: "Pilih 🔗 FK & hubungkan dari PK id_guru" },
          { id: "tanggal_ujian", name: "tanggal_ujian", expType: "DATE", expLen: "-", expKey: "", expNN: true, focus: "typeB", hint: "Pilih DATE untuk tanggal ujian" },
          { id: "nilai_akhir", name: "nilai_akhir", expType: "INT", expLen: "4", expKey: "", expNN: true, focus: "typeB", hint: "Pilih INT agar nilai bisa dihitung rata-rata" }
        ]
      }
    },
    trapCards: [
      { id: "trap_nama_dup", label: "nama_siswa", reason: "Nama siswa sudah ada di tabel_siswa! Di tabel_nilai cukup gunakan kode nis sebagai Kunci Tamu (FK)." },
      { id: "trap_mapel_dup", label: "nama_mapel", reason: "Nama mata pelajaran sudah ada di tabel_mapel! Tidak perlu ditulis ulang di setiap baris nilai siswa." }
    ],
    sampleRecords: {
      master1: [
        { nis: "250101", nama_siswa: "Ahmad Fauzan", kelas: "X PPLG 1", no_hp: "081233445566" },
        { nis: "250102", nama_siswa: "Ahmad Fauzan", kelas: "X PPLG 2", no_hp: "085799001122" },
        { nis: "250103", nama_siswa: "Citra Lestari", kelas: "X PPLG 1", no_hp: "082144556677" }
      ],
      master2: [
        { kode_mapel: "MP-01", nama_mapel: "Dasar-Dasar Pengembangan Gim", kkm: "75", aktif: "TRUE" },
        { kode_mapel: "MP-02", nama_mapel: "Pemrograman Web Dasar", kkm: "75", aktif: "TRUE" },
        { kode_mapel: "MP-03", nama_mapel: "Basis Data Relasional", kkm: "75", aktif: "TRUE" }
      ],
      master3: [
        { id_guru: "GR-01", nama_guru: "Dr. Aris Budianto", bidang_studi: "Basis Data" },
        { id_guru: "GR-02", nama_guru: "Wava Al Qudsi", bidang_studi: "Dasar PPLG" },
        { id_guru: "GR-03", nama_guru: "Bu Nisa Rahma", bidang_studi: "Web Dasar" }
      ],
      trans: [
        { id_nilai: "NIL-01", nis: "250101", kode_mapel: "MP-01", id_guru: "GR-02", tanggal_ujian: "2026-08-10", nilai_akhir: "88" },
        { id_nilai: "NIL-02", nis: "250102", kode_mapel: "MP-01", id_guru: "GR-02", tanggal_ujian: "2026-08-10", nilai_akhir: "92" },
        { id_nilai: "NIL-03", nis: "250103", kode_mapel: "MP-03", id_guru: "GR-01", tanggal_ujian: "2026-08-11", nilai_akhir: "85" }
      ]
    },
    sampleItemName: "Dasar-Dasar Pengembangan Gim",
    sampleStockField: "kkm",
    sampleSubjectField: "nis",
    s4Scenarios: [
      { cat: "Mengatur Wadah", html: "Tim kurikulum ingin <strong>membuat wadah tabel baru</strong> bernama <code>tabel_nilai</code> untuk menyimpan nilai ujian siswa.", op: "CREATE TABLE", explain: "CREATE TABLE dipakai untuk membuat struktur tabel baru.", sql: "CREATE TABLE tabel_nilai (id_nilai VARCHAR(10) PRIMARY KEY, nis VARCHAR(10), nilai_akhir INT(4));" },
      { cat: "Isi Data Harian", html: "Selesai mengoreksi ujian, guru <strong>menambahkan 1 baris nilai baru</strong> milik Citra ke dalam tabel penilaian.", op: "INSERT", explain: "INSERT dipakai untuk memasukkan baris data (record) baru.", sql: "INSERT INTO tabel_nilai VALUES ('NIL-03', '250103', 'MP-03', '2026-08-11', 85);" },
      { cat: "Isi Data Harian", html: "Wali kelas ingin <strong>mencari dan menampilkan daftar</strong> siswa yang nilainya sudah lulus di atas KKM 75.", op: "RETRIEVE/SEARCH", explain: "RETRIEVE / SEARCH (SELECT) dipakai untuk mencari dan menampilkan data yang diinginkan.", sql: "SELECT nis, nilai_akhir FROM tabel_nilai WHERE nilai_akhir >= 75;" },
      { cat: "Isi Data Harian", html: "Setelah ikut ujian remedial, guru <strong>mengubah / memperbarui</strong> nilai siswa dari 65 menjadi 78.", op: "UPDATE", explain: "UPDATE dipakai untuk mengubah isi data lama menjadi nilai yang baru.", sql: "UPDATE tabel_nilai SET nilai_akhir = 78 WHERE id_nilai = 'NIL-01';" },
      { cat: "Isi Data Harian", html: "Guru menemukan ada baris nilai yang terinput dua kali, lalu <strong>menghapus 1 baris data</strong> ganda tersebut.", op: "DELETE", explain: "DELETE dipakai untuk menghapus baris data tertentu di dalam tabel.", sql: "DELETE FROM tabel_nilai WHERE id_nilai = 'NIL-DOBEL';" },
      { cat: "Mengatur Wadah", html: "Admin sekolah <strong>membuat rumah basis data baru</strong> bernama <code>db_penilaian_pplg</code> di server rapor.", op: "CREATE DATABASE", explain: "CREATE DATABASE menyiapkan rumah besar basis data sebelum membuat tabel.", sql: "CREATE DATABASE db_penilaian_pplg;" },
      { cat: "Mengatur Wadah", html: "Tabel buram <code>tabel_nilai_sementara</code> sudah tidak dipakai sehingga admin <strong>menghapus struktur tabel</strong> itu.", op: "DROP TABLE", explain: "DROP TABLE menghapus satu tabel beserta seluruh isinya.", sql: "DROP TABLE tabel_nilai_sementara;" },
      { cat: "Mengatur Wadah", html: "Admin menghapus keseluruhan <strong>rumah basis data uji coba lama</strong> bernama <code>db_tes_rapor</code>.", op: "DROP DATABASE", explain: "DROP DATABASE menghapus seluruh basis data dari komputer server.", sql: "DROP DATABASE db_tes_rapor;" }
    ]
  }
};

const OPS_GROUPS = [
  {
    title: "🏗️ Kelompok 1: Mengatur Wadah (Database & Tabel)",
    items: [
      { cmd: "CREATE DATABASE", desc: "Buat rumah database baru" },
      { cmd: "DROP DATABASE", desc: "Hapus seluruh database" },
      { cmd: "CREATE TABLE", desc: "Buat wadah tabel baru" },
      { cmd: "DROP TABLE", desc: "Hapus wadah tabel" }
    ]
  },
  {
    title: "📝 Kelompok 2: Mengolah Isi Data Harian (Baris / Record)",
    items: [
      { cmd: "INSERT", desc: "Tambah 1 baris data baru" },
      { cmd: "RETRIEVE/SEARCH", desc: "Cari / tampilkan isi data" },
      { cmd: "UPDATE", desc: "Ubah / perbarui isi data" },
      { cmd: "DELETE", desc: "Hapus 1 baris data" }
    ]
  }
];

/* ==================== APPLICATION STATE ==================== */
let state = createInitialState("bengkel", "B");
let k3lhTimerId = null;
let currentTutIdx = 0;
const TOTAL_TUT_SLIDES = 5;

function getActiveTableKeys(track = state.track) {
  return track === "C" ? ["master1", "master2", "master3", "trans"] : ["master1", "master2", "trans"];
}

function createInitialState(caseKey, track) {
  return {
    caseKey,
    track,
    groupName: "Kelompok 1 — X PPLG 1",
    roles: {
      analyst: "Siswa 1",
      architect: "Siswa 2",
      engineer: "Siswa 3",
      tester: "Siswa 4"
    },
    currentStage: 1,
    unlockedStage: 1,
    tutorialSeen: false,
    logOpen: false,
    logCounter: 0,
    s1: {
      subStep: "A", // "A" (pemanasan) atau "B" (map tabel)
      warmup: { wq_elemen: "", wq_skema: "", wq_dbms: "" },
      placed: {},
      selectedCardUid: null,
      completed: false
    },
    s2: {
      schema: buildGuidedSchema(caseKey, track),
      wires: [],
      pendingPin: null,
      refIntegrity: { onUpdate: track === "A" ? "CASCADE" : "", onDelete: track === "A" ? "RESTRICT" : "" },
      completed: false
    },
    s3: {
      activeRecordTab: "master1",
      row3: buildEmptyRow3(caseKey, track), // Baris #1 & #2 sudah otomatis dari sampleRecords!
      recordErrors: {},
      recordsValidated: false,
      results: [],
      completed: false
    },
    s4: {
      idx: 0,
      correctCount: 0,
      answeredCurrent: false,
      finished: false,
      lastChoice: "",
      reflectionMastered: "",
      reflectionImprove: ""
    },
    scores: { s1: 0, s2: 0, s3: 0, s4: 0 }
  };
}

/* Membangun Skema Tahap 2 yang RINGAN KLIK (kolom rutin sudah terisi, siswa fokus ke kolom kunci & konsep!) */
function buildGuidedSchema(caseKey, track) {
  const rawTables = CASE_DATA[caseKey].tables;
  const schema = {};

  getActiveTableKeys(track).forEach((tKey) => {
    const srcTbl = rawTables[tKey];
    const activeFields = srcTbl.fields.filter((f) => !f.jalurCOnly || track === "C");

    schema[tKey] = {
      key: srcTbl.key,
      name: srcTbl.name,
      roleLabel: srcTbl.roleLabel,
      fields: activeFields.map((f) => {
        // Kolom biasa/rutin langsung terisi rapi di semua jalur agar siswa tidak lelah klik berulang-ulang!
        if (f.focus === "none") {
          return { ...f, type: f.expType, length: f.expLen, keyType: "", notNull: f.expNN, unique: false };
        }
        // Kolom PK: jenis & ukuran sudah dibantu, siswa fokus memilih "🔑 PK (Kunci Utama)"
        if (f.focus === "key") {
          return { ...f, type: f.expType, length: f.expLen, keyType: "", notNull: false, unique: false };
        }
        // Kolom FK: jenis & ukuran sudah serasi dengan PK induk, siswa fokus memilih "🔗 FK" & menarik kabel
        if (f.focus === "fk") {
          return { ...f, type: f.expType, length: f.expLen, keyType: "", notNull: false, unique: false };
        }
        // Kolom latihan ukuran teks (nama_alat / judul_buku / nama_mapel): sengaja diset "5" agar siswa sadar risiko teks terpotong!
        if (f.focus === "length") {
          return { ...f, type: "VARCHAR", length: "5", keyType: "", notNull: true, unique: false };
        }
        // Kolom latihan tipe angka hitung (jumlah_stok / stok_buku / kkm): sengaja masih VARCHAR agar siswa mengubahnya ke INT
        if (f.focus === "type") {
          return { ...f, type: "VARCHAR", length: "10", keyType: "", notNull: true, unique: false };
        }
        // Kolom tanggal & status di tabel transaksi: terisi di Jalur A, dipilih mandiri di Jalur B & C
        if (f.focus === "typeB") {
          if (track === "A") {
            return { ...f, type: f.expType, length: f.expLen, keyType: "", notNull: true, unique: false };
          }
          return { ...f, type: "", length: "", keyType: "", notNull: true, unique: false };
        }
        return { ...f, type: f.expType, length: f.expLen, keyType: "", notNull: f.expNN, unique: false };
      })
    };
  });

  return schema;
}

/* Di Tahap 3, Baris #1 dan #2 sudah terisi otomatis; siswa HANYA mengisi Baris #3! */
function buildEmptyRow3(caseKey, track) {
  const c = CASE_DATA[caseKey];
  const row3 = {};
  getActiveTableKeys(track).forEach((tKey) => {
    const fields = c.tables[tKey].fields.filter((f) => !f.jalurCOnly || track === "C");
    row3[tKey] = {};
    fields.forEach((f) => {
      row3[tKey][f.name] = "";
    });
  });
  return row3;
}

/* ==================== AUTO-SAVE LOCALSTORAGE ==================== */
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    const el = document.getElementById("autosaveBadge");
    if (el) el.textContent = "💾 Tersimpan";
  } catch (_) {}
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.caseKey || !CASE_DATA[parsed.caseKey]) return false;
    state = parsed;
    return true;
  } catch (_) {
    return false;
  }
}

/* ==================== INITIALIZATION ==================== */
document.addEventListener("DOMContentLoaded", () => {
  const restored = loadState();
  if (restored) {
    closeModal("teamModal");
    syncHeaderAndInputs();
    renderAll();
    switchStage(state.currentStage || 1);
    appendLog("OK", "AUTO-SAVE", `Melanjutkan belajar '${state.groupName}' (${CASE_DATA[state.caseKey].shortTitle} • Jalur ${state.track}).`);
  } else {
    resetToCaseAndTrack("bengkel", "B", false);
    appendLog("INFO", "SIAP BELAJAR", "Selamat datang di DataBengkel Edisi Pemula v3.0!");
  }

  bindEvents();
  startK3lhTimer();
});

function startK3lhTimer() {
  if (k3lhTimerId) clearInterval(k3lhTimerId);
  k3lhTimerId = setInterval(() => {
    document.getElementById("k3lhToast").classList.remove("hidden");
  }, K3LH_INTERVAL_MS);
}

function syncHeaderAndInputs() {
  document.getElementById("caseSelector").value = state.caseKey;
  document.getElementById("trackSelector").value = state.track;
  document.getElementById("inputCaseModal").value = state.caseKey;
  document.getElementById("inputTrackModal").value = state.track;
  document.getElementById("inputGroupName").value = state.groupName;
  document.getElementById("headerGroupLabel").textContent = state.groupName;

  document.getElementById("inputRoleAnalyst").value = state.roles.analyst;
  document.getElementById("inputRoleArchitect").value = state.roles.architect;
  document.getElementById("inputRoleEngineer").value = state.roles.engineer;
  document.getElementById("inputRoleTester").value = state.roles.tester;

  document.getElementById("inputRefMastered").value = state.s4.reflectionMastered || "";
  document.getElementById("inputRefImprove").value = state.s4.reflectionImprove || "";
  document.getElementById("footerRoleSummary").textContent =
    `${CASE_DATA[state.caseKey].dbName} • Jalur ${state.track} • ${state.groupName}`;
}

function resetToCaseAndTrack(caseKey, track, logIt = true) {
  const prevGroup = state.groupName;
  const prevRoles = { ...state.roles };
  const prevTutSeen = Boolean(state.tutorialSeen);
  state = createInitialState(caseKey, track);
  state.groupName = prevGroup;
  state.roles = prevRoles;
  state.tutorialSeen = prevTutSeen;

  document.getElementById("redundancyAlert").classList.add("hidden");
  document.getElementById("btnProceedStage4").classList.add("hidden");
  document.getElementById("btnShowCertificate").classList.add("hidden");

  syncHeaderAndInputs();
  renderAll();
  switchStage(1);
  saveState();

  if (logIt) {
    appendLog("INFO", "GANTI KASUS/JALUR", `Aktif di ${CASE_DATA[caseKey].shortTitle} (Jalur ${track}).`);
  }
}

function renderAll() {
  renderStepper();
  renderStage1();
  renderStage2();
  renderStage3();
  renderStage4();
  updateScoreUI();
}

/* ==================== EVENT BINDINGS ==================== */
function bindEvents() {
  document.getElementById("caseSelector").addEventListener("change", (e) => {
    resetToCaseAndTrack(e.target.value, state.track, true);
  });

  document.getElementById("trackSelector").addEventListener("change", (e) => {
    resetToCaseAndTrack(state.caseKey, e.target.value, true);
  });

  // K3LH
  document.getElementById("btnK3lhCheck").addEventListener("click", () => {
    document.getElementById("k3lhToast").classList.toggle("hidden");
  });
  document.getElementById("btnCloseK3lh").addEventListener("click", () => {
    document.getElementById("k3lhToast").classList.add("hidden");
    appendLog("OK", "K3LH 20-20-20", "Istirahat mata 20 detik selesai.");
  });

  // Modal Kelompok
  document.getElementById("btnTeamModal").addEventListener("click", () => {
    syncHeaderAndInputs();
    document.getElementById("btnSaveTeam").textContent = state.tutorialSeen
      ? "Simpan Pengaturan Kelompok"
      : "Simpan & Lihat Cara Main →";
    openModal("teamModal");
  });
  document.getElementById("btnSaveTeam").addEventListener("click", () => {
    const firstTime = !state.tutorialSeen;
    state.groupName = document.getElementById("inputGroupName").value.trim() || "Kelompok 1";
    state.roles.analyst = document.getElementById("inputRoleAnalyst").value.trim() || "Siswa 1";
    state.roles.architect = document.getElementById("inputRoleArchitect").value.trim() || "Siswa 2";
    state.roles.engineer = document.getElementById("inputRoleEngineer").value.trim() || "Siswa 3";
    state.roles.tester = document.getElementById("inputRoleTester").value.trim() || "Siswa 4";
    const cKey = document.getElementById("inputCaseModal").value;
    const tKey = document.getElementById("inputTrackModal").value;

    state.tutorialSeen = true;
    closeModal("teamModal");
    if (cKey !== state.caseKey || tKey !== state.track) {
      resetToCaseAndTrack(cKey, tKey, true);
    } else {
      syncHeaderAndInputs();
      saveState();
    }

    if (firstTime) {
      openTutorialModal(0);
    }
  });

  // Tutorial Pop-up (Header + Contextual Stage Buttons + Navigation)
  document.getElementById("btnTutorial").addEventListener("click", () => {
    openTutorialModal(0);
  });
  document.querySelectorAll("[data-open-tut]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openTutorialModal(Number(btn.getAttribute("data-open-tut")) || 0);
    });
  });
  document.querySelectorAll("[data-tut-idx]").forEach((tab) => {
    tab.addEventListener("click", () => {
      setTutorialSlide(Number(tab.getAttribute("data-tut-idx")) || 0);
    });
  });
  document.getElementById("btnTutPrev").addEventListener("click", () => {
    if (currentTutIdx > 0) setTutorialSlide(currentTutIdx - 1);
  });
  document.getElementById("btnTutNext").addEventListener("click", () => {
    if (currentTutIdx < TOTAL_TUT_SLIDES - 1) setTutorialSlide(currentTutIdx + 1);
  });
  document.addEventListener("keydown", (e) => {
    const tutModal = document.getElementById("tutorialModal");
    if (tutModal.classList.contains("hidden")) return;
    if (e.key === "ArrowRight" && currentTutIdx < TOTAL_TUT_SLIDES - 1) {
      setTutorialSlide(currentTutIdx + 1);
    } else if (e.key === "ArrowLeft" && currentTutIdx > 0) {
      setTutorialSlide(currentTutIdx - 1);
    } else if (e.key === "Escape") {
      closeModal("tutorialModal");
    }
  });

  // Buku Saku, Mode Guru, Reset
  document.getElementById("btnPocketbook").addEventListener("click", () => openModal("pocketbookModal"));
  document.getElementById("btnTeacherDemo").addEventListener("click", () => {
    state.unlockedStage = 4;
    renderStepper();
    saveState();
    appendLog("WARN", "MODE GURU", "Seluruh Tahap 1–4 telah dibuka.");
  });
  document.getElementById("btnResetAll").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    resetToCaseAndTrack(state.caseKey, state.track, true);
  });

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close")));
  });

  // Navigasi 4 Tahap
  document.querySelectorAll(".step-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const num = Number(btn.dataset.stage);
      if (num <= state.unlockedStage) switchStage(num);
    });
  });

  // Tahap 1 (Sub-layar 1A & 1B)
  document.getElementById("btnSub1A").addEventListener("click", () => switchStage1Sub("A"));
  document.getElementById("btnSub1B").addEventListener("click", () => switchStage1Sub("B"));
  document.getElementById("btnBackTo1A").addEventListener("click", () => switchStage1Sub("A"));
  document.getElementById("btnGoTo1B").addEventListener("click", () => {
    const allWarmupRight = WARMUP_QUESTIONS.every((q) => state.s1.warmup[q.id] === q.answer);
    if (!allWarmupRight) {
      showStage1Feedback(
        "Cek Dulu 3 Soal Pemanasan Ya!",
        "Masih ada jawaban pemanasan yang kosong atau merah. Pilih jawaban sampai ketiganya berwarna hijau, baru lanjut ke 1B!"
      );
      return;
    }
    document.getElementById("redundancyAlert").classList.add("hidden");
    switchStage1Sub("B");
  });
  document.getElementById("btnCloseRedundancy").addEventListener("click", () => {
    document.getElementById("redundancyAlert").classList.add("hidden");
  });
  document.getElementById("btnVerifyStage1").addEventListener("click", verifyStage1);

  // Tahap 2
  document.getElementById("btnAutoHintS2").addEventListener("click", () => checkStage2(false));
  document.getElementById("btnProceedStage3").addEventListener("click", () => checkStage2(true));
  document.getElementById("selOnUpdate").addEventListener("change", (e) => {
    state.s2.refIntegrity.onUpdate = e.target.value;
    saveState();
  });
  document.getElementById("selOnDelete").addEventListener("change", (e) => {
    state.s2.refIntegrity.onDelete = e.target.value;
    saveState();
  });

  // Tahap 3
  document.getElementById("btnBackToStage2").addEventListener("click", () => switchStage(2));
  document.getElementById("btnFillSampleRecords").addEventListener("click", fillHelperRow3);
  document.getElementById("btnTryFakeFk").addEventListener("click", demoFakeForeignKey);
  document.getElementById("btnRunDbmsAudit").addEventListener("click", runStage3Audit);
  document.getElementById("btnProceedStage4").addEventListener("click", () => {
    state.unlockedStage = Math.max(state.unlockedStage, 4);
    renderStepper();
    switchStage(4);
  });

  // Tahap 4 & Sertifikat
  document.getElementById("btnStartStage4").addEventListener("click", restartStage4);
  document.getElementById("btnNextS4").addEventListener("click", nextStage4Question);
  document.getElementById("btnShowCertificate").addEventListener("click", () => {
    renderCertificateCanvas();
    openModal("certificateModal");
  });
  document.getElementById("btnDownloadCertPng").addEventListener("click", downloadCertificatePng);

  document.getElementById("inputRefMastered").addEventListener("input", (e) => {
    state.s4.reflectionMastered = e.target.value;
    saveState();
  });
  document.getElementById("inputRefImprove").addEventListener("input", (e) => {
    state.s4.reflectionImprove = e.target.value;
    saveState();
  });

  // Collapsible Bottom Log Drawer
  document.getElementById("btnToggleLog").addEventListener("click", () => {
    state.logOpen = !state.logOpen;
    document.getElementById("logDrawerBody").classList.toggle("hidden", !state.logOpen);
    document.getElementById("logCaret").textContent = state.logOpen ? "▼ Tutup" : "▲ Buka";
  });
  document.getElementById("btnClearLog").addEventListener("click", () => {
    document.getElementById("dbmsLogBody").innerHTML = "";
    state.logCounter = 0;
    document.getElementById("logCountBadge").textContent = "0";
  });

  // Redraw garis relasi saat layar berubah ukuran atau digeser
  const redrawWires = () => {
    if (state.currentStage === 2) requestAnimationFrame(drawEerWires);
  };
  window.addEventListener("resize", redrawWires);
  document.getElementById("eerWorkspace").addEventListener("scroll", redrawWires);
}

function openModal(id) {
  document.getElementById(id).classList.remove("hidden");
}
function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

function openTutorialModal(slideIdx = 0) {
  setTutorialSlide(slideIdx);
  openModal("tutorialModal");
}

function setTutorialSlide(idx) {
  currentTutIdx = Math.max(0, Math.min(TOTAL_TUT_SLIDES - 1, idx));

  document.querySelectorAll("[data-tut-idx]").forEach((tab) => {
    const tIdx = Number(tab.getAttribute("data-tut-idx"));
    tab.classList.toggle("active", tIdx === currentTutIdx);
  });

  document.querySelectorAll("[data-tut-slide]").forEach((slide) => {
    const sIdx = Number(slide.getAttribute("data-tut-slide"));
    slide.classList.toggle("active", sIdx === currentTutIdx);
  });

  document.getElementById("tutPageIndicator").textContent =
    `Halaman ${currentTutIdx + 1} dari ${TOTAL_TUT_SLIDES}`;
  document.getElementById("btnTutPrev").disabled = currentTutIdx === 0;

  const isLast = currentTutIdx === TOTAL_TUT_SLIDES - 1;
  document.getElementById("btnTutNext").classList.toggle("hidden", isLast);
  document.getElementById("btnTutFinish").classList.toggle("hidden", !isLast);
}

function switchStage(num) {
  state.currentStage = num;
  document.querySelectorAll(".stage-screen").forEach((s) => s.classList.remove("active"));
  document.getElementById(`stageView${num}`).classList.add("active");

  document.querySelectorAll(".step-btn").forEach((b) => {
    const t = Number(b.dataset.stage);
    b.classList.toggle("active", t === num);
    b.setAttribute("aria-selected", t === num ? "true" : "false");
  });

  if (num === 2) {
    renderStage2();
    requestAnimationFrame(drawEerWires);
  } else if (num === 3) {
    renderStage3();
  } else if (num === 4) {
    renderStage4();
  }
  saveState();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderStepper() {
  document.querySelectorAll(".step-btn").forEach((btn) => {
    const n = Number(btn.dataset.stage);
    const unlocked = n <= state.unlockedStage;
    btn.disabled = !unlocked;
    btn.classList.toggle("locked", !unlocked);

    const icon = document.getElementById(`statusTab${n}`);
    if (state.scores[`s${n}`] >= 20) {
      icon.textContent = "✅";
    } else if (unlocked) {
      icon.textContent = "●";
    } else {
      icon.textContent = "🔒";
    }
  });
}

/* ==================== TAHAP 1: 1A PEMANASAN & 1B PISAHKAN MAP TABEL ==================== */
function switchStage1Sub(sub) {
  state.s1.subStep = sub;
  document.getElementById("btnSub1A").classList.toggle("active", sub === "A");
  document.getElementById("btnSub1B").classList.toggle("active", sub === "B");
  document.getElementById("s1PartA").classList.toggle("hidden", sub !== "A");
  document.getElementById("s1PartB").classList.toggle("hidden", sub !== "B");
  saveState();
}

function getStage1Cards() {
  const c = CASE_DATA[state.caseKey];
  const cards = [];
  getActiveTableKeys().forEach((tKey) => {
    c.tables[tKey].fields.forEach((f) => {
      if (f.jalurCOnly && state.track !== "C") return;
      cards.push({ uid: `${tKey}__${f.id}`, label: f.name, isTrap: false });
    });
  });
  c.trapCards.forEach((tr) => {
    cards.push({ uid: tr.id, label: tr.label, isTrap: true, reason: tr.reason });
  });
  return cards.sort((a, b) => a.label.localeCompare(b.label) || a.uid.localeCompare(b.uid));
}

function renderStage1() {
  switchStage1Sub(state.s1.subStep || "A");
  const c = CASE_DATA[state.caseKey];

  // Render 1A Warmup
  let rightCount = 0;
  const wGrid = document.getElementById("s1WarmupGrid");
  wGrid.innerHTML = WARMUP_QUESTIONS.map((q) => {
    const ans = state.s1.warmup[q.id] || "";
    const isRight = ans === q.answer;
    if (isRight) rightCount++;
    const cls = !ans ? "" : isRight ? "correct" : "wrong";
    return `
      <div class="warmup-card-item ${cls}">
        <div class="warmup-q-text">${q.question}</div>
        <select class="easy-select" data-wq="${q.id}">
          ${q.options.map((o) => `<option value="${o.val}" ${ans === o.val ? "selected" : ""}>${o.label}</option>`).join("")}
        </select>
      </div>
    `;
  }).join("");

  const wBadge = document.getElementById("warmupStatusBadge");
  wBadge.textContent = `${rightCount} / 3 Benar`;
  wBadge.className = rightCount === 3 ? "pill pill-ok" : "pill pill-info";

  wGrid.querySelectorAll("[data-wq]").forEach((sel) => {
    sel.addEventListener("change", (e) => {
      state.s1.warmup[e.target.dataset.wq] = e.target.value;
      saveState();
      renderStage1();
    });
  });

  // Render 1B Manual Ledger
  const ledger = document.getElementById("manualLedgerTable");
  ledger.innerHTML =
    "<thead><tr>" + c.manualHeaders.map((h) => `<th>${h}</th>`).join("") + "</tr></thead>" +
    "<tbody>" + c.manualRows.map((r) =>
      "<tr>" + r.map((cell, i) => `<td class="${i === 2 || i === 3 ? "dup-cell" : ""}">${cell}</td>`).join("") + "</tr>"
    ).join("") + "</tbody>";

  // Render Card Pool
  const allCards = getStage1Cards();
  const pool = document.getElementById("fieldCardPool");
  pool.innerHTML = "";
  let leftInPool = 0;

  allCards.forEach((card) => {
    if (state.s1.placed[card.uid]) return;
    leftInPool++;
    const chip = document.createElement("div");
    chip.className = "field-chip" + (state.s1.selectedCardUid === card.uid ? " selected" : "");
    chip.draggable = true;
    chip.innerHTML = `<span>🔹</span><span>${card.label}</span>`;

    chip.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", card.uid);
      state.s1.selectedCardUid = card.uid;
    });
    chip.addEventListener("click", () => {
      state.s1.selectedCardUid = state.s1.selectedCardUid === card.uid ? null : card.uid;
      renderStage1();
    });
    pool.appendChild(chip);
  });

  document.getElementById("remainingCardsBadge").textContent = `${leftInPool} Kartu Tersisa`;

  // Render Map Tabel Drawers
  const drawers = document.getElementById("s1TableDrawers");
  drawers.innerHTML = "";

  getActiveTableKeys().forEach((tKey) => {
    const tbl = c.tables[tKey];
    const reqFields = tbl.fields.filter((f) => !f.jalurCOnly || state.track === "C");
    const placedHere = allCards.filter((x) => state.s1.placed[x.uid] === tKey);

    const box = document.createElement("div");
    box.className = "map-drawer" + (state.s1.selectedCardUid ? " ready-target" : "");
    box.innerHTML = `
      <div class="map-drawer-head">
        <span class="map-title">📁 ${tbl.name} (${placedHere.length}/${reqFields.length})</span>
        <span class="map-tag">${tbl.roleLabel}</span>
      </div>
      <div class="map-dropzone">
        ${placedHere.length === 0
          ? `<span class="map-empty-hint">Klik kartu di kiri, lalu klik kotak ${tbl.name} ini...</span>`
          : placedHere.map((item) => `
              <span class="placed-pill">
                ${item.label}
                <button type="button" data-rm="${item.uid}" title="Keluarkan kartu">×</button>
              </span>
            `).join("")
        }
      </div>
    `;

    box.addEventListener("dragover", (e) => {
      e.preventDefault();
      box.classList.add("drag-over");
    });
    box.addEventListener("dragleave", () => box.classList.remove("drag-over"));
    box.addEventListener("drop", (e) => {
      e.preventDefault();
      box.classList.remove("drag-over");
      const uid = e.dataTransfer.getData("text/plain") || state.s1.selectedCardUid;
      if (uid) placeCardInDrawer(uid, tKey);
    });
    box.addEventListener("click", (e) => {
      if (e.target.dataset.rm) {
        delete state.s1.placed[e.target.dataset.rm];
        saveState();
        renderStage1();
        return;
      }
      if (state.s1.selectedCardUid) {
        placeCardInDrawer(state.s1.selectedCardUid, tKey);
      }
    });

    drawers.appendChild(box);
  });

  const totalNeeded = getActiveTableKeys().reduce(
    (sum, tk) => sum + c.tables[tk].fields.filter((f) => !f.jalurCOnly || state.track === "C").length,
    0
  );
  const placedTotal = Object.keys(state.s1.placed).length;
  document.getElementById("s1ProgressText").textContent = `${placedTotal} / ${totalNeeded} Kolom Terisi`;
}

function placeCardInDrawer(uid, tKey) {
  const allCards = getStage1Cards();
  const card = allCards.find((x) => x.uid === uid);
  state.s1.selectedCardUid = null;
  if (!card) return;

  const sameNameExists = allCards.some((x) => state.s1.placed[x.uid] === tKey && x.label === card.label);
  if (sameNameExists) {
    showStage1Feedback(
      "Kolom Itu Sudah Ada di Map Ini!",
      `Map '${CASE_DATA[state.caseKey].tables[tKey].name}' sudah punya kolom '${card.label}'. Satu tabel tidak boleh punya 2 nama kolom kembar ya.`
    );
    renderStage1();
    return;
  }

  state.s1.placed[uid] = tKey;
  saveState();
  renderStage1();
}

function showStage1Feedback(title, msg) {
  const box = document.getElementById("redundancyAlert");
  document.getElementById("redundancyAlertTitle").textContent = title;
  document.getElementById("redundancyAlertMsg").textContent = msg;
  box.classList.remove("hidden");
}

function verifyStage1() {
  const warmupOk = WARMUP_QUESTIONS.every((q) => state.s1.warmup[q.id] === q.answer);
  if (!warmupOk) {
    switchStage1Sub("A");
    showStage1Feedback("Selesaikan Langkah 1A Dulu", "Pastikan ketiga soal pemanasan di Langkah 1A sudah berwarna hijau.");
    return;
  }

  const c = CASE_DATA[state.caseKey];
  const allCards = getStage1Cards();
  const problems = [];

  getActiveTableKeys().forEach((tKey) => {
    const tbl = c.tables[tKey];
    const expected = new Set(tbl.fields.filter((f) => !f.jalurCOnly || state.track === "C").map((f) => f.name));
    const actualList = allCards.filter((x) => state.s1.placed[x.uid] === tKey).map((x) => x.label);
    const actual = new Set(actualList);

    actualList.forEach((name) => {
      if (!expected.has(name)) {
        const trap = c.trapCards.find((tr) => tr.label === name);
        if (tKey === "trans" && trap) {
          problems.push(`Awas Duplikasi di ${tbl.name}: ${trap.reason} (Klik tanda × pada '${name}')`);
        } else {
          problems.push(`Kolom '${name}' salah map (bukan milik ${tbl.name}). Klik tanda × untuk memindahkannya.`);
        }
      }
    });

    expected.forEach((req) => {
      if (!actual.has(req)) {
        problems.push(`Map '${tbl.name}' masih belum diberi kartu kolom '${req}'.`);
      }
    });
  });

  if (problems.length > 0) {
    showStage1Feedback("Hampir Tepat! Yuk Perbaiki Sedikit:", problems[0]);
    appendLog("WARN", "CEK TAHAP 1", problems[0]);
    return;
  }

  document.getElementById("redundancyAlert").classList.add("hidden");
  state.s1.completed = true;
  state.scores.s1 = 25;
  state.unlockedStage = Math.max(state.unlockedStage, 2);
  updateScoreUI();
  renderStepper();
  saveState();
  appendLog("OK", "TAHAP 1 TUNTAS", "Semua kolom berhasil dipisah ke map tabel tanpa duplikasi! Lanjut ke Tahap 2.");
  switchStage(2);
}

/* ==================== TAHAP 2: ATUR KUNCI, JENIS DATA & TOMBOL RELASI BESAR ==================== */
function isFieldStillNeedingAttention(tKey, f) {
  if (f.expKey && f.keyType !== f.expKey) return true;
  if (f.type !== f.expType) return true;
  if (f.expType === "VARCHAR" && Number(f.length) < Number(f.expLen)) return true;
  if (f.expKey === "FK") {
    const wired = state.s2.wires.some(
      (w) => w.fromTable === f.refTable && w.fromFieldId === f.refField && w.toTable === tKey && w.toFieldId === f.id
    );
    if (!wired) return true;
  }
  return false;
}

function renderStage2() {
  const grid = document.getElementById("eerTablesGrid");
  grid.innerHTML = "";

  const refPanel = document.getElementById("jalurCRefPanel");
  if (state.track === "C") {
    refPanel.classList.remove("hidden");
    document.getElementById("selOnUpdate").value = state.s2.refIntegrity.onUpdate || "";
    document.getElementById("selOnDelete").value = state.s2.refIntegrity.onDelete || "";
  } else {
    refPanel.classList.add("hidden");
  }

  const leftStack = document.createElement("div");
  leftStack.className = "eer-left-stack";
  leftStack.appendChild(buildSchemaCard("master1"));
  leftStack.appendChild(buildSchemaCard("master2"));
  if (state.track === "C" && state.s2.schema.master3) {
    leftStack.appendChild(buildSchemaCard("master3"));
  }

  const rightStack = document.createElement("div");
  rightStack.className = "eer-right-stack";
  rightStack.appendChild(buildSchemaCard("trans"));

  grid.appendChild(leftStack);
  grid.appendChild(rightStack);

  grid.querySelectorAll(".table-scroll").forEach((sc) => {
    sc.addEventListener("scroll", () => requestAnimationFrame(drawEerWires));
  });

  requestAnimationFrame(drawEerWires);
}

function buildSchemaCard(tKey) {
  const tbl = state.s2.schema[tKey];
  const card = document.createElement("div");
  card.className = "schema-card";

  const rowsHtml = tbl.fields.map((f, idx) => {
    const needsWork = isFieldStillNeedingAttention(tKey, f);
    const isWired = state.s2.wires.some(
      (w) => (w.fromTable === tKey && w.fromFieldId === f.id) || (w.toTable === tKey && w.toFieldId === f.id)
    );
    const isPending = state.s2.pendingPin && state.s2.pendingPin.tableKey === tKey && state.s2.pendingPin.fieldId === f.id;

    // Dropdown Ukuran Ramah Pemula (tanpa mengetik angka!)
    let sizeControlHtml = "";
    if (f.type === "VARCHAR") {
      const badLen = !f.length || Number(f.length) < Number(f.expLen);
      sizeControlHtml = `
        <select class="cell-select ${badLen ? "needs-pick" : ""}" data-act="length" data-tbl="${tKey}" data-idx="${idx}">
          ${VARCHAR_SIZES.map((s) => `<option value="${s.val}" ${f.length === s.val ? "selected" : ""}>${s.label}</option>`).join("")}
        </select>
      `;
    } else if (f.type === "INT") {
      sizeControlHtml = `<select class="cell-select" disabled><option>Angka (4 digit)</option></select>`;
    } else {
      sizeControlHtml = `<select class="cell-select" disabled><option>Otomatis (-)</option></select>`;
    }

    // Aturan Otomatis saat PK dipilih vs Checkbox sederhana "Wajib Isi"
    let ruleHtml = "";
    if (f.keyType === "PK") {
      ruleHtml = `<span class="rule-badge-auto" title="Primary Key otomatis Unik & Tidak Boleh Kosong">✓ Unik &amp; Wajib</span>`;
    } else {
      ruleHtml = `
        <label class="wajib-toggle" title="Centang jika kolom ini wajib diisi (NOT NULL)">
          <input type="checkbox" data-act="notNull" data-tbl="${tKey}" data-idx="${idx}" ${f.notNull ? "checked" : ""} />
          Wajib Isi
        </label>
      `;
    }

    // Tombol Relasi Besar & Jelas
    let connectBtnHtml = `<span style="color:#94a3b8;font-size:11.5px;">-</span>`;
    if (f.keyType === "PK" && tKey !== "trans") {
      let cls = "connect-btn pk-btn";
      let txt = "🔌 Tarik dari PK";
      if (isPending) {
        cls = "connect-btn active-source";
        txt = "⚡ Klik FK Tujuan...";
      } else if (isWired) {
        cls = "connect-btn connected";
        txt = "✓ PK Terhubung";
      }
      connectBtnHtml = `<button type="button" class="${cls}" id="pin_${tKey}_${f.id}" data-pin-tbl="${tKey}" data-pin-fid="${f.id}">${txt}</button>`;
    } else if (f.keyType === "FK") {
      let cls = "connect-btn fk-btn";
      let txt = "🔗 Hubungkan FK";
      if (isWired) {
        cls = "connect-btn connected";
        txt = "✓ FK Terhubung";
      }
      connectBtnHtml = `<button type="button" class="${cls}" id="pin_${tKey}_${f.id}" data-pin-tbl="${tKey}" data-pin-fid="${f.id}">${txt}</button>`;
    }

    // Hint ramah (selalu tampil di Jalur A, atau tampil lembut saat masih belum tepat)
    const showHint = f.hint && (state.track === "A" || needsWork);

    return `
      <tr class="${needsWork ? "row-needs-attention" : ""}">
        <td>
          <div class="col-name-wrap">
            <span class="col-name-main">${f.keyType === "PK" ? "🔑 " : f.keyType === "FK" ? "🔗 " : ""}${f.name}</span>
            ${showHint ? `<span class="col-hint-tag">💡 ${f.hint}</span>` : ""}
          </div>
        </td>
        <td>
          <select class="cell-select ${f.keyType !== f.expKey ? "needs-pick" : ""}" data-act="keyType" data-tbl="${tKey}" data-idx="${idx}">
            <option value="" ${f.keyType === "" ? "selected" : ""}>Kolom Biasa</option>
            <option value="PK" ${f.keyType === "PK" ? "selected" : ""}>🔑 PK (Kunci Utama)</option>
            <option value="FK" ${f.keyType === "FK" ? "selected" : ""}>🔗 FK (Kunci Tamu)</option>
          </select>
        </td>
        <td>
          <select class="cell-select ${f.type !== f.expType ? "needs-pick" : ""}" data-act="type" data-tbl="${tKey}" data-idx="${idx}">
            ${FRIENDLY_TYPES.map((dt) => `<option value="${dt.val}" ${f.type === dt.val ? "selected" : ""}>${dt.label}</option>`).join("")}
          </select>
        </td>
        <td>${sizeControlHtml}</td>
        <td>${ruleHtml}</td>
        <td>${connectBtnHtml}</td>
      </tr>
    `;
  }).join("");

  card.innerHTML = `
    <div class="schema-card-head">
      <span>📋 ${tbl.name}</span>
      <span class="schema-card-role">${tKey === "trans" ? "Tabel Transaksi (Banyak / N)" : "Tabel Master (Satu / 1)"}</span>
    </div>
    <div class="table-scroll">
      <table class="schema-table">
        <thead>
          <tr>
            <th>Nama Field (Kolom)</th>
            <th>Peran Kunci</th>
            <th>Jenis Data</th>
            <th>Ukuran</th>
            <th>Aturan</th>
            <th>Kabel Relasi</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
  `;

  card.querySelectorAll("[data-act]").forEach((el) => {
    el.addEventListener("change", (e) => {
      const act = e.target.dataset.act;
      const tk = e.target.dataset.tbl;
      const idx = Number(e.target.dataset.idx);
      const field = state.s2.schema[tk].fields[idx];

      if (act === "type") {
        field.type = e.target.value;
        if (field.type === "INT") {
          field.length = "4";
        } else if (field.type === "DATE" || field.type === "BOOLEAN") {
          field.length = "-";
        } else if (field.type === "VARCHAR" && (field.length === "-" || field.length === "4" || !field.length)) {
          field.length = "10";
        }
      } else if (act === "length") {
        field.length = e.target.value;
      } else if (act === "keyType") {
        field.keyType = e.target.value;
        if (field.keyType === "PK") {
          field.notNull = true;
          field.unique = true;
          setStage2Feedback("info", "🔑 PK Dipilih!", `Karena <code>${field.name}</code> menjadi Kunci Utama (PK), sistem otomatis mengaktifkan aturan <b>Unik &amp; Wajib Isi</b>.`);
        } else if (field.keyType === "FK") {
          field.notNull = true;
          field.unique = false;
        }
        state.s2.wires = state.s2.wires.filter(
          (w) => !(w.fromTable === tk && w.fromFieldId === field.id) && !(w.toTable === tk && w.toFieldId === field.id)
        );
      } else if (act === "notNull") {
        field.notNull = e.target.checked;
      }

      saveState();
      renderStage2();
    });
  });

  card.querySelectorAll("[data-pin-tbl]").forEach((btn) => {
    btn.addEventListener("click", () => handleConnectorClick(btn.dataset.pinTbl, btn.dataset.pinFid));
  });

  return card;
}

function setStage2Feedback(kind, title, htmlMsg) {
  const box = document.getElementById("s2FeedbackBanner");
  const icon = document.getElementById("s2BannerIcon");
  const body = document.getElementById("s2BannerBody");
  box.className = `feedback-box feedback-${kind}`;
  icon.textContent = kind === "success" ? "✅" : kind === "warn" ? "⚠️" : kind === "error" ? "❌" : "💡";
  body.innerHTML = `<strong>${title}</strong> <span>${htmlMsg}</span>`;
}

function handleConnectorClick(tKey, fId) {
  const field = state.s2.schema[tKey].fields.find((f) => f.id === fId);
  if (!field) return;

  if (field.keyType === "PK") {
    state.s2.pendingPin = { tableKey: tKey, fieldId: fId };
    setStage2Feedback("info", "Langkah Berikutnya:", `Sekarang klik tombol biru <b>🔗 Hubungkan FK</b> pada kolom pasangan <code>${field.name}</code> di Tabel Transaksi kanan!`);
    renderStage2();
    return;
  }

  if (field.keyType === "FK") {
    if (!state.s2.pendingPin) {
      setStage2Feedback("warn", "Mulai dari PK Dulu Ya:", `Klik tombol kuning <b>🔌 Tarik dari PK</b> di Tabel Master kiri terlebih dahulu, baru klik tombol FK ini.`);
      return;
    }

    const src = state.s2.pendingPin;
    const srcTbl = state.s2.schema[src.tableKey];
    const srcField = srcTbl.fields.find((f) => f.id === src.fieldId);

    // Cek apakah pasangannya cocok agar pemula langsung terbimbing!
    if (field.refTable && (field.refTable !== src.tableKey || field.refField !== src.fieldId)) {
      setStage2Feedback(
        "warn",
        "Pasangan Kolom Belum Cocok:",
        `<code>${srcTbl.name}.${srcField.name}</code> seharusnya dihubungkan ke kolom <code>${srcField.name}</code> juga di Tabel Transaksi, bukan ke <code>${field.name}</code>.`
      );
      state.s2.pendingPin = null;
      renderStage2();
      return;
    }

    state.s2.wires = state.s2.wires.filter((w) => !(w.toTable === tKey && w.toFieldId === fId));
    state.s2.wires.push({ fromTable: src.tableKey, fromFieldId: src.fieldId, toTable: tKey, toFieldId: fId });
    state.s2.pendingPin = null;

    setStage2Feedback("success", "Kabel Relasi Terpasang!", `Berhasil menghubungkan <code>${srcTbl.name}.${srcField.name} (PK)</code> &rarr; <code>${state.s2.schema[tKey].name}.${field.name} (FK)</code>!`);
    appendLog("OK", "RELASI PK-FK", `${srcTbl.name}.${srcField.name} ──▶ ${state.s2.schema[tKey].name}.${field.name}`);
    saveState();
    renderStage2();
  }
}

function drawEerWires() {
  const svg = document.getElementById("eerSvgLayer");
  const board = document.getElementById("eerWorkspace");
  if (!svg || !board) return;

  const bRect = board.getBoundingClientRect();
  svg.setAttribute("width", board.scrollWidth);
  svg.setAttribute("height", board.scrollHeight);
  svg.innerHTML = "";

  state.s2.wires.forEach((w) => {
    const el1 = document.getElementById(`pin_${w.fromTable}_${w.fromFieldId}`);
    const el2 = document.getElementById(`pin_${w.toTable}_${w.toFieldId}`);
    if (!el1 || !el2) return;

    const r1 = el1.getBoundingClientRect();
    const r2 = el2.getBoundingClientRect();

    const x1 = r1.right - bRect.left + board.scrollLeft;
    const y1 = r1.top - bRect.top + r1.height / 2 + board.scrollTop;
    const x2 = r2.left - bRect.left + board.scrollLeft;
    const y2 = r2.top - bRect.top + r2.height / 2 + board.scrollTop;

    const midX = (x1 + x2) / 2;
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "#059669");
    path.setAttribute("stroke-width", "3");
    svg.appendChild(path);
  });
}

function getStage2Notes() {
  const notes = [];
  getActiveTableKeys().forEach((tKey) => {
    const tbl = state.s2.schema[tKey];
    tbl.fields.forEach((f) => {
      if (f.expKey === "PK" && f.keyType !== "PK") {
        notes.push(`Ubah peran kolom <code>${tbl.name}.${f.name}</code> menjadi <b>🔑 PK (Kunci Utama)</b>.`);
      } else if (f.expKey === "FK" && f.keyType !== "FK") {
        notes.push(`Ubah peran kolom <code>${tbl.name}.${f.name}</code> menjadi <b>🔗 FK (Kunci Tamu)</b>.`);
      } else if (f.expKey === "" && f.keyType !== "") {
        notes.push(`Kolom <code>${tbl.name}.${f.name}</code> cukup diset sebagai <b>Kolom Biasa</b>.`);
      }

      if (f.type !== f.expType) {
        notes.push(`Pilih jenis data <b>${f.expType}</b> untuk kolom <code>${tbl.name}.${f.name}</code>.`);
      } else if (f.expType === "VARCHAR" && Number(f.length) < Number(f.expLen)) {
        notes.push(`Ukuran <code>${tbl.name}.${f.name}</code> masih terlalu pendek (${f.length || "kosong"}), pilih ukuran <b>${f.expLen}</b> agar teks tidak terpotong.`);
      }

      if (f.expNN && !f.notNull) {
        notes.push(`Centang <b>Wajib Isi</b> pada kolom <code>${tbl.name}.${f.name}</code>.`);
      }
    });
  });

  state.s2.schema.trans.fields.filter((f) => f.expKey === "FK").forEach((fk) => {
    const connected = state.s2.wires.some(
      (w) => w.fromTable === fk.refTable && w.fromFieldId === fk.refField && w.toTable === "trans" && w.toFieldId === fk.id
    );
    if (!connected) {
      notes.push(`Tarik kabel penghubung dari PK <code>${fk.name}</code> ke FK <code>${state.s2.schema.trans.name}.${fk.name}</code>.`);
    }
  });

  if (state.track === "C") {
    if (state.s2.refIntegrity.onUpdate !== "CASCADE") {
      notes.push(`<b>Jalur C:</b> Pilih <b>CASCADE</b> pada aturan Saat Kode Diubah (ON UPDATE).`);
    }
    if (state.s2.refIntegrity.onDelete !== "RESTRICT") {
      notes.push(`<b>Jalur C:</b> Pilih <b>RESTRICT</b> pada aturan Saat Petugas Dihapus (ON DELETE).`);
    }
  }

  return notes;
}

function checkStage2(goNext) {
  const notes = getStage2Notes();
  if (notes.length > 0) {
    state.scores.s2 = Math.max(5, 25 - notes.length * 4);
    updateScoreUI();
    setStage2Feedback("warn", `Masih Ada ${notes.length} Bagian yang Perlu Dilengkapi:`, notes[0]);
    if (!goNext) return;
  } else {
    state.s2.completed = true;
    state.scores.s2 = 25;
    updateScoreUI();
    setStage2Feedback("success", "Rancangan Tabel Sempurna!", "Semua Kunci PK/FK, Jenis Data, Ukuran, dan Kabel Relasi sudah 100% tepat!");
    if (!goNext) {
      renderStepper();
      saveState();
      return;
    }
  }

  state.unlockedStage = Math.max(state.unlockedStage, 3);
  renderStepper();
  saveState();
  switchStage(3);
}

/* ==================== TAHAP 3: 2 BARIS CONTOH + 1 BARIS PRAKTIK & 5 UJI KASUS ==================== */
function renderStage3() {
  const tKeys = getActiveTableKeys();
  if (!tKeys.includes(state.s3.activeRecordTab)) state.s3.activeRecordTab = "master1";

  renderRecordTabsAndTable();
  renderAuditCards();
}

function isRow3CompleteForTable(tKey) {
  const tbl = state.s2.schema[tKey];
  const r3 = state.s3.row3[tKey] || {};
  return tbl.fields.every((f) => {
    if (!f.notNull && !f.expKey) return true;
    return Boolean((r3[f.name] || "").trim());
  });
}

function renderRecordTabsAndTable() {
  const c = CASE_DATA[state.caseKey];
  const tKeys = getActiveTableKeys();
  const tabsEl = document.getElementById("recordTablesTabs");

  tabsEl.innerHTML = tKeys.map((tk) => {
    const tbl = state.s2.schema[tk];
    const done = isRow3CompleteForTable(tk);
    const act = state.s3.activeRecordTab === tk ? "active" : "";
    return `<button type="button" class="tab-pill-btn ${act}" data-rtab="${tk}">${done ? "✅" : "✏️"} ${tbl.name}</button>`;
  }).join("");

  tabsEl.querySelectorAll("[data-rtab]").forEach((b) => {
    b.addEventListener("click", () => {
      state.s3.activeRecordTab = b.dataset.rtab;
      renderRecordTabsAndTable();
    });
  });

  const activeKey = state.s3.activeRecordTab;
  const tbl = state.s2.schema[activeKey];
  const exRow1 = c.sampleRecords[activeKey][0];
  const exRow2 = c.sampleRecords[activeKey][1];
  const userRow3 = state.s3.row3[activeKey];

  const thHtml = tbl.fields.map((f) => {
    const keyTag = f.keyType === "PK" ? " 🔑PK" : f.keyType === "FK" ? " 🔗FK" : "";
    return `<th><code>${f.name}</code>${keyTag}<br/><small style="color:#64748b;font-weight:600">${f.type || "?"}${f.length && f.length !== "-" ? `(${f.length})` : ""}</small></th>`;
  }).join("");

  const buildExampleTr = (num, rowData) => `
    <tr class="sim-row-example">
      <td><span class="example-tag">Contoh #${num}</span></td>
      ${tbl.fields.map((f) => `<td>${escapeHtml(rowData[f.name] || "")}</td>`).join("")}
    </tr>
  `;

  // Untuk kolom FK di baris #3, sediakan datalist daftar PK yang valid dari Tabel Master (baris 1, 2, dan baris 3 buatan siswa!)
  let datalistsHtml = "";
  const row3CellsHtml = tbl.fields.map((f) => {
    const val = userRow3[f.name] || "";
    const errKey = `${activeKey}__${f.name}`;
    const errMsg = state.s3.recordErrors[errKey] || "";
    const errCls = errMsg ? "input-err" : "";

    if (f.type === "BOOLEAN" || f.expType === "BOOLEAN") {
      return `
        <td>
          <select class="sim-input ${errCls}" data-r3-tbl="${activeKey}" data-r3-col="${f.name}" title="${escapeHtml(errMsg)}">
            <option value="" ${val === "" ? "selected" : ""}>-- Pilih --</option>
            <option value="TRUE" ${val === "TRUE" ? "selected" : ""}>TRUE (Ya/Sudah)</option>
            <option value="FALSE" ${val === "FALSE" ? "selected" : ""}>FALSE (Belum)</option>
          </select>
        </td>
      `;
    }

    if (f.type === "DATE" || f.expType === "DATE") {
      return `
        <td>
          <input type="date" class="sim-input ${errCls}" data-r3-tbl="${activeKey}" data-r3-col="${f.name}"
            value="${escapeHtml(val)}" title="${escapeHtml(errMsg)}" />
        </td>
      `;
    }

    let listAttr = "";
    let placeholder = `Ketik ${f.name}...`;
    if (f.refTable) {
      const listId = `dl_${activeKey}_${f.name}`;
      const p1 = c.sampleRecords[f.refTable][0][f.refField];
      const p2 = c.sampleRecords[f.refTable][1][f.refField];
      const p3 = (state.s3.row3[f.refTable] && state.s3.row3[f.refTable][f.refField]) || "";
      const opts = [p1, p2, p3].filter(Boolean);
      datalistsHtml += `<datalist id="${listId}">${opts.map((o) => `<option value="${escapeHtml(o)}"></option>`).join("")}</datalist>`;
      listAttr = `list="${listId}"`;
      placeholder = `Pilih/ketik ${f.name} terdaftar...`;
    } else if (f.expKey === "PK") {
      placeholder = `Kode unik baru (misal: ${c.sampleRecords[activeKey][2][f.name]})`;
    } else if (f.expType === "INT") {
      placeholder = `Isi angka...`;
    }

    return `
      <td>
        <input type="text" class="sim-input ${errCls}" ${listAttr}
          data-r3-tbl="${activeKey}" data-r3-col="${f.name}"
          placeholder="${escapeHtml(placeholder)}" value="${escapeHtml(val)}" title="${escapeHtml(errMsg)}" />
      </td>
    `;
  }).join("");

  document.getElementById("recordSimulatorContainer").innerHTML = `
    ${datalistsHtml}
    <table class="sim-table">
      <thead>
        <tr><th style="width:125px;">Baris Record</th>${thHtml}</tr>
      </thead>
      <tbody>
        ${buildExampleTr(1, exRow1)}
        ${buildExampleTr(2, exRow2)}
        <tr class="sim-row-practice">
          <td><span class="practice-tag">✏️ Isi Baris #3</span></td>
          ${row3CellsHtml}
        </tr>
      </tbody>
    </table>
  `;

  document.querySelectorAll("[data-r3-tbl]").forEach((inp) => {
    const ev = inp.tagName === "SELECT" || inp.type === "date" ? "change" : "input";
    inp.addEventListener(ev, (e) => {
      const tk = e.target.dataset.r3Tbl;
      const col = e.target.dataset.r3Col;
      state.s3.row3[tk][col] = e.target.value.trim();
      delete state.s3.recordErrors[`${tk}__${col}`];
      e.target.classList.remove("input-err");
      saveState();
    });
  });

  const badge = document.getElementById("recordValidBadge");
  if (state.s3.recordsValidated) {
    badge.className = "pill pill-ok";
    badge.textContent = "Semua Baris #3 Valid ✓";
  } else {
    badge.className = "pill pill-info";
    badge.textContent = "Lengkapi Baris #3 di Tiap Tab";
  }
}

function fillHelperRow3() {
  const c = CASE_DATA[state.caseKey];
  getActiveTableKeys().forEach((tk) => {
    const sample3 = c.sampleRecords[tk][2];
    Object.keys(sample3).forEach((col) => {
      if (state.s3.row3[tk][col] !== undefined) {
        state.s3.row3[tk][col] = sample3[col];
      }
    });
  });
  state.s3.recordErrors = {};
  saveState();
  renderRecordTabsAndTable();

  const alertBox = document.getElementById("recordValidationAlert");
  alertBox.className = "feedback-box feedback-info";
  alertBox.innerHTML = `<span class="fb-icon">✨</span><div class="fb-content"><strong>Contoh Baris #3 Terisi!</strong> Perhatikan di tiap tab bagaimana kode PK tidak kembar dengan Contoh #1 &amp; #2, lalu klik <b>▶ Uji Tabel Sekarang</b>.</div>`;
  alertBox.classList.remove("hidden");
}

function demoFakeForeignKey() {
  fillHelperRow3();
  state.s3.activeRecordTab = "trans";
  state.s3.row3.trans.nis = "999999"; // NIS yang tidak pernah terdaftar di tabel induk
  validateRow3Records();
}

function validateRow3Records() {
  const c = CASE_DATA[state.caseKey];
  const errs = [];
  const cellErrs = {};
  const validMasterPks = {};

  getActiveTableKeys().forEach((tk) => {
    const tbl = state.s2.schema[tk];
    const ex1 = c.sampleRecords[tk][0];
    const ex2 = c.sampleRecords[tk][1];
    const r3 = state.s3.row3[tk];

    const pkCol = tbl.fields.find((f) => f.expKey === "PK");
    if (tk !== "trans" && pkCol) {
      validMasterPks[tk] = new Set([ex1[pkCol.name], ex2[pkCol.name]]);
    }

    tbl.fields.forEach((f) => {
      const val = (r3[f.name] || "").trim();
      const eKey = `${tk}__${f.name}`;

      if ((f.notNull || f.expKey) && !val) {
        const msg = `Baris #3 pada ${tbl.name}: kolom '${f.name}' belum diisi!`;
        errs.push(msg);
        cellErrs[eKey] = msg;
        return;
      }
      if (!val) return;

      if ((f.type === "INT" || f.expType === "INT") && !/^-?\d+$/.test(val)) {
        const msg = `Kolom '${f.name}' di ${tbl.name} harus diisi angka bulat (contoh: 10), bukan huruf "${val}".`;
        errs.push(msg);
        cellErrs[eKey] = msg;
      }

      if (f.type === "VARCHAR" && Number(f.length) > 0 && val.length > Number(f.length)) {
        const msg = `Teks "${val}" (${val.length} huruf) terpotong karena ukuran '${f.name}' di Tahap 2 cuma ${f.length}!`;
        errs.push(msg);
        cellErrs[eKey] = msg;
      }

      if (f.expKey === "PK") {
        const existing = [ex1[f.name].toLowerCase(), ex2[f.name].toLowerCase()];
        if (existing.includes(val.toLowerCase())) {
          const msg = `Kode PK '${val}' pada ${tbl.name} DITOLAK karena kembar dengan Contoh #1/#2! Gunakan kode unik baru.`;
          errs.push(msg);
          cellErrs[eKey] = msg;
        } else if (validMasterPks[tk]) {
          validMasterPks[tk].add(val);
        }
      }
    });
  });

  // Cek kecocokan FK di Tabel Transaksi Baris #3 dengan PK Tabel Master
  const transTbl = state.s2.schema.trans;
  transTbl.fields.filter((f) => f.refTable).forEach((fk) => {
    const val = (state.s3.row3.trans[fk.name] || "").trim();
    const allowedSet = validMasterPks[fk.refTable] || new Set();
    const parentName = state.s2.schema[fk.refTable].name;
    if (val && !allowedSet.has(val)) {
      const msg = `DITOLAK DBMS (Kode Tamu Palsu/Yatim): '${fk.name}' = "${val}" tidak ditemukan di ${parentName}! Pilih kode yang sudah terdaftar (${[...allowedSet].join(", ")}).`;
      errs.push(msg);
      cellErrs[`trans__${fk.name}`] = msg;
    }
  });

  state.s3.recordErrors = cellErrs;
  state.s3.recordsValidated = errs.length === 0;

  const alertBox = document.getElementById("recordValidationAlert");
  alertBox.classList.remove("hidden");
  if (errs.length === 0) {
    alertBox.className = "feedback-box feedback-success";
    alertBox.innerHTML = `<span class="fb-icon">✅</span><div class="fb-content"><strong>Mantap! Baris #3 di Semua Tabel Valid!</strong> Kode PK unik dan kode penghubung FK cocok sempurna dengan Tabel Master.</div>`;
  } else {
    alertBox.className = "feedback-box feedback-error";
    alertBox.innerHTML = `<span class="fb-icon">🚫</span><div class="fb-content"><strong>DBMS Menemukan Kesalahan Data:</strong> ${escapeHtml(errs[0])}</div>`;
    const firstTab = Object.keys(cellErrs)[0];
    if (firstTab) state.s3.activeRecordTab = firstTab.split("__")[0];
  }

  saveState();
  renderRecordTabsAndTable();
  return errs;
}

function renderAuditCards() {
  const grid = document.getElementById("auditCardsGrid");
  const badge = document.getElementById("auditSummaryBadge");

  if (state.s3.results.length === 0) {
    badge.className = "pill pill-info";
    badge.textContent = "Menunggu Uji";
    grid.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:16px; color:#475569;">
        Setelah mengisi <strong>Baris #3</strong> di atas (atau klik <em>✨ Bantu Isi Contoh Baris #3</em>), tekan tombol hijau <strong>▶ Uji Tabel Sekarang</strong> untuk melihat hasil pemeriksaan!
      </div>
    `;
    return;
  }

  const passed = state.s3.results.filter((r) => r.passed).length;
  badge.className = passed === 5 ? "pill pill-ok" : "pill pill-danger";
  badge.textContent = `${passed} / 5 Lolos`;

  grid.innerHTML = state.s3.results.map((r) => `
    <div class="audit-item ${r.passed ? "pass" : "fail"}">
      <div class="audit-head">
        <span>${r.title}</span>
        <span class="pill ${r.passed ? "pill-ok" : "pill-danger"}">${r.passed ? "AMAN ✓" : "PERLU PERBAIKAN"}</span>
      </div>
      <div class="audit-story">${r.story}</div>
      <div class="audit-explain">${r.explain}</div>
    </div>
  `).join("");
}

function runStage3Audit() {
  const c = CASE_DATA[state.caseKey];
  const m1 = state.s2.schema.master1;
  const m2 = state.s2.schema.master2;
  const tr = state.s2.schema.trans;

  const recErrs = validateRow3Records();
  const s2Notes = getStage2Notes();

  // Uji 1: Siswa bernama kembar "Ahmad Fauzan" & PK semua tabel
  const allPksSet = getActiveTableKeys().every((tk) =>
    state.s2.schema[tk].fields.some((f) => f.expKey === "PK" && f.keyType === "PK" && f.notNull)
  );

  // Uji 2: Panjang Nama Alat / Judul Buku / Nama Mapel tidak terpotong (50)
  const itemField = m2.fields.find((f) => f.focus === "length");
  const lenOk = itemField && itemField.type === "VARCHAR" && Number(itemField.length) >= 50;

  // Uji 3: Tipe data angka hitung (INT) & Tanggal/Boolean
  const stockField = m2.fields.find((f) => f.focus === "type");
  const typesOk =
    stockField && stockField.type === "INT" &&
    tr.fields.filter((f) => f.focus === "typeB").every((f) => f.type === f.expType);

  // Uji 4: Kabel Relasi FK menangkal kode palsu
  const fksConnected = tr.fields.filter((f) => f.expKey === "FK").every((fk) =>
    fk.keyType === "FK" &&
    state.s2.wires.some((w) => w.fromTable === fk.refTable && w.toFieldId === fk.id)
  );
  const jalurCOk = state.track !== "C" || (state.s2.refIntegrity.onUpdate === "CASCADE" && state.s2.refIntegrity.onDelete === "RESTRICT");
  const fkTestOk = fksConnected && jalurCOk;

  // Uji 5: Baris #3 terisi valid & konsisten
  const row3Ok = recErrs.length === 0 && s2Notes.length === 0;

  state.s3.results = [
    {
      title: "1. Uji Nama Siswa Kembar",
      story: "Ada 2 siswa bernama sama persis 'Ahmad Fauzan' masuk ke sistem bersamaan.",
      passed: allPksSet,
      explain: allPksSet
        ? "Aman! Karena setiap tabel memakai kode unik sebagai 🔑 PK, data kedua Ahmad Fauzan tidak tertukar."
        : "Belum aman: masih ada tabel di Tahap 2 yang belum diberi 🔑 PK (Kunci Utama)."
    },
    {
      title: "2. Uji Nama Panjang Anti-Terpotong",
      story: `Menyimpan teks panjang "${c.sampleItemName}" (${c.sampleItemName.length} karakter).`,
      passed: lenOk,
      explain: lenOk
        ? `Aman! Ukuran kolom '${itemField.name}' sudah diset Panjang (50) sehingga nama tersimpan utuh.`
        : `Teks terpotong! Klik '← Perbaiki Tahap 2' lalu ubah ukuran '${itemField.name}' dari 5 menjadi 50.`
    },
    {
      title: "3. Uji Hitung Angka & Format Tanggal",
      story: `Sistem menghitung otomatis kolom '${stockField.name}' serta memeriksa tanggal & status transaksi.`,
      passed: typesOk,
      explain: typesOk
        ? "Aman! Angka hitungan sudah memakai INT, tanggal memakai DATE, dan status memakai BOOLEAN."
        : `Periksa Tahap 2: pastikan '${stockField.name}' memakai INT, serta tanggal/status di Tabel Transaksi sudah dipilih.`
    },
    {
      title: "4. Uji Tolak Kode Palsu (Kabel FK)",
      story: "Seseorang mencoba menginput transaksi dengan NIS 999999 yang belum terdaftar.",
      passed: fkTestOk,
      explain: fkTestOk
        ? "Aman! Kabel penghubung 🔗 FK berhasil menjaga tabel dan langsung menolak kode yang tidak terdaftar."
        : `Kabel relasi 🔗 FK di Tahap 2 belum lengkap${state.track === "C" ? " atau aturan Jalur C belum tepat" : ""}.`
    },
    {
      title: "5. Uji Baris Data #3 Buatanmu",
      story: "Memeriksa apakah Baris #3 yang kamu isi di setiap tab tabel sudah lengkap dan cocok.",
      passed: row3Ok,
      explain: row3Ok
        ? "Sempurna! Seluruh 3 baris record per tabel valid, bebas duplikasi, dan siap dipakai aplikasi nyata."
        : recErrs.length > 0
          ? `Perbaiki kotak merah pada Baris #3 di atas: ${recErrs[0]}`
          : `Masih ada catatan kecil di Tahap 2: ${s2Notes[0].replace(/<[^>]+>/g, "")}`
    }
  ];

  const passCount = state.s3.results.filter((r) => r.passed).length;
  state.scores.s3 = passCount * 5;
  if (s2Notes.length === 0) {
    state.s2.completed = true;
    state.scores.s2 = 25;
  }

  updateScoreUI();
  renderStepper();
  renderAuditCards();
  saveState();

  if (passCount === 5) {
    state.s3.completed = true;
    document.getElementById("btnProceedStage4").classList.remove("hidden");
    appendLog("OK", "LOLOS 5/5 UJI", "Luar biasa! Tabel & baris datamu lolos seluruh 5 pengujian. Silakan lanjut ke Tahap 4!");
  } else {
    document.getElementById("btnProceedStage4").classList.add("hidden");
    appendLog("WARN", `HASIL UJI ${passCount}/5`, "Perbaiki bagian yang bertanda merah lalu klik '▶ Uji Tabel Sekarang' lagi.");
  }
}

/* ==================== TAHAP 4: 8 OPERASI DASAR SANTAI TANPA TIMER ==================== */
function renderStage4() {
  const scenarios = CASE_DATA[state.caseKey].s4Scenarios;
  const idx = Math.min(state.s4.idx, scenarios.length - 1);
  const current = scenarios[idx];

  document.getElementById("s4MiniScore").textContent = `Benar: ${state.s4.correctCount} / 8`;

  if (state.s4.finished) {
    document.getElementById("s4QuestionCounter").textContent = "Selesai 8 / 8 Soal";
    document.getElementById("s4ScenarioCategory").textContent = "🎉 Tahap 4 Selesai!";
    document.getElementById("s4ScenarioText").innerHTML =
      `Kamu berhasil menjawab benar <strong>${state.s4.correctCount} dari 8</strong> perintah dasar DBMS. Isi refleksi singkat di bawah lalu unduh Sertifikatmu!`;
    document.getElementById("s4FeedbackBox").classList.add("hidden");
    document.getElementById("btnShowCertificate").classList.remove("hidden");
  } else {
    document.getElementById("s4QuestionCounter").textContent = `Soal ${idx + 1} dari ${scenarios.length}`;
    document.getElementById("s4ScenarioCategory").textContent = `Kategori: ${current.cat}`;
    document.getElementById("s4ScenarioText").innerHTML = current.html;

    const fbBox = document.getElementById("s4FeedbackBox");
    if (state.s4.answeredCurrent) {
      fbBox.classList.remove("hidden");
      const isRight = state.s4.lastChoice === current.op;
      const fbText = document.getElementById("s4FeedbackText");
      fbText.style.color = isRight ? "#065f46" : "#991b1b";
      fbText.innerHTML = isRight
        ? `✅ Tepat Sekali! Jawabannya <code>${current.op}</code> — ${current.explain}`
        : `💡 Belum tepat (kamu memilih <code>${state.s4.lastChoice}</code>). Yang benar adalah <code>${current.op}</code> — ${current.explain}`;
      document.getElementById("s4SqlPreview").textContent = `Contoh SQL: ${current.sql}`;
      document.getElementById("btnNextS4").textContent =
        idx === scenarios.length - 1 ? "Lihat Hasil & Buka Sertifikat →" : "Lanjut Soal Berikutnya →";
    } else {
      fbBox.classList.add("hidden");
    }
  }

  // Render 2 Kelompok Tombol Operasi
  const wrap = document.getElementById("s4OperationsGrid");
  const disableBtns = state.s4.answeredCurrent || state.s4.finished;

  wrap.innerHTML = OPS_GROUPS.map((grp) => `
    <div class="ops-group-card">
      <div class="ops-group-title">${grp.title}</div>
      <div class="ops-btn-grid">
        ${grp.items.map((it) => `
          <button type="button" class="op-choice-btn" data-op="${it.cmd}" ${disableBtns ? "disabled" : ""}>
            <span class="op-cmd">${it.cmd}</span>
            <span class="op-desc">${it.desc}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `).join("");

  wrap.querySelectorAll("[data-op]").forEach((btn) => {
    btn.addEventListener("click", () => chooseStage4Op(btn.dataset.op));
  });
}

function chooseStage4Op(chosen) {
  if (state.s4.answeredCurrent || state.s4.finished) return;
  const current = CASE_DATA[state.caseKey].s4Scenarios[state.s4.idx];
  state.s4.answeredCurrent = true;
  state.s4.lastChoice = chosen;

  if (chosen === current.op) {
    state.s4.correctCount++;
    appendLog("OK", chosen, current.sql);
  } else {
    appendLog("WARN", chosen, `Seharusnya ${current.op}: ${current.explain}`);
  }

  state.scores.s4 = Math.round((state.s4.correctCount / 8) * 25);
  updateScoreUI();
  saveState();
  renderStage4();
}

function nextStage4Question() {
  const totalQ = CASE_DATA[state.caseKey].s4Scenarios.length;
  if (state.s4.idx + 1 >= totalQ) {
    state.s4.finished = true;
    state.s4.answeredCurrent = false;
    state.scores.s4 = Math.round((state.s4.correctCount / 8) * 25);
    updateScoreUI();
    renderStepper();
    saveState();
    renderStage4();
    appendLog("OK", "SELESAI", `Seluruh tahapan selesai dengan skor total ${getTotalScore()}/100!`);
  } else {
    state.s4.idx++;
    state.s4.answeredCurrent = false;
    state.s4.lastChoice = "";
    saveState();
    renderStage4();
  }
}

function restartStage4() {
  state.s4.idx = 0;
  state.s4.correctCount = 0;
  state.s4.answeredCurrent = false;
  state.s4.finished = false;
  state.s4.lastChoice = "";
  state.scores.s4 = 0;
  document.getElementById("btnShowCertificate").classList.add("hidden");
  updateScoreUI();
  renderStepper();
  saveState();
  renderStage4();
}

/* ==================== SKOR & SERTIFIKAT PNG ==================== */
function getTotalScore() {
  return Math.min(100, state.scores.s1 + state.scores.s2 + state.scores.s3 + state.scores.s4);
}

function getKktpInfo(score) {
  if (score >= 90) return { stars: "★★★", label: "MAHIR (Tuntas — Pengayaan)" };
  if (score >= 75) return { stars: "★★☆", label: "CAKAP (Tuntas Minimal KKTP 75)" };
  if (score >= 60) return { stars: "★☆☆", label: "LAYAK (Perlu Penguatan Sedikit Lagi)" };
  return { stars: "☆☆☆", label: "BARU BERKEMBANG" };
}

function updateScoreUI() {
  const total = getTotalScore();
  const info = getKktpInfo(total);
  document.getElementById("totalScoreDisplay").textContent = total;
  document.getElementById("starRatingDisplay").textContent = info.stars;
}

function renderCertificateCanvas() {
  const canvas = document.getElementById("certificateCanvas");
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  const total = getTotalScore();
  const kktp = getKktpInfo(total);
  const caseTitle = CASE_DATA[state.caseKey].shortTitle;
  const dateStr = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  const trackNames = {
    A: "Jalur A (Pendampingan)",
    B: "Jalur B (Reguler — 3 Tabel)",
    C: "Jalur C (Pengayaan — 4 Tabel)"
  };

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "#0284c7";
  ctx.fillRect(0, 0, w, 16);
  ctx.fillRect(0, h - 16, w, 16);

  ctx.strokeStyle = "#0284c7";
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 28, w - 48, h - 56);

  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 1;
  ctx.strokeRect(32, 36, w - 64, h - 72);

  ctx.fillStyle = "#e0f2fe";
  ctx.fillRect(230, 48, 460, 28);
  ctx.fillStyle = "#0369a1";
  ctx.font = "bold 12.5px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`SMK NEGERI 2 SURAKARTA • PPLG • ${trackNames[state.track].toUpperCase()}`, w / 2, 67);

  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 26px 'Segoe UI', sans-serif";
  ctx.fillText("SERTIFIKAT LOLOS AUDIT SKEMA BASIS DATA", w / 2, 110);

  ctx.fillStyle = "#475569";
  ctx.font = "13.5px 'Segoe UI', sans-serif";
  ctx.fillText("Diberikan atas keberhasilan merancang struktur tabel relasional bebas redundansi kepada:", w / 2, 136);

  ctx.fillStyle = "#0284c7";
  ctx.font = "bold 24px 'Segoe UI', sans-serif";
  ctx.fillText(state.groupName, w / 2, 172);

  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(80, 190, w - 160, 78);
  ctx.strokeStyle = "#cbd5e1";
  ctx.strokeRect(80, 190, w - 160, 78);

  ctx.textAlign = "left";
  ctx.fillStyle = "#334155";
  ctx.font = "12.5px 'Segoe UI', sans-serif";
  ctx.fillText(`• System Analyst: ${state.roles.analyst}`, 102, 218);
  ctx.fillText(`• Database Architect: ${state.roles.architect}`, 102, 246);
  ctx.fillText(`• Relationship Engineer: ${state.roles.engineer}`, 470, 218);
  ctx.fillText(`• QA Tester & Presenter: ${state.roles.tester}`, 470, 246);

  ctx.fillStyle = "#eff6ff";
  ctx.fillRect(110, 282, w - 220, 112);
  ctx.strokeStyle = "#93c5fd";
  ctx.strokeRect(110, 282, w - 220, 112);

  ctx.textAlign = "center";
  ctx.fillStyle = "#1e3a8a";
  ctx.font = "bold 13.5px 'Segoe UI', sans-serif";
  ctx.fillText(`Studi Kasus: ${caseTitle} (${CASE_DATA[state.caseKey].dbName})`, w / 2, 306);

  ctx.fillStyle = "#d97706";
  ctx.font = "bold 26px 'Segoe UI', sans-serif";
  ctx.fillText(`${kktp.stars}   SKOR AKHIR: ${total} / 100`, w / 2, 342);

  ctx.fillStyle = "#065f46";
  ctx.font = "bold 13px 'Segoe UI', sans-serif";
  ctx.fillText(
    `Predikat KKTP: ${kktp.label}  [Tahap 1: ${state.scores.s1} | Tahap 2: ${state.scores.s2} | Tahap 3: ${state.scores.s3} | Tahap 4: ${state.scores.s4}]`,
    w / 2,
    370
  );

  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(80, 408, w - 160, 68);
  ctx.strokeStyle = "#e2e8f0";
  ctx.strokeRect(80, 408, w - 160, 68);

  const ref1 = (state.s4.reflectionMastered || "Memahami pemisahan tabel serta fungsi Primary Key dan Foreign Key.").slice(0, 88);
  const ref2 = (state.s4.reflectionImprove || "Siap melanjutkan praktik kueri SQL pada pertemuan berikutnya.").slice(0, 88);

  ctx.textAlign = "left";
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 11.5px 'Segoe UI', sans-serif";
  ctx.fillText("Catatan Refleksi Kelompok (Exit Ticket):", 96, 428);
  ctx.font = "11.5px 'Segoe UI', sans-serif";
  ctx.fillStyle = "#475569";
  ctx.fillText(`★ Hal yang Dipahami: ${ref1}`, 96, 447);
  ctx.fillText(`✦ Rencana Belajar: ${ref2}`, 96, 464);

  ctx.fillStyle = "#475569";
  ctx.font = "12px 'Segoe UI', sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(`Surakarta, ${dateStr}`, 85, 514);
  ctx.fillText("Mata Pelajaran: Dasar-Dasar PPLG (Kelas X / Fase E)", 85, 534);

  ctx.textAlign = "right";
  ctx.fillText("Guru Pengampu / Penyusun Modul,", w - 85, 514);
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 12.5px 'Segoe UI', sans-serif";
  ctx.fillText("Wava Al Qudsi (PTIK UNS • SMKN 2 Surakarta)", w - 85, 542);
}

function downloadCertificatePng() {
  const canvas = document.getElementById("certificateCanvas");
  const link = document.createElement("a");
  const safe = state.groupName.replace(/[^a-zA-Z0-9_-]/g, "_");
  link.download = `Sertifikat_DataBengkel_${safe}_Jalur${state.track}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

/* ==================== LOG RINGKAS & HELPER ==================== */
function appendLog(status, mod, msg) {
  const tbody = document.getElementById("dbmsLogBody");
  if (!tbody) return;
  state.logCounter++;
  document.getElementById("logCountBadge").textContent = String(state.logCounter);

  const time = new Date().toTimeString().split(" ")[0];
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td style="width:60px"><span class="log-tag ${status}">${status}</span></td>
    <td style="width:75px;color:#64748b">${time}</td>
    <td style="width:155px"><strong>${escapeHtml(mod)}</strong></td>
    <td>${escapeHtml(msg)}</td>
  `;
  tbody.appendChild(tr);

  const sc = document.getElementById("outputLogScroll");
  if (sc) sc.scrollTop = sc.scrollHeight;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
