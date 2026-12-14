/*
 * BANK SOAL REMIDI ASAS — KELAS 7B INFORMATIKA
 *
 * Sumber: Soal ICT Kelas 7 2627(3).docx, bagian I Multiple Choice,
 * nomor 1–25. Setiap butir sumber dikembangkan menjadi empat variasi setara.
 * Total 100 soal pilihan ganda. Bagian II Essay (10 soal) tidak dimasukkan.
 *
 * Satu sesi memilih 40 soal secara acak dari bank 7B Informatika.
 * Indeks jawaban benar dimulai dari 0.
 */

const REMIDI_ASAS_7B_GROUPS = [
  {
    source: 1, topic: "Microsoft Word — Pengertian dan Fungsi",
    options: ["Mengedit video", "Mengolah kata dan dokumen", "Membuat animasi", "Mengolah suara"],
    answer: 1,
    explanation: "Microsoft Word adalah aplikasi pengolah kata yang digunakan untuk membuat dan mengedit dokumen berbasis teks.",
    variants: [
      "Microsoft Word merupakan aplikasi yang digunakan untuk ....",
      "Kegunaan utama Microsoft Word dalam komputer adalah ....",
      "Seorang siswa ingin mengetik dan menyusun dokumen tugas sekolah. Aplikasi yang tepat digunakan adalah ....",
      "Microsoft Word termasuk jenis aplikasi yang berfungsi untuk ...."
    ]
  },
  {
    source: 2, topic: "Microsoft Word — Membuat Dokumen Surat",
    options: ["Membuat dokumen surat", "Membuat permainan", "Mengedit foto", "Menghitung kecepatan internet"],
    answer: 0,
    explanation: "Salah satu kegunaan Microsoft Word adalah membuat dokumen teks, misalnya surat.",
    variants: [
      "Salah satu fungsi utama Microsoft Word adalah ....",
      "Seorang petugas sekolah ingin mengetik surat undangan. Program yang tepat digunakan untuk membuat dokumen tersebut dapat digunakan untuk ....",
      "Contoh pekerjaan yang dapat dilakukan menggunakan Microsoft Word adalah ....",
      "Ketika diminta membuat surat pemberitahuan dalam bentuk dokumen, aplikasi Microsoft Word dapat digunakan untuk ...."
    ]
  },
  {
    source: 3, topic: "Microsoft Word — Ekstensi File",
    options: [".jpg", ".mp3", ".docx", ".xlsx"],
    answer: 2,
    explanation: "Ekstensi .docx merupakan format dokumen Microsoft Word yang umum digunakan pada versi modern.",
    variants: [
      "Ekstensi file dokumen Microsoft Word versi terbaru pada umumnya adalah ....",
      "Ketika menyimpan dokumen Word dengan format modern, ekstensi file yang biasanya digunakan adalah ....",
      "Manakah ekstensi yang menunjukkan file dokumen Microsoft Word?",
      "Sebuah file bernama TugasSekolah.docx dibuka menggunakan Microsoft Word. Bagian .docx menunjukkan format file ...."
    ]
  },
  {
    source: 4, topic: "Microsoft Word — Menyimpan Dokumen",
    options: ["Open", "Save", "Print", "Close"],
    answer: 1,
    explanation: "Perintah Save digunakan untuk menyimpan perubahan pada dokumen agar dapat dibuka kembali.",
    variants: [
      "Menu yang digunakan untuk menyimpan dokumen adalah ....",
      "Setelah selesai mengetik, perintah yang digunakan agar dokumen tersimpan adalah ....",
      "Pada Microsoft Word, pilihan menu untuk menyimpan file disebut ....",
      "Jika ingin menyimpan perubahan pada dokumen yang sedang dikerjakan, pengguna memilih menu ...."
    ]
  },
  {
    source: 5, topic: "Microsoft Word — Shortcut Save",
    options: ["Ctrl + A", "Ctrl + S", "Ctrl + C", "Ctrl + P"],
    answer: 1,
    explanation: "Shortcut Ctrl + S digunakan untuk menyimpan dokumen dengan cepat.",
    variants: [
      "Shortcut keyboard untuk menyimpan dokumen adalah ....",
      "Kombinasi tombol yang digunakan untuk menjalankan perintah Save di Microsoft Word adalah ....",
      "Saat ingin menyimpan dokumen tanpa membuka menu File, pengguna dapat menekan ....",
      "Perintah Save dapat dijalankan melalui keyboard menggunakan kombinasi ...."
    ]
  },
  {
    source: 6, topic: "Microsoft Word — Shortcut Dokumen Baru",
    options: ["Ctrl + N", "Ctrl + V", "Ctrl + X", "Ctrl + Z"],
    answer: 0,
    explanation: "Shortcut Ctrl + N digunakan untuk membuat dokumen baru.",
    variants: [
      "Shortcut keyboard untuk membuat dokumen baru adalah ....",
      "Jika ingin membuka lembar dokumen kosong yang baru melalui keyboard, kombinasi tombol yang digunakan adalah ....",
      "Perintah New pada Microsoft Word memiliki shortcut ....",
      "Untuk membuat file dokumen Word baru dengan cepat, tekan kombinasi ...."
    ]
  },
  {
    source: 7, topic: "Microsoft Word — Tab Home",
    options: ["Insert", "Review", "Home", "View"],
    answer: 2,
    explanation: "Tab Home memuat pengaturan dasar teks, termasuk jenis huruf (font) dan ukuran huruf (font size).",
    variants: [
      "Menu yang digunakan untuk mengatur jenis dan ukuran huruf terdapat pada tab ....",
      "Pengaturan font dan font size pada Microsoft Word dapat ditemukan di tab ....",
      "Jika ingin mengubah jenis huruf dan ukurannya, tab yang perlu dibuka adalah ....",
      "Tab yang berisi kelompok perintah dasar untuk mengatur teks, seperti Font, adalah ...."
    ]
  },
  {
    source: 8, topic: "Microsoft Word — Bold",
    options: ["Memiringkan tulisan", "Menebalkan tulisan", "Menggarisbawahi tulisan", "Menghapus tulisan"],
    answer: 1,
    explanation: "Perintah Bold digunakan untuk membuat teks menjadi tebal.",
    variants: [
      "Perintah Bold digunakan untuk ....",
      "Jika sebuah kata ingin dibuat lebih tebal daripada teks biasa, fitur yang digunakan adalah ....",
      "Fitur Microsoft Word yang membuat tulisan tampak tebal disebut ....",
      "Untuk menegaskan judul dengan huruf tebal, pengguna dapat memakai perintah ...."
    ]
  },
  {
    source: 9, topic: "Microsoft Word — Shortcut Italic",
    options: ["Ctrl + B", "Ctrl + U", "Ctrl + I", "Ctrl + S"],
    answer: 2,
    explanation: "Shortcut Ctrl + I digunakan untuk menerapkan atau menghapus format Italic (huruf miring).",
    variants: [
      "Shortcut keyboard untuk membuat tulisan menjadi miring adalah ....",
      "Kombinasi tombol untuk mengaktifkan format Italic di Microsoft Word adalah ....",
      "Jika ingin memiringkan teks yang dipilih menggunakan keyboard, tekan ....",
      "Perintah Italic dapat dijalankan dengan shortcut ...."
    ]
  },
  {
    source: 10, topic: "Microsoft Word — Underline",
    options: ["Memberikan garis bawah pada tulisan", "Membuat tulisan menjadi tebal", "Mengubah warna tulisan", "Memperbesar tulisan"],
    answer: 0,
    explanation: "Underline digunakan untuk memberikan garis bawah pada teks.",
    variants: [
      "Perintah Underline berfungsi untuk ....",
      "Fitur yang digunakan untuk menampilkan garis di bawah sebuah kata adalah ....",
      "Jika teks ingin diberi garis bawah, perintah yang dipilih pada Microsoft Word adalah ....",
      "Fungsi utama tombol Underline pada pengaturan teks adalah ...."
    ]
  },
  {
    source: 11, topic: "Microsoft Word — Font Size",
    options: ["Font Size", "Font Color", "Page Color", "Line Spacing"],
    answer: 0,
    explanation: "Font Size digunakan untuk mengatur besar atau kecilnya ukuran huruf.",
    variants: [
      "Untuk mengatur ukuran huruf pada dokumen, kita menggunakan fitur ....",
      "Fitur yang digunakan untuk memperbesar atau memperkecil tulisan disebut ....",
      "Seorang siswa ingin mengubah ukuran huruf menjadi 14 pt. Pengaturan yang digunakan adalah ....",
      "Pengaturan besar-kecilnya karakter teks pada Microsoft Word terdapat pada fitur ...."
    ]
  },
  {
    source: 12, topic: "Microsoft Word — Font Color",
    options: ["Mengubah jenis huruf", "Mengubah warna tulisan", "Mengubah ukuran kertas", "Mengatur jarak paragraf"],
    answer: 1,
    explanation: "Font Color berfungsi untuk mengubah warna teks atau tulisan.",
    variants: [
      "Fitur Font Color digunakan untuk ....",
      "Jika ingin mengubah tulisan dari hitam menjadi merah, fitur yang digunakan adalah ....",
      "Pengaturan warna huruf pada Microsoft Word dapat dilakukan melalui perintah ....",
      "Fungsi dari tombol Font Color pada tab Home adalah ...."
    ]
  },
  {
    source: 13, topic: "Microsoft Word — Align Center",
    options: ["Meratakan tulisan ke kiri", "Meratakan tulisan ke kanan", "Membuat tulisan berada di tengah", "Meratakan tulisan kiri dan kanan"],
    answer: 2,
    explanation: "Align Center digunakan untuk menempatkan teks di tengah antara batas kiri dan kanan paragraf.",
    variants: [
      "Perintah Align Center digunakan untuk ....",
      "Jika judul dokumen ingin diletakkan tepat di tengah halaman secara horizontal, perataan yang digunakan adalah ....",
      "Fitur untuk membuat posisi tulisan berada di tengah paragraf disebut ....",
      "Pada pengaturan perataan teks, pilihan Center berfungsi untuk ...."
    ]
  },
  {
    source: 14, topic: "Microsoft Word — Shortcut Align Right",
    options: ["Ctrl + L", "Ctrl + E", "Ctrl + R", "Ctrl + J"],
    answer: 2,
    explanation: "Shortcut Ctrl + R digunakan untuk meratakan teks ke sisi kanan.",
    variants: [
      "Shortcut keyboard untuk membuat tulisan rata kanan adalah ....",
      "Kombinasi tombol yang digunakan untuk menjalankan Align Right adalah ....",
      "Jika paragraf ingin diratakan ke tepi kanan, shortcut keyboard yang digunakan adalah ....",
      "Perintah perataan kanan pada Microsoft Word dapat dilakukan dengan menekan ...."
    ]
  },
  {
    source: 15, topic: "Microsoft Word — Justify",
    options: ["Membuat tulisan rata kiri dan kanan", "Membuat tulisan rata kiri saja", "Membuat tulisan berada di tengah", "Membuat tulisan rata kanan saja"],
    answer: 0,
    explanation: "Justify membuat paragraf rata pada sisi kiri dan kanan dengan menyesuaikan jarak antarkata.",
    variants: [
      "Perintah Justify digunakan untuk ....",
      "Jika sebuah paragraf ingin terlihat rata pada batas kiri dan kanan, pengaturan yang digunakan adalah ....",
      "Fitur perataan teks yang membuat tepi kiri dan kanan paragraf sama-sama rata disebut ....",
      "Pada Microsoft Word, pilihan Justify berfungsi untuk membuat paragraf ...."
    ]
  },
  {
    source: 16, topic: "Microsoft Word — Tab Insert untuk Tabel",
    options: ["Home", "Insert", "Review", "View"],
    answer: 1,
    explanation: "Tab Insert menyediakan perintah untuk menyisipkan objek ke dokumen, termasuk tabel.",
    variants: [
      "Untuk menambahkan tabel ke dalam dokumen, kita menggunakan tab ....",
      "Jika ingin memasukkan sebuah tabel ke halaman Microsoft Word, tab yang harus dibuka adalah ....",
      "Perintah Table untuk menyisipkan tabel terdapat pada tab ....",
      "Tab yang menyediakan fitur untuk menambahkan tabel ke dalam dokumen adalah ...."
    ]
  },
  {
    source: 17, topic: "Microsoft Word — Menyisipkan Gambar",
    options: ["Insert Picture", "Font Size", "Page Number", "Word Count"],
    answer: 0,
    explanation: "Insert Picture digunakan untuk memasukkan gambar ke dalam dokumen.",
    variants: [
      "Fitur yang digunakan untuk memasukkan gambar ke dalam dokumen adalah ....",
      "Seorang siswa ingin menambahkan foto ke laporan Word. Perintah yang digunakan adalah ....",
      "Untuk menyisipkan file gambar ke halaman dokumen, pengguna memilih fitur ....",
      "Fitur Microsoft Word yang berfungsi memasukkan ilustrasi atau foto adalah ...."
    ]
  },
  {
    source: 18, topic: "Microsoft Word — Tab Layout",
    options: ["Home", "Insert", "Layout", "Review"],
    answer: 2,
    explanation: "Tab Layout memuat pengaturan tata letak halaman, termasuk ukuran kertas dan margin.",
    variants: [
      "Pengaturan ukuran kertas dan margin halaman dapat ditemukan pada tab ....",
      "Jika ingin mengubah ukuran kertas atau mengatur margin dokumen, tab yang digunakan adalah ....",
      "Tab yang menyediakan pengaturan Page Setup seperti Margins dan Size adalah ....",
      "Pengguna ingin mengatur batas tepi halaman dan ukuran kertas. Ia perlu membuka tab ...."
    ]
  },
  {
    source: 19, topic: "Microsoft Word — Orientasi Portrait",
    options: ["Landscape", "Portrait", "Horizontal", "Square"],
    answer: 1,
    explanation: "Portrait adalah orientasi halaman yang lebih tinggi daripada lebarnya, atau memanjang ke bawah.",
    variants: [
      "Posisi halaman yang memanjang ke bawah disebut ....",
      "Orientasi halaman dengan sisi tinggi lebih panjang daripada sisi lebar dinamakan ....",
      "Jika halaman dokumen berbentuk tegak atau vertikal, orientasinya adalah ....",
      "Pada Microsoft Word, pilihan orientasi untuk halaman yang berdiri memanjang ke atas dan ke bawah disebut ...."
    ]
  },
  {
    source: 20, topic: "Microsoft Word — Orientasi Landscape",
    options: ["Portrait", "Vertical", "Landscape", "Normal"],
    answer: 2,
    explanation: "Landscape adalah orientasi halaman yang lebih lebar daripada tingginya, atau melebar ke samping.",
    variants: [
      "Posisi halaman yang melebar ke samping disebut ....",
      "Orientasi halaman dengan sisi lebar lebih panjang daripada sisi tinggi adalah ....",
      "Jika dokumen ingin ditampilkan dalam posisi mendatar atau horizontal, pilih orientasi ....",
      "Pada Microsoft Word, orientasi halaman yang berbentuk melebar disebut ...."
    ]
  },
  {
    source: 21, topic: "Microsoft Word — Bullets",
    options: ["Membuat daftar dengan simbol", "Membuat daftar dengan angka", "Membuat tabel", "Mengubah ukuran huruf"],
    answer: 0,
    explanation: "Bullets digunakan untuk membuat daftar dengan tanda atau simbol pada setiap item.",
    variants: [
      "Fitur Bullets digunakan untuk ....",
      "Jika ingin membuat daftar yang setiap itemnya diawali tanda titik atau simbol, fitur yang digunakan adalah ....",
      "Perintah pada Microsoft Word untuk membuat daftar berpoin disebut ....",
      "Daftar seperti ● Buku, ● Pensil, dan ● Penghapus dapat dibuat menggunakan fitur ...."
    ]
  },
  {
    source: 22, topic: "Microsoft Word — Numbering",
    options: ["Membuat tulisan tebal", "Membuat daftar menggunakan angka", "Memasukkan gambar", "Mengatur warna halaman"],
    answer: 1,
    explanation: "Numbering digunakan untuk membuat daftar yang setiap itemnya diberi nomor atau angka berurutan.",
    variants: [
      "Fitur Numbering digunakan untuk ....",
      "Jika daftar kegiatan ingin diberi nomor 1, 2, 3, dan seterusnya, fitur yang digunakan adalah ....",
      "Perintah untuk membuat daftar bernomor pada Microsoft Word disebut ....",
      "Daftar langkah kerja yang diberi angka secara berurutan dapat dibuat menggunakan fitur ...."
    ]
  },
  {
    source: 23, topic: "Microsoft Word — Shortcut Copy",
    options: ["Memotong teks", "Menyalin teks", "Menempelkan teks", "Menghapus teks"],
    answer: 1,
    explanation: "Shortcut Ctrl + C digunakan untuk menyalin teks atau objek yang dipilih.",
    variants: [
      "Shortcut keyboard Ctrl + C digunakan untuk ....",
      "Setelah memilih sebuah kalimat, pengguna menekan Ctrl + C. Tindakan yang dilakukan adalah ....",
      "Kombinasi tombol untuk menyalin teks yang dipilih pada Microsoft Word adalah ....",
      "Perintah Copy dapat dijalankan melalui keyboard menggunakan shortcut ...."
    ]
  },
  {
    source: 24, topic: "Microsoft Word — Shortcut Paste",
    options: ["Menyalin teks", "Menyimpan dokumen", "Menempelkan teks yang telah disalin", "Membuat tulisan tebal"],
    answer: 2,
    explanation: "Shortcut Ctrl + V digunakan untuk menempelkan teks atau objek yang sebelumnya disalin atau dipotong.",
    variants: [
      "Shortcut keyboard Ctrl + V digunakan untuk ....",
      "Setelah menyalin sebuah kalimat, kombinasi tombol untuk meletakkannya pada bagian lain dokumen adalah ....",
      "Perintah Paste pada Microsoft Word memiliki shortcut keyboard ....",
      "Jika teks sudah disalin dan ingin ditempelkan pada lokasi baru, tombol yang digunakan adalah ...."
    ]
  },
  {
    source: 25, topic: "Microsoft Word — Header dan Footer",
    options: [
      "Menambahkan informasi pada bagian atas dan bawah halaman",
      "Mengubah warna tulisan",
      "Menghapus halaman",
      "Mengubah jenis huruf"
    ],
    answer: 0,
    explanation: "Header digunakan untuk menambahkan informasi pada bagian atas halaman, sedangkan Footer pada bagian bawah halaman.",
    variants: [
      "Fitur Header dan Footer digunakan untuk ....",
      "Jika ingin menambahkan nama sekolah di bagian atas dan nomor halaman di bagian bawah dokumen, fitur yang digunakan adalah ....",
      "Header dan Footer pada Microsoft Word berfungsi untuk menempatkan informasi di bagian ....",
      "Pengguna ingin menampilkan judul dokumen pada bagian atas setiap halaman dan keterangan pada bagian bawah. Fitur yang tepat adalah ...."
    ]
  }
];

window.REMIDI_ASAS_BANKS = window.REMIDI_ASAS_BANKS || {};
window.REMIDI_ASAS_BANKS["7B|Informatika"] = REMIDI_ASAS_7B_GROUPS.flatMap((group) =>
  group.variants.map((question, index) => ({
    id: "ra7b-" + String(group.source).padStart(2, "0") + "-" + String(index + 1),
    sourceQuestion: group.source,
    topic: group.topic,
    question,
    options: group.options,
    answer: group.answer,
    explanation: group.explanation
  }))
);
