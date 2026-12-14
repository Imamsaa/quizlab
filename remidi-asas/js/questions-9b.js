/*
 * BANK SOAL REMIDI ASAS — KELAS 9B INFORMATIKA
 *
 * Sumber: Soal ICT Kelas 9 2627(3).docx, bagian I Multiple Choice,
 * nomor 1–20. Setiap butir sumber dikembangkan menjadi lima variasi setara.
 * Total 100 soal. Bagian II Essay tidak dimasukkan ke bank pilihan ganda.
 */

const REMIDI_ASAS_9B_GROUPS = [
  {
    source: 1, topic: "HTML — Pengertian dan Kepanjangan",
    options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Transfer Main Language", "Home Tool Markup Language"],
    answer: 0,
    explanation: "HTML merupakan singkatan dari Hyper Text Markup Language. HTML digunakan untuk menyusun struktur halaman web.",
    variants: [
      "HTML merupakan singkatan dari ....",
      "Kepanjangan dari istilah HTML dalam pembuatan website adalah ....",
      "Saat mempelajari dasar pembuatan halaman web, siswa menemukan istilah HTML. Kepanjangan istilah tersebut adalah ....",
      "Istilah HTML tersusun dari empat kata. Kepanjangan yang benar adalah ....",
      "Dalam materi dasar web, singkatan HTML merujuk pada ...."
    ]
  },
  {
    source: 2, topic: "HTML — Fungsi Utama",
    options: ["Mengatur kecepatan internet", "Membuat struktur halaman web", "Mengolah data computer", "Mengatur sistem operasi"],
    answer: 1,
    explanation: "Fungsi utama HTML adalah membentuk struktur dan isi halaman web, seperti judul, paragraf, gambar, dan tautan.",
    variants: [
      "Fungsi utama HTML dalam pembuatan website adalah ....",
      "Seorang siswa akan membuat halaman website sederhana. Peran utama HTML dalam pekerjaan tersebut adalah ....",
      "HTML digunakan dalam pengembangan web terutama untuk ....",
      "Ketika membuat halaman web, bahasa HTML berfungsi untuk ....",
      "Bagian dasar sebuah website disusun menggunakan HTML. Kegunaan utama HTML adalah ...."
    ]
  },
  {
    source: 3, topic: "HTML — Tag Heading",
    options: ["<p>", "<h1>", "<br>", "<img>"],
    answer: 1,
    explanation: "Tag <h1> digunakan untuk membuat heading atau judul utama pada halaman HTML.",
    variants: [
      "Tag yang digunakan untuk membuat judul utama pada halaman HTML adalah ....",
      "Jika ingin menampilkan heading utama pada sebuah halaman web, tag yang tepat adalah ....",
      "Seorang siswa menulis judul paling utama pada halaman HTML. Tag yang sebaiknya digunakan adalah ....",
      "Tag HTML untuk menampilkan judul utama dengan tingkat heading pertama adalah ....",
      "Dalam struktur heading HTML, elemen yang digunakan sebagai judul utama adalah ...."
    ]
  },
  {
    source: 4, topic: "HTML — Tag Paragraf",
    options: ["<p>", "<a>", "<div>", "<title>"],
    answer: 0,
    explanation: "Tag <p> digunakan untuk membungkus dan menampilkan sebuah paragraf pada halaman HTML.",
    variants: [
      "Tag yang digunakan untuk membuat paragraf adalah ....",
      "Untuk menampilkan satu paragraf teks pada halaman web, tag HTML yang digunakan adalah ....",
      "Siswa ingin menulis kalimat penjelasan dalam bentuk paragraf. Elemen HTML yang tepat adalah ....",
      "Tag pembuka dan penutup yang digunakan untuk membentuk paragraf adalah ....",
      "Dalam HTML, teks isi yang disusun sebagai paragraf ditulis menggunakan tag ...."
    ]
  },
  {
    source: 5, topic: "HTML — Struktur Body",
    options: ["<head>", "<title>", "<body>", "<!DOCTYPE html>"],
    answer: 2,
    explanation: "Bagian <body> berisi konten halaman web yang ditampilkan kepada pengunjung, seperti teks, gambar, dan tautan.",
    variants: [
      "Bagian HTML yang berisi konten yang ditampilkan pada halaman website adalah ....",
      "Teks, gambar, dan tautan yang terlihat oleh pengunjung website umumnya diletakkan di dalam bagian ....",
      "Pada struktur dasar HTML, bagian yang menampung isi halaman web adalah ....",
      "Jika ingin menuliskan konten utama yang muncul di browser, bagian HTML yang digunakan adalah ....",
      "Elemen HTML yang menjadi tempat isi halaman website ditampilkan kepada pengguna disebut ...."
    ]
  },
  {
    source: 6, topic: "HTML — Hyperlink",
    options: ["<img>", "<a>", "<p>", "<link>"],
    answer: 1,
    explanation: "Tag <a> (anchor) digunakan untuk membuat hyperlink atau tautan menuju halaman maupun alamat lain.",
    variants: [
      "Tag yang digunakan untuk membuat hyperlink atau tautan ke halaman lain adalah ....",
      "Seorang siswa ingin membuat teks yang dapat diklik untuk membuka halaman lain. Tag HTML yang tepat adalah ....",
      "Elemen HTML yang digunakan untuk membuat sebuah tautan disebut ....",
      "Untuk menambahkan link pada halaman website, tag yang digunakan adalah ....",
      "Tag anchor pada HTML ditulis menggunakan elemen ...."
    ]
  },
  {
    source: 7, topic: "HTML — Atribut href",
    options: ["src", "alt", "href", "class"],
    answer: 2,
    explanation: "Atribut href menentukan alamat tujuan yang akan dibuka ketika hyperlink diklik.",
    variants: [
      "Atribut yang digunakan untuk menentukan alamat tujuan sebuah hyperlink adalah ....",
      "Pada tag <a>, atribut yang berisi alamat halaman tujuan tautan adalah ....",
      "Siswa membuat link menuju halaman lain. Atribut untuk menuliskan URL tujuan adalah ....",
      "Atribut HTML yang menentukan ke mana sebuah hyperlink diarahkan disebut ....",
      "Ketika membuat tautan, alamat website tujuan dituliskan pada atribut ...."
    ]
  },
  {
    source: 8, topic: "HTML — Menampilkan Gambar",
    options: ["<picture>", "<image>", "<img>", "<src>"],
    answer: 2,
    explanation: "Tag <img> digunakan untuk menampilkan gambar pada halaman HTML. Atribut src menunjukkan lokasi file gambar.",
    variants: [
      "Tag HTML yang digunakan untuk menampilkan gambar adalah ....",
      "Jika ingin memasukkan foto ke halaman website, tag yang digunakan adalah ....",
      "Elemen HTML untuk menampilkan sebuah file gambar pada browser adalah ....",
      "Siswa ingin menambahkan ilustrasi pada halaman web. Tag yang tepat untuk gambar tersebut adalah ....",
      "Tag yang digunakan untuk menyisipkan gambar pada dokumen HTML adalah ...."
    ]
  },
  {
    source: 9, topic: "HTML — Unordered List",
    options: ["Daftar bernomor", "Daftar tanpa nomor", "Tabel", "Paragraf"],
    answer: 1,
    explanation: "Tag <ul> membuat unordered list, yaitu daftar yang tidak menggunakan nomor urut. Setiap item ditulis dengan tag <li>.",
    variants: [
      "Perhatikan kode berikut!\n<ul>\n  <li>Apel</li>\n  <li>Jeruk</li>\n</ul>\n\nJenis daftar yang dibuat oleh kode tersebut adalah ....",
      "Sebuah halaman HTML menggunakan tag <ul> untuk menampilkan beberapa nama buah. Bentuk daftar yang dihasilkan adalah ....",
      "Kode HTML berikut memakai elemen <ul> dan <li> untuk menampilkan item. Jenis daftar tersebut adalah ....\n<ul>\n  <li>Buku</li>\n  <li>Pensil</li>\n</ul>",
      "Ketika tag <ul> digunakan sebagai pembungkus beberapa elemen <li>, daftar yang ditampilkan merupakan ....",
      "Siswa menulis daftar hobi menggunakan kode <ul><li>Membaca</li><li>Menulis</li></ul>. Daftar tersebut termasuk ...."
    ]
  },
  {
    source: 10, topic: "HTML — Baris Tabel",
    options: ["<td>", "<th>", "<tr>", "<table>"],
    answer: 2,
    explanation: "Tag <tr> digunakan untuk membuat baris (table row) pada tabel HTML. Tag <td> digunakan untuk sel data dan <th> untuk sel judul.",
    variants: [
      "Tag yang digunakan untuk membuat baris pada tabel HTML adalah ....",
      "Dalam tabel HTML, elemen yang membungkus satu baris tabel ditulis menggunakan tag ....",
      "Siswa membuat tabel nilai dan ingin menambahkan baris baru. Tag HTML yang digunakan untuk baris adalah ....",
      "Tag table row pada HTML dituliskan sebagai ....",
      "Jika sebuah tabel HTML memiliki beberapa baris, setiap baris dibentuk menggunakan elemen ...."
    ]
  },
  {
    source: 11, topic: "CSS — Pengertian dan Kepanjangan",
    options: ["Computer Style System", "Cascading Style Sheets", "Creative Style Software", "Colorful System Sheets"],
    answer: 1,
    explanation: "CSS merupakan singkatan dari Cascading Style Sheets, yaitu bahasa untuk mengatur tampilan halaman web.",
    variants: [
      "CSS merupakan singkatan dari ....",
      "Kepanjangan istilah CSS yang digunakan untuk mengatur tampilan website adalah ....",
      "Dalam pengembangan web, CSS berasal dari istilah ....",
      "Nama lengkap dari singkatan CSS adalah ....",
      "Saat mempelajari desain halaman web, siswa menggunakan CSS. Kepanjangan CSS adalah ...."
    ]
  },
  {
    source: 12, topic: "CSS — Fungsi Utama",
    options: ["Membuat struktur halaman", "Mengatur tampilan dan desain halaman web", "Menyimpan data pengguna", "Menjalankan program komputer"],
    answer: 1,
    explanation: "CSS digunakan untuk mengatur tampilan halaman web, misalnya warna, ukuran teks, jarak, dan tata letak.",
    variants: [
      "Fungsi utama CSS dalam sebuah website adalah ....",
      "Setelah struktur halaman dibuat dengan HTML, CSS digunakan untuk ....",
      "Seorang siswa ingin mengatur warna dan tata letak website. Teknologi yang digunakan untuk mengatur tampilan tersebut adalah ....",
      "Peran CSS dalam pembuatan halaman web terutama berkaitan dengan ....",
      "CSS membantu halaman web terlihat lebih menarik karena berfungsi untuk ...."
    ]
  },
  {
    source: 13, topic: "CSS — Penulisan Deklarasi",
    options: ["color = red;", "color: red;", "color (red);", "color [red];"],
    answer: 1,
    explanation: "Deklarasi CSS ditulis dengan pola properti: nilai; sehingga contoh yang benar adalah color: red;.",
    variants: [
      "Penulisan kode CSS yang benar adalah ....",
      "Jika properti color akan diberi nilai red, penulisan deklarasi CSS yang tepat adalah ....",
      "Manakah bentuk penulisan deklarasi CSS yang benar untuk mengatur warna menjadi merah?",
      "Seorang siswa ingin menulis properti CSS untuk warna teks merah. Sintaks yang benar adalah ....",
      "Dalam CSS, pasangan properti dan nilai ditulis dengan format yang benar seperti ...."
    ]
  },
  {
    source: 14, topic: "CSS — Properti Warna Teks",
    options: ["background", "font-size", "color", "text-align"],
    answer: 2,
    explanation: "Properti CSS color digunakan untuk mengubah warna teks. Properti background mengatur latar belakang.",
    variants: [
      "Properti CSS yang digunakan untuk mengubah warna teks adalah ....",
      "Siswa ingin membuat tulisan pada halaman web berwarna merah. Properti CSS yang digunakan adalah ....",
      "Untuk mengatur warna huruf pada sebuah elemen HTML, properti CSS yang tepat adalah ....",
      "Jika warna tulisan ingin diubah menjadi biru menggunakan CSS, properti yang digunakan adalah ....",
      "Properti CSS yang menentukan warna teks pada elemen disebut ...."
    ]
  },
  {
    source: 15, topic: "CSS — Selector Elemen dan Color",
    options: ["Mengubah warna latar belakang menjadi biru", "Mengubah warna teks elemen h1 menjadi biru", "Mengubah ukuran teks menjadi biru", "Membuat teks menjadi tebal"],
    answer: 1,
    explanation: "Selector h1 memilih elemen heading tingkat pertama. Properti color: blue; mengubah warna teks pada elemen tersebut menjadi biru.",
    variants: [
      "Perhatikan kode CSS berikut!\nh1 {\n  color: blue;\n}\n\nArti kode tersebut adalah ....",
      "Sebuah stylesheet berisi aturan h1 { color: blue; }. Perubahan yang terjadi pada halaman web adalah ....",
      "Jika CSS ditulis dengan selector h1 dan properti color bernilai blue, maka ....",
      "Kode berikut diterapkan pada halaman HTML:\nh1 {\n  color: blue;\n}\n\nTampilan yang dihasilkan adalah ....",
      "Aturan CSS h1 { color: blue; } digunakan untuk ...."
    ]
  },
  {
    source: 16, topic: "CSS — Ukuran Tulisan",
    options: ["font-size", "font-color", "text-size", "size-font"],
    answer: 0,
    explanation: "Properti font-size digunakan untuk mengatur besar atau kecilnya ukuran tulisan.",
    variants: [
      "Properti CSS yang digunakan untuk mengatur ukuran tulisan adalah ....",
      "Jika ukuran huruf pada paragraf ingin diperbesar, properti CSS yang digunakan adalah ....",
      "Seorang siswa ingin mengubah ukuran teks judul menjadi 24 piksel. Properti CSS yang harus digunakan adalah ....",
      "Pengaturan besar kecilnya huruf dalam CSS dilakukan menggunakan properti ....",
      "Properti yang dapat diberi nilai seperti 16px atau 20px untuk mengatur ukuran teks adalah ...."
    ]
  },
  {
    source: 17, topic: "CSS — Selector Class",
    options: ["#", ".", "@", "*"],
    answer: 1,
    explanation: "Selector class dalam CSS diawali dengan tanda titik (.). Tanda pagar (#) digunakan untuk selector id.",
    variants: [
      "Simbol yang digunakan untuk memilih elemen berdasarkan class dalam CSS adalah ....",
      "Sebuah elemen HTML memiliki class bernama menu. Simbol yang diletakkan di depan nama class pada selector CSS adalah ....",
      "Selector CSS untuk memilih class judul ditulis dengan awalan simbol ....",
      "Dalam stylesheet, tanda yang digunakan sebelum nama class ketika membuat selector adalah ....",
      "Jika ingin menyeleksi elemen berdasarkan atribut class, CSS menggunakan simbol ...."
    ]
  },
  {
    source: 18, topic: "CSS — Selector ID",
    options: ["Nama tag", "Nama class", "Nama id", "Nama file"],
    answer: 2,
    explanation: "Selector #judul memilih elemen HTML yang memiliki atribut id bernilai judul.",
    variants: [
      "Perhatikan kode berikut!\n#judul {\n  color: red;\n}\n\nSelector #judul digunakan untuk memilih elemen berdasarkan ....",
      "Dalam CSS terdapat selector #menu. Selector tersebut digunakan untuk memilih elemen berdasarkan ....",
      "Sebuah elemen HTML memiliki atribut id=\"judul\". Selector CSS yang diawali tanda # memilih elemen menurut ....",
      "Jika CSS menggunakan #header { color: blue; }, nama header pada selector tersebut merujuk pada ....",
      "Tanda pagar pada selector CSS seperti #kotak menunjukkan bahwa elemen dipilih berdasarkan ...."
    ]
  },
  {
    source: 19, topic: "CSS — Margin",
    options: ["padding", "margin", "border", "color"],
    answer: 1,
    explanation: "Margin mengatur jarak di luar batas elemen. Padding mengatur jarak di bagian dalam antara konten dan batas elemen.",
    variants: [
      "Properti CSS yang digunakan untuk memberikan jarak di luar batas elemen adalah ....",
      "Siswa ingin memberi jarak antara satu kotak dengan kotak lain pada halaman web. Properti yang digunakan adalah ....",
      "Dalam CSS, pengaturan ruang di bagian luar border sebuah elemen dilakukan menggunakan ....",
      "Jika sebuah elemen perlu diberi jarak dari elemen di sekitarnya, properti CSS yang tepat adalah ....",
      "Properti yang mengatur jarak luar sebuah elemen HTML disebut ...."
    ]
  },
  {
    source: 20, topic: "CSS — Text Align",
    options: ["Membuat paragraf menjadi tebal", "Mengubah warna paragraph", "Membuat teks paragraf berada di Tengah", "Mengubah ukuran paragraf"],
    answer: 2,
    explanation: "Properti text-align: center; membuat teks di dalam elemen paragraf rata tengah.",
    variants: [
      "Perhatikan kode berikut!\np {\n  text-align: center;\n}\n\nFungsi kode tersebut adalah ....",
      "Sebuah file CSS berisi aturan p { text-align: center; }. Bagaimana posisi teks paragraf yang ditampilkan?",
      "Jika selector p diberi properti text-align dengan nilai center, hasil tampilannya adalah ....",
      "Kode CSS berikut diterapkan pada halaman web:\np {\n  text-align: center;\n}\n\nPengaturan yang dilakukan kode tersebut adalah ....",
      "Untuk membuat tulisan dalam paragraf berada di tengah, digunakan deklarasi CSS ...."
    ]
  }
];

window.REMIDI_ASAS_BANKS = window.REMIDI_ASAS_BANKS || {};
window.REMIDI_ASAS_BANKS["9B|Informatika"] = REMIDI_ASAS_9B_GROUPS.flatMap((group) =>
  group.variants.map((question, index) => ({
    id: "ra9b-" + String(group.source).padStart(2, "0") + "-" + String(index + 1),
    sourceQuestion: group.source,
    topic: group.topic,
    question,
    options: group.options,
    answer: group.answer,
    explanation: group.explanation
  }))
);
