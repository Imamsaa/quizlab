/*
 * BANK SOAL REMIDI ASAS — KELAS 9A INFORMATIKA
 *
 * Sumber: Latihan Soal Infor Kelas 9.docx, bagian A (25 soal pilihan ganda).
 * Setiap soal sumber dikembangkan menjadi 4 variasi yang setara tingkat
 * kesulitannya. Total 100 butir. Indeks jawaban benar dimulai dari 0.
 *
 * Satu sesi mengambil 40 soal secara acak dari bank 100 butir.
 * Jangan mengubah jumlah soal sesi tanpa menyelaraskannya dengan konfigurasi
 * dan mesin ujian di remidi-asas/js/app.js.
 */

window.REMIDI_ASAS_CONFIG = {
  questionsPerSession: 40,
  enabledClass: "9A",
  enabledSubject: "Informatika",
  durationMinutes: 45,
  antiCheatEnabled: true,
  googleAppsScriptUrl: "https://script.google.com/macros/s/AKfycbzRAqVPOOe982Rozm6K--1n2ZvKUqx5gYnVYjqs-zFtvYrgVvWMzNDNn1NHO1UAKTll/exec"
};

const REMIDI_ASAS_GROUPS = [
  {
    source: 1,
    topic: "Struktur Data — Stack",
    options: ["Queue", "Stack", "Array", "Linked List"],
    answer: 1,
    explanation: "Stack menerapkan prinsip LIFO (Last In, First Out): data yang terakhir dimasukkan akan diambil lebih dahulu.",
    variants: [
      "Di ruang penyimpanan laboratorium, kotak-kotak alat ditumpuk. Kotak yang terakhir diletakkan harus diambil terlebih dahulu. Struktur data yang menerapkan prinsip tersebut adalah ....",
      "Di tempat pencucian, piring disusun bertumpuk. Piring yang paling akhir diletakkan di bagian atas dan diambil pertama kali. Struktur data yang sesuai adalah ....",
      "Sebuah aplikasi menyimpan riwayat tindakan. Ketika pengguna menekan Undo, tindakan paling baru dibatalkan terlebih dahulu. Struktur data yang digunakan adalah ....",
      "Buku-buku disusun bertumpuk di meja. Buku yang terakhir diletakkan harus diambil lebih dahulu agar tumpukan tidak berantakan. Prinsip ini sesuai dengan struktur data ...."
    ]
  },
  {
    source: 2,
    topic: "Struktur Data — FIFO",
    options: ["LIFO", "FIFO", "Sorting", "Searching"],
    answer: 1,
    explanation: "FIFO (First In, First Out) berarti data atau orang yang masuk lebih dahulu akan dilayani atau dikeluarkan lebih dahulu.",
    variants: [
      "Di loket pengambilan seragam, siswa yang datang lebih dahulu seharusnya dilayani lebih dahulu. Namun petugas justru melayani siswa yang baru datang. Sistem tersebut tidak menerapkan prinsip ....",
      "Pada antrean pembelian tiket, orang yang datang lebih awal seharusnya mendapat layanan lebih awal. Jika orang yang baru datang justru didahulukan, prinsip yang tidak diterapkan adalah ....",
      "Antrean di kantin seharusnya melayani pembeli sesuai urutan kedatangan. Ketika pembeli paling belakang dilayani lebih dahulu, sistem tersebut melanggar prinsip ....",
      "Dalam antrean pemeriksaan buku perpustakaan, pengunjung yang datang pertama seharusnya diproses pertama. Petugas yang mendahulukan pengunjung terbaru tidak menerapkan prinsip ...."
    ]
  },
  {
    source: 3,
    topic: "Struktur Data — Queue",
    options: ["Tree", "Stack", "Queue", "Graph"],
    answer: 2,
    explanation: "Queue merupakan struktur data dengan prinsip FIFO, sehingga data yang masuk lebih dahulu diproses lebih dahulu.",
    variants: [
      "Layanan antar-jemput menyimpan alamat pelanggan berdasarkan urutan pemesanan. Pengemudi mendatangi pelanggan yang memesan lebih awal terlebih dahulu. Struktur data yang paling sesuai adalah ....",
      "Sistem antrean klinik memanggil pasien berdasarkan urutan pendaftaran. Struktur data yang paling tepat untuk menggambarkan proses tersebut adalah ....",
      "Mesin pencetak menerima beberapa dokumen. Dokumen yang dikirim lebih dahulu dicetak lebih dahulu. Struktur data yang sesuai untuk mengatur antrean cetak tersebut adalah ....",
      "Pada loket pembayaran, nomor antrean diproses dari nomor paling awal menuju nomor berikutnya. Prinsip tersebut paling sesuai dengan struktur data ...."
    ]
  },
  {
    source: 4,
    topic: "Ekspresi Logika — AND",
    options: ["Semua kondisi bernilai TRUE", "Semua kondisi bernilai FALSE", "Salah satu kondisi bernilai TRUE", "Tidak ada kondisi yang diperiksa"],
    answer: 0,
    explanation: "Operator AND menghasilkan TRUE hanya jika seluruh kondisi yang digabungkan bernilai TRUE.",
    variants: [
      "Gerbang digital memiliki dua syarat yang wajib dipenuhi sekaligus agar terbuka. Operator AND menghasilkan TRUE apabila ....",
      "Sebuah akun dapat masuk jika nama pengguna benar dan kata sandi benar. Operator AND menghasilkan TRUE ketika ....",
      "Lampu indikator menyala hanya jika sensor A dan sensor B aktif. Dalam operasi AND, hasil TRUE terjadi jika ....",
      "Sebuah formulir diterima jika data nama dan nomor peserta sama-sama valid. Pernyataan yang digabungkan dengan AND bernilai TRUE apabila ...."
    ]
  },
  {
    source: 5,
    topic: "Ekspresi Logika — OR",
    options: ["OR", "AND", "NOT", "XOR"],
    answer: 0,
    explanation: "Operator OR menghasilkan TRUE apabila setidaknya satu kondisi bernilai TRUE. Kedua kondisi tidak harus sama-sama TRUE.",
    variants: [
      "Peserta kegiatan diterima jika berusia minimal 13 tahun ATAU memperoleh rekomendasi khusus dari pembina. Jika syarat usia adalah A dan rekomendasi adalah B, operator yang tepat adalah ....",
      "Siswa boleh mengikuti kegiatan jika membawa kartu anggota ATAU mendapat izin guru. Operator yang tepat untuk menggabungkan kedua syarat tersebut adalah ....",
      "Sebuah alarm aktif jika pintu terbuka ATAU jendela terbuka. Operator logika yang digunakan untuk kondisi tersebut adalah ....",
      "Peserta lomba dapat mendaftar jika sudah mengisi formulir ATAU mendapat pendaftaran langsung dari panitia. Hubungan kedua kondisi itu menggunakan operator ...."
    ]
  },
  {
    source: 6,
    topic: "Ekspresi Logika — AND dan OR",
    options: ["NULL", "TRUE", "FALSE", "ERROR"],
    answer: 1,
    explanation: "Kerjakan bagian dalam tanda kurung terlebih dahulu. AND bernilai TRUE hanya jika kedua operand TRUE, lalu hasilnya digabungkan dengan OR.",
    variants: [
      { question: "Diketahui A=TRUE, B=FALSE, dan C=TRUE. Nilai ekspresi (A AND B) OR C adalah ....", answer: 1 },
      { question: "Diketahui A=TRUE, B=TRUE, dan C=FALSE. Nilai dari ekspresi (A AND B) OR C adalah ....", answer: 1 },
      { question: "Diketahui A=FALSE, B=TRUE, dan C=TRUE. Hasil ekspresi (A AND B) OR C adalah ....", answer: 1 },
      { question: "Diketahui A=TRUE, B=FALSE, dan C=FALSE. Hasil dari (A AND B) OR C adalah ....", answer: 2 }
    ]
  },
  {
    source: 7,
    topic: "Ekspresi Logika — NOT",
    options: ["0", "NOT", "TRUE", "FALSE"],
    answer: 2,
    explanation: "Hitung nilai A AND B terlebih dahulu, kemudian balik hasilnya dengan NOT. NOT TRUE menjadi FALSE, sedangkan NOT FALSE menjadi TRUE.",
    variants: [
      { question: "Diketahui A=TRUE dan B=FALSE. Hasil NOT (A AND B) adalah ....", answer: 2 },
      { question: "Diketahui A=TRUE dan B=TRUE. Hasil dari NOT (A AND B) adalah ....", answer: 3 },
      { question: "Diketahui A=FALSE dan B=FALSE. Nilai ekspresi NOT (A AND B) adalah ....", answer: 2 },
      { question: "Diketahui A=FALSE dan B=TRUE. Hasil NOT (A AND B) adalah ....", answer: 2 }
    ]
  },
  {
    source: 8,
    topic: "Ekspresi Logika — Fungsi NOT",
    options: ["Mengurutkan data", "Menjumlahkan dua nilai", "Menggabungkan dua kondisi", "Membalik nilai kebenaran suatu kondisi"],
    answer: 3,
    explanation: "NOT merupakan operator negasi yang membalik nilai kebenaran: TRUE menjadi FALSE dan FALSE menjadi TRUE.",
    variants: [
      "Dalam pemrograman, operator NOT digunakan untuk ....",
      "Ketika suatu kondisi bernilai TRUE, operator NOT akan membuat nilai kondisi tersebut menjadi FALSE. Fungsi operator tersebut adalah ....",
      "Seorang siswa ingin membalik hasil pemeriksaan logika dari benar menjadi salah atau sebaliknya. Operator yang perlu digunakan adalah ....",
      "Operator logika yang menghasilkan kebalikan dari nilai TRUE atau FALSE suatu kondisi disebut ...."
    ]
  },
  {
    source: 9,
    topic: "Ekspresi Logika — Negasi",
    options: ["Pintu terbuka", "Pintu rusak", "Pintu terkunci", "Pintu tidak terkunci"],
    answer: 2,
    explanation: "NOT membalik pernyataan. Kebalikan dari 'pintu tidak terkunci' adalah 'pintu terkunci'.",
    variants: [
      "Pada panel kontrol, kondisi “pintu tidak terkunci” bernilai TRUE. Jika dibalik menggunakan NOT, pernyataan yang dihasilkan adalah ....",
      "Sensor gerbang menunjukkan kondisi “pintu gerbang tidak terkunci”. Jika kondisi itu dikenai NOT, pernyataan yang dihasilkan adalah ....",
      "Petugas memeriksa pintu laboratorium dan memperoleh status “pintu tidak terkunci”. Jika pernyataan tersebut dibalik menggunakan NOT, hasilnya adalah ....",
      "Pada sistem keamanan sekolah, kondisi “pintu ruang komputer tidak terkunci” bernilai TRUE. Jika dibalik dengan NOT, pernyataan yang benar adalah ...."
    ]
  },
  {
    source: 10,
    topic: "Algoritma",
    options: ["Tree", "Graph", "Struktur data", "Algoritma"],
    answer: 3,
    explanation: "Algoritma adalah urutan instruksi atau langkah logis dan sistematis untuk menyelesaikan masalah.",
    variants: [
      "Rangkaian instruksi yang disusun secara logis dan sistematis untuk menyelesaikan masalah disebut ....",
      "Seseorang menuliskan langkah-langkah teratur untuk menghitung luas persegi panjang. Susunan langkah untuk menyelesaikan masalah tersebut disebut ....",
      "Dalam pemrograman, istilah untuk urutan langkah yang jelas guna menghasilkan penyelesaian suatu masalah adalah ....",
      "Sebelum membuat program, seorang siswa menyusun prosedur langkah demi langkah agar masalah dapat diselesaikan. Prosedur tersebut disebut ...."
    ]
  },
  {
    source: 11,
    topic: "Algoritma — IPO",
    options: ["Output – input – proses", "Proses – output – input", "Input – proses – output", "Input – output – proses"],
    answer: 2,
    explanation: "IPO merupakan singkatan dari Input, Process, Output: data dimasukkan, diolah, kemudian hasilnya ditampilkan.",
    variants: [
      "Aplikasi menerima angka, mengolahnya, lalu menampilkan hasil perhitungan. Urutan kerja berdasarkan konsep IPO adalah ....",
      "Program menerima nilai siswa, menghitung rata-rata, lalu menampilkan hasilnya. Urutan tahapan IPO yang tepat adalah ....",
      "Pada aplikasi kasir, petugas memasukkan daftar barang, sistem menghitung total harga, kemudian struk ditampilkan. Urutan proses tersebut adalah ....",
      "Sebuah program menerima panjang dan lebar, menghitung luas, lalu menampilkan luas bangun. Urutan IPO yang benar adalah ...."
    ]
  },
  {
    source: 12,
    topic: "Algoritma — Perhitungan Sederhana",
    explanation: "Biaya dihitung dari tarif jam pertama ditambah tarif setiap jam berikutnya. Jumlah jam setelah jam pertama dikalikan dengan tarif berikutnya.",
    variants: [
      {
        question: "Tempat penitipan sepeda menetapkan biaya Rp3.000 untuk satu jam pertama dan Rp2.000 setiap jam berikutnya. Jika sepeda dititipkan 4 jam, biayanya ....",
        options: ["Rp6.000", "Rp7.000", "Rp8.000", "Rp9.000"],
        answer: 3
      },
      {
        question: "Tempat parkir menetapkan biaya Rp2.000 untuk satu jam pertama dan Rp1.500 setiap jam berikutnya. Jika kendaraan parkir selama 3 jam, total biayanya ....",
        options: ["Rp3.500", "Rp5.000", "Rp6.500", "Rp8.000"],
        answer: 1
      },
      {
        question: "Tempat penyewaan loker mengenakan biaya Rp4.000 untuk satu jam pertama dan Rp1.000 untuk setiap jam berikutnya. Jika loker digunakan selama 5 jam, biayanya ....",
        options: ["Rp6.000", "Rp7.000", "Rp8.000", "Rp9.000"],
        answer: 2
      },
      {
        question: "Penitipan helm mengenakan tarif Rp5.000 untuk satu jam pertama dan Rp2.000 untuk setiap jam berikutnya. Jika helm dititipkan selama 3 jam, total biaya adalah ....",
        options: ["Rp7.000", "Rp8.000", "Rp9.000", "Rp10.000"],
        answer: 2
      }
    ]
  },
  {
    source: 13,
    topic: "Aplikasi Perkantoran — Pengolah Kata",
    options: ["Paint", "Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint"],
    answer: 1,
    explanation: "Microsoft Word merupakan aplikasi pengolah kata untuk menyusun surat, laporan, dan dokumen berbasis teks.",
    variants: [
      "Aplikasi yang tepat untuk membuat surat, laporan, dan dokumen berbasis teks adalah ....",
      "Seorang siswa diminta menyusun laporan kegiatan sekolah dalam bentuk dokumen tertulis. Aplikasi yang paling sesuai adalah ....",
      "Untuk mengetik surat undangan dengan paragraf, judul, dan pengaturan halaman, siswa dapat menggunakan ....",
      "Panitia ingin membuat proposal kegiatan yang berisi teks dan beberapa gambar. Aplikasi perkantoran yang tepat digunakan adalah ...."
    ]
  },
  {
    source: 14,
    topic: "Integrasi Aplikasi — Tautan Excel ke Word",
    options: ["Mengubah tabel menjadi gambar latar", "Menghapus data Excel setelah disalin", "Mengetik ulang seluruh tabel secara manual", "Menggunakan tautan atau objek Excel yang terhubung"],
    answer: 3,
    explanation: "Tautan atau objek Excel yang terhubung memungkinkan perubahan pada data sumber diperbarui pada dokumen Word.",
    variants: [
      "Panitia memasukkan tabel dari Excel ke Word dan ingin perubahan data sumber dapat memperbarui tabel. Teknik yang tepat adalah ....",
      "Guru menyalin tabel nilai dari Excel ke laporan Word. Agar perubahan pada file Excel dapat memperbarui tabel di Word, guru sebaiknya ....",
      "Sebuah laporan Word memuat tabel anggaran dari Excel. Panitia ingin tabel pada laporan mengikuti pembaruan data sumber. Cara yang tepat adalah ....",
      "Data jadwal disusun dalam Excel dan ditampilkan dalam dokumen Word. Agar isi tabel Word tetap terhubung dengan file Excel, gunakan ...."
    ]
  },
  {
    source: 15,
    topic: "Integrasi Aplikasi — Mail Merge",
    options: ["Menghapus seluruh tabel", "Membuat animasi presentasi", "Menggabungkan beberapa video", "Membuat dokumen massal dengan data penerima yang berbeda"],
    answer: 3,
    explanation: "Mail Merge menggabungkan dokumen utama dengan sumber data untuk menghasilkan banyak dokumen yang memiliki informasi penerima berbeda.",
    variants: [
      "Fitur Mail Merge pada aplikasi pengolah kata digunakan untuk ....",
      "Sekolah ingin membuat banyak surat undangan dengan isi yang sama, tetapi nama dan alamat penerimanya berbeda. Fitur yang paling tepat adalah ....",
      "Panitia membuat sertifikat untuk seluruh peserta. Nama setiap peserta diambil dari daftar data. Fitur Word yang dapat membantu pekerjaan ini adalah ....",
      "Petugas administrasi perlu membuat surat pemberitahuan untuk banyak orang dengan data penerima yang berbeda. Fitur yang digunakan adalah ...."
    ]
  },
  {
    source: 16,
    topic: "Integrasi Aplikasi Perkantoran",
    options: ["Menghilangkan data asli", "Menghindari penggunaan teknologi", "Membuat pekerjaan lebih rumit", "Meningkatkan efisiensi dan kualitas penyajian informasi"],
    answer: 3,
    explanation: "Integrasi aplikasi membantu setiap pekerjaan dilakukan dengan aplikasi yang sesuai dan membuat hasil lebih efisien serta mudah disajikan.",
    variants: [
      "Siswa memakai spreadsheet untuk mengolah data, pengolah kata untuk laporan, dan presentasi untuk memaparkan hasil. Tujuan integrasi tersebut adalah ....",
      "Panitia menggunakan Excel untuk menghitung anggaran, Word untuk menyusun laporan, dan PowerPoint untuk mempresentasikan hasil. Manfaat utama cara kerja ini adalah ....",
      "Data survei diolah dalam spreadsheet, dirangkum dalam dokumen, lalu dipaparkan melalui presentasi. Tujuan menggunakan beberapa aplikasi secara terpadu adalah ....",
      "Sebuah kelompok memilih aplikasi yang berbeda sesuai kebutuhan mengolah angka, menulis laporan, dan menyampaikan hasil. Tujuan penggunaan aplikasi secara terintegrasi adalah ...."
    ]
  },
  {
    source: 17,
    topic: "Etika Digital — Hak Cipta dan Privasi",
    options: ["Pelanggaran hak cipta dan privasi", "Kualitas gambar terlalu baik", "Durasi video terlalu pendek", "Penggunaan kamera digital"],
    answer: 0,
    explanation: "Menggunakan lagu berhak cipta tanpa izin dapat melanggar hak cipta, sedangkan mengunggah foto orang tanpa persetujuan dapat melanggar privasi.",
    variants: [
      "Siswa membuat video kegiatan kelas dengan lagu berhak cipta tanpa izin dan foto teman tanpa persetujuan. Masalah utamanya adalah ....",
      "Seorang siswa mengunggah video pertunjukan menggunakan musik milik orang lain tanpa izin serta menampilkan foto teman yang tidak setuju. Hal yang dilanggar adalah ....",
      "Kelompok siswa memakai lagu komersial tanpa izin untuk video sekolah dan menyebarkan gambar peserta tanpa persetujuan. Permasalahan etika digitalnya adalah ....",
      "Dalam video dokumentasi, pembuat menggunakan musik berhak cipta tanpa izin dan menampilkan data pribadi teman. Risiko utama tindakan tersebut adalah ...."
    ]
  },
  {
    source: 18,
    topic: "Blog dan Vlog — Blog",
    options: ["Vlog", "Blog", "Konten", "Blogger"],
    answer: 1,
    explanation: "Blog adalah situs atau catatan daring yang memuat tulisan dan umumnya menampilkan artikel berdasarkan urutan waktu publikasi.",
    variants: [
      "Catatan daring berisi tulisan yang biasanya disusun berdasarkan urutan waktu publikasi disebut ....",
      "Seseorang menerbitkan artikel pengalaman dan informasi secara berkala melalui halaman internet. Bentuk media daring tersebut disebut ....",
      "Jurnal kegiatan sekolah yang berisi tulisan dan dipublikasikan secara berurutan berdasarkan tanggal unggah termasuk ....",
      "Media daring yang digunakan untuk menerbitkan artikel, cerita, atau tulisan secara berkala dikenal sebagai ...."
    ]
  },
  {
    source: 19,
    topic: "Integrasi Aplikasi — OLE",
    options: ["OLE", "Link", "Embedding", "Cut, Copy, dan Paste"],
    answer: 0,
    explanation: "OLE (Object Linking and Embedding) adalah teknologi untuk menyisipkan atau menghubungkan objek dari satu aplikasi ke aplikasi lain.",
    variants: [
      "Teknologi untuk memasukkan atau menghubungkan objek dari satu aplikasi ke aplikasi lain disebut ....",
      "Sebuah tabel dari aplikasi spreadsheet dimasukkan ke dokumen pengolah kata sebagai objek yang dapat ditautkan atau disematkan. Teknologi yang mendukung cara tersebut adalah ....",
      "Ketika objek dari satu program disisipkan atau dihubungkan ke program lain, teknologi yang dikenal dengan singkatan OLE memiliki kepanjangan ....",
      "Fitur yang memungkinkan objek dari aplikasi seperti Excel digunakan di aplikasi lain seperti Word melalui metode linking atau embedding disebut ...."
    ]
  },
  {
    source: 20,
    topic: "Literasi Digital — Digital Footprint",
    options: ["Ukuran kapasitas penyimpanan komputer", "Jumlah perangkat yang dimiliki", "Jejak kaki pengguna ketika menggunakan komputer", "Rekam aktivitas dan informasi yang ditinggalkan seseorang di dunia digital"],
    answer: 3,
    explanation: "Digital footprint atau jejak digital adalah rekam aktivitas dan informasi yang ditinggalkan seseorang ketika menggunakan layanan dan ruang digital.",
    variants: [
      "Riwayat aktivitas dan informasi yang ditinggalkan seseorang saat menggunakan layanan digital disebut ....",
      "Komentar, unggahan foto, dan riwayat aktivitas seseorang di internet merupakan contoh dari ....",
      "Informasi yang tercatat dari aktivitas seseorang ketika menggunakan media sosial dan situs web dikenal sebagai ....",
      "Saat seseorang mengunggah tulisan atau memberi komentar di internet, aktivitas tersebut dapat meninggalkan ...."
    ]
  },
  {
    source: 21,
    topic: "Literasi Digital — Menjaga Jejak Digital",
    options: ["Mengabaikan seluruh aktivitas digital", "Membuat akun baru tanpa memperbaiki perilaku", "Menyebarkan komentar yang sama melalui akun lain", "Menghapus atau memperbaiki konten tidak pantas jika memungkinkan dan membangun kebiasaan digital bertanggung jawab"],
    answer: 3,
    explanation: "Jejak digital dijaga dengan memperbaiki konten yang tidak pantas jika memungkinkan dan membangun kebiasaan berkomunikasi secara bertanggung jawab.",
    variants: [
      "Siswa pernah menulis komentar kasar di media sosial. Tindakan paling tepat untuk menjaga rekam jejak digital adalah ....",
      "Seorang siswa menyadari pernah mengunggah komentar yang menyinggung orang lain. Langkah yang paling bertanggung jawab adalah ....",
      "Setelah menyadari unggahannya tidak pantas, seorang pengguna ingin memperbaiki jejak digitalnya. Tindakan yang sebaiknya dilakukan adalah ....",
      "Siswa ingin menjaga agar aktivitas media sosialnya tidak merugikan di kemudian hari. Kebiasaan yang paling tepat adalah ...."
    ]
  },
  {
    source: 22,
    topic: "Literasi Digital — Memeriksa Informasi",
    options: ["Menggunakan informasi paling viral", "Mengambil informasi dari komentar media sosial", "Mengubah judul tanpa membaca isi", "Memeriksa sumber, membandingkan referensi tepercaya, dan mencantumkan sumber"],
    answer: 3,
    explanation: "Informasi perlu diperiksa melalui sumber yang jelas, dibandingkan dengan referensi tepercaya, dan mencantumkan sumber agar dapat ditelusuri.",
    variants: [
      "Sebelum menerbitkan artikel kesehatan di situs sekolah, siswa perlu memeriksa kebenaran informasi dengan cara ....",
      "Kelompok siswa akan membagikan informasi tentang kebersihan lingkungan. Langkah yang tepat untuk memastikan informasi benar adalah ....",
      "Sebelum mengunggah berita kegiatan sekolah, seorang siswa ingin memastikan isi beritanya akurat. Ia sebaiknya ....",
      "Siswa menemukan informasi tentang teknologi dari internet dan ingin menggunakannya dalam artikel. Cara memeriksa informasi yang paling tepat adalah ...."
    ]
  },
  {
    source: 23,
    topic: "Konten Digital — Aplikasi Edit Video",
    options: ["Instagram", "Facebook", "CapCut", "Blogger"],
    answer: 2,
    explanation: "CapCut merupakan aplikasi yang dapat digunakan untuk mengedit video, termasuk memotong klip, menyusun adegan, dan menambahkan teks atau audio.",
    variants: [
      "Aplikasi yang dapat digunakan untuk mengedit video dokumentasi sekolah adalah ....",
      "Siswa ingin memotong klip, menyusun beberapa adegan, dan menambahkan teks pada video kegiatan. Aplikasi yang sesuai adalah ....",
      "Untuk menyunting video hasil dokumentasi kegiatan kelas sebelum dipublikasikan, siswa dapat menggunakan ....",
      "Kelompok multimedia sekolah membutuhkan aplikasi untuk menggabungkan klip video dan menambahkan musik latar. Salah satu aplikasi yang tepat adalah ...."
    ]
  },
  {
    source: 24,
    topic: "Konten Digital — Platform Blog",
    options: ["CapCut", "Google", "Facebook", "WordPress"],
    answer: 3,
    explanation: "WordPress dapat digunakan untuk membuat dan mengelola blog pribadi. Platform ini menyediakan pilihan penggunaan gratis.",
    variants: [
      "Platform yang dapat digunakan untuk membuat blog pribadi secara gratis adalah ....",
      "Seorang siswa ingin menerbitkan tulisan dan mengelola halaman blog pribadi melalui internet. Platform yang dapat dipilih adalah ....",
      "Kelompok jurnalistik ingin membuat situs berisi artikel dan catatan kegiatan. Platform yang sesuai untuk membuat blog adalah ....",
      "Layanan yang dapat digunakan untuk membuat halaman blog dan menerbitkan artikel secara daring adalah ...."
    ]
  },
  {
    source: 25,
    topic: "Konten Digital — Strategi Kampanye",
    options: ["Menggunakan informasi belum diverifikasi", "Mengunggah tanpa memperhatikan waktu dan sasaran", "Mengunggah konten sama berulang kali dalam waktu singkat", "Membuat konten menarik, informatif, mudah dibagikan, dan sesuai target audiens"],
    answer: 3,
    explanation: "Kampanye digital yang efektif menggunakan informasi benar, kemasan menarik, mudah dibagikan, dan disesuaikan dengan audiens yang dituju.",
    variants: [
      "OSIS membuat kampanye digital pengurangan plastik. Strategi terbaik agar menjangkau masyarakat luas adalah ....",
      "Sekolah ingin mengajak siswa menghemat listrik melalui media sosial. Cara membuat kampanye digital yang tepat adalah ....",
      "Kelompok lingkungan membuat kampanye mengurangi sampah. Agar pesan mudah diterima dan dibagikan, mereka sebaiknya ....",
      "Panitia mengadakan kampanye kebiasaan membaca melalui internet. Strategi konten yang paling baik untuk menjangkau sasaran adalah ...."
    ]
  }
];

window.REMIDI_ASAS_QUESTIONS = REMIDI_ASAS_GROUPS.flatMap((group) =>
  group.variants.map((variant, index) => {
    const item = typeof variant === "string" ? { question: variant } : variant;
    return {
      id: "ra-" + String(group.source).padStart(2, "0") + "-" + String(index + 1),
      sourceQuestion: group.source,
      topic: group.topic,
      question: item.question,
      options: item.options || group.options,
      answer: Number.isInteger(item.answer) ? item.answer : group.answer,
      explanation: group.explanation
    };
  })
);
