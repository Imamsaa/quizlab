/*
 * BANK SOAL REMIDI ASAS — KELAS 8B INFORMATIKA
 *
 * Sumber: Soal ICT Kelas 8 2627(2).docx, bagian I Multiple Choice,
 * nomor 1–20. Setiap butir sumber dikembangkan menjadi lima variasi setara.
 * Total 100 soal. Bagian II Essay (10 soal) tidak dimasukkan ke bank pilihan ganda.
 *
 * Satu sesi memilih 40 soal secara acak dari bank 8B ini.
 * Indeks jawaban benar dimulai dari 0.
 */

const REMIDI_ASAS_8B_GROUPS = [
  {
    source: 1,
    topic: "C++ — Fungsi Bahasa Pemrograman",
    options: [
      "Mengolah gambar saja",
      "Membuat program komputer",
      "Mengakses internet saja",
      "Mengedit dokumen"
    ],
    answer: 1,
    explanation: "C++ adalah bahasa pemrograman yang digunakan untuk menulis instruksi dan membuat program komputer.",
    variants: [
      "Bahasa pemrograman C++ digunakan untuk ....",
      "Kegunaan utama bahasa pemrograman C++ adalah ....",
      "Seorang siswa mempelajari C++ untuk membuat aplikasi sederhana. C++ digunakan untuk ....",
      "Dalam pembelajaran Informatika, bahasa C++ dimanfaatkan terutama untuk ....",
      "C++ termasuk bahasa pemrograman yang digunakan untuk ...."
    ]
  },
  {
    source: 2,
    topic: "C++ — Output dengan cout",
    options: ["cin", "input", "cout", "print"],
    answer: 2,
    explanation: "Perintah cout digunakan untuk menampilkan teks atau nilai ke layar pada program C++.",
    variants: [
      "Perintah yang digunakan untuk menampilkan teks ke layar dalam C++ adalah ....",
      "Jika ingin menampilkan tulisan Halo ke layar menggunakan C++, perintah yang digunakan adalah ....",
      "Seorang siswa ingin menampilkan hasil perhitungan pada layar. Perintah output dalam C++ yang tepat adalah ....",
      "Pada program C++, perintah untuk mengirim teks ke layar atau konsol adalah ....",
      "Untuk menampilkan pesan dari program kepada pengguna, digunakan perintah ...."
    ]
  },
  {
    source: 3,
    topic: "C++ — Operator Perbandingan",
    options: ["=", "==", "!=", ">="],
    answer: 1,
    explanation: "Operator == digunakan untuk membandingkan apakah dua nilai sama. Operator = digunakan untuk memberikan nilai ke variabel.",
    variants: [
      "Operator yang digunakan untuk membandingkan apakah dua nilai sama adalah ....",
      "Dalam C++, operator untuk memeriksa apakah nilai variabel A sama dengan B adalah ....",
      "Jika program perlu mengecek kesamaan dua angka, operator yang digunakan adalah ....",
      "Operator perbandingan yang berarti sama dengan dalam C++ ditulis ....",
      "Untuk membandingkan nilai 10 dan 10 dalam suatu kondisi, operator yang tepat adalah ...."
    ]
  },
  {
    source: 4,
    topic: "C++ — Operator Logika AND",
    options: ["OR", "NOT", "AND", "Sama dengan"],
    answer: 2,
    explanation: "Operator && dalam C++ berarti AND. Hasilnya benar hanya jika kedua kondisi bernilai benar.",
    variants: [
      "Operator && dalam C++ memiliki arti ....",
      "Dalam ekspresi logika C++, simbol && digunakan sebagai operator ....",
      "Jika dua kondisi harus sama-sama benar, operator yang digunakan adalah ....",
      "Operator logika yang ditulis dengan dua tanda ampersand (&&) berarti ....",
      "Pada percabangan C++, kondisi A && B menggabungkan dua kondisi dengan operasi ...."
    ]
  },
  {
    source: 5,
    topic: "C++ — Hasil Operasi Logika AND",
    options: ["true", "false", "1", "error"],
    answer: 1,
    explanation: "Operasi AND menghasilkan false jika salah satu atau kedua operand bernilai false. Karena false bukan kedua kondisi benar, hasil true && false adalah false.",
    variants: [
      "Hasil dari operasi logika true && false adalah ....",
      "Jika ekspresi C++ adalah false && true, hasil logikanya adalah ....",
      "Nilai yang dihasilkan dari operasi true && false dalam C++ adalah ....",
      "Diketahui kondisi A bernilai true dan kondisi B bernilai false. Hasil A && B adalah ....",
      "Operasi logika AND dengan masukan false dan true akan menghasilkan nilai ...."
    ]
  },
  {
    source: 6,
    topic: "C++ — Percabangan if",
    options: ["Tidak Lulus", "Lulus", "85", "Error"],
    answer: 1,
    explanation: "Nilai 85 memenuhi kondisi nilai >= 75. Karena kondisi if benar, program menampilkan teks Lulus.",
    variants: [
      "Perhatikan kode berikut!\nint nilai = 85;\n\nif (nilai >= 75) {\n    cout << \"Lulus\";\n}\n\nOutput dari program tersebut adalah ....",
      "Perhatikan program berikut!\nint nilai = 80;\n\nif (nilai >= 75) {\n    cout << \"Lulus\";\n}\n\nTulisan yang ditampilkan pada layar adalah ....",
      "Diketahui kode C++ berikut!\nint nilai = 76;\n\nif (nilai >= 75) {\n    cout << \"Lulus\";\n}\n\nOutput program tersebut adalah ....",
      "Perhatikan potongan kode berikut!\nint nilai = 90;\n\nif (nilai >= 75) {\n    cout << \"Lulus\";\n}\n\nApa hasil yang muncul ketika program dijalankan?",
      "Kode berikut dijalankan:\nint nilai = 75;\n\nif (nilai >= 75) {\n    cout << \"Lulus\";\n}\n\nOutput yang dihasilkan adalah ...."
    ]
  },
  {
    source: 7,
    topic: "C++ — Percabangan if-else",
    options: ["Kecil", "Besar", "10", "Tidak ada output"],
    answer: 1,
    explanation: "Nilai angka adalah 10. Kondisi angka < 5 bernilai salah, sehingga bagian else dijalankan dan menampilkan Besar.",
    variants: [
      "Perhatikan kode berikut!\nint angka = 10;\n\nif (angka < 5) {\n    cout << \"Kecil\";\n} else {\n    cout << \"Besar\";\n}\n\nOutput yang dihasilkan adalah ....",
      "Diketahui program berikut!\nint angka = 7;\n\nif (angka < 5) {\n    cout << \"Kecil\";\n} else {\n    cout << \"Besar\";\n}\n\nTulisan yang muncul adalah ....",
      "Perhatikan kode C++ berikut!\nint angka = 8;\n\nif (angka < 5) {\n    cout << \"Kecil\";\n} else {\n    cout << \"Besar\";\n}\n\nHasil output program adalah ....",
      "Program menggunakan kondisi angka < 5 dengan nilai angka 15. Jika kondisi salah, bagian else menampilkan Besar. Output program adalah ....",
      "Jika int angka = 5 dan program memeriksa if (angka < 5), tulisan yang ditampilkan oleh bagian else adalah ...."
    ]
  },
  {
    source: 8,
    topic: "C++ — Fungsi else",
    options: [
      "Kondisi if bernilai benar",
      "Kondisi if bernilai salah",
      "Program mengalami error",
      "Perulangan selesai"
    ],
    answer: 1,
    explanation: "Bagian else dijalankan ketika kondisi pada if bernilai salah (false).",
    variants: [
      "Perintah else dalam percabangan digunakan ketika ....",
      "Kapan blok perintah else dijalankan pada struktur if-else?",
      "Jika kondisi pada if menghasilkan false, bagian program yang dijalankan adalah ....",
      "Pada percabangan if-else, perintah di dalam else akan dieksekusi apabila ....",
      "Fungsi bagian else dalam struktur percabangan adalah menjalankan perintah saat ...."
    ]
  },
  {
    source: 9,
    topic: "C++ — Nested if",
    options: ["Switch-case", "Perulangan", "Nested if", "If-else biasa"],
    answer: 2,
    explanation: "Nested if adalah struktur percabangan if yang berada di dalam percabangan if lainnya.",
    variants: [
      "Perhatikan kode berikut!\nint umur = 15;\n\nif (umur >= 13) {\n    if (umur <= 17) {\n        cout << \"Remaja\";\n    }\n}\n\nJenis percabangan yang digunakan adalah ....",
      "Sebuah program menempatkan perintah if kedua di dalam blok if pertama. Struktur tersebut dinamakan ....",
      "Dalam kode C++, terdapat if di dalam if lainnya untuk memeriksa dua kondisi secara bertingkat. Jenis percabangan tersebut adalah ....",
      "Perhatikan potongan kode berikut!\nif (nilai >= 60) {\n    if (nilai >= 80) {\n        cout << \"Baik\";\n    }\n}\n\nStruktur percabangan pada kode tersebut disebut ....",
      "Ketika sebuah percabangan if diletakkan di dalam percabangan if lain, bentuk percabangan itu dikenal sebagai ...."
    ]
  },
  {
    source: 10,
    topic: "C++ — Output Nested if",
    options: ["Sangat Baik", "Baik", "Cukup", "Tidak Lulus"],
    answer: 0,
    explanation: "Nilai 90 memenuhi kondisi nilai >= 80 dan kondisi di dalamnya nilai >= 90, sehingga program menampilkan Sangat Baik.",
    variants: [
      "Perhatikan kode berikut!\nint nilai = 90;\n\nif (nilai >= 80) {\n    if (nilai >= 90) {\n        cout << \"Sangat Baik\";\n    } else {\n        cout << \"Baik\";\n    }\n}\n\nOutput program tersebut adalah ....",
      "Diketahui kode berikut!\nint nilai = 95;\n\nif (nilai >= 80) {\n    if (nilai >= 90) {\n        cout << \"Sangat Baik\";\n    } else {\n        cout << \"Baik\";\n    }\n}\n\nTulisan yang muncul adalah ....",
      "Perhatikan program C++ berikut!\nint nilai = 92;\n\nif (nilai >= 80) {\n    if (nilai >= 90) {\n        cout << \"Sangat Baik\";\n    } else {\n        cout << \"Baik\";\n    }\n}\n\nHasil output program adalah ....",
      "Sebuah program memeriksa nilai >= 80, lalu memeriksa lagi nilai >= 90. Jika nilai yang dimasukkan adalah 99, output yang ditampilkan adalah ....",
      "Jika nilai = 90 dan program menggunakan nested if dengan syarat luar >= 80 serta syarat dalam >= 90, hasilnya adalah ...."
    ]
  },
  {
    source: 11,
    topic: "C++ — Kegunaan switch-case",
    options: [
      "Mengulang perintah berkali-kali",
      "Memeriksa satu variabel terhadap beberapa pilihan nilai",
      "Menghentikan seluruh program",
      "Membuat variabel baru"
    ],
    answer: 1,
    explanation: "Switch-case digunakan untuk memilih tindakan berdasarkan nilai suatu ekspresi atau variabel yang dibandingkan dengan beberapa nilai case.",
    variants: [
      "Percabangan switch-case paling tepat digunakan ketika ....",
      "Dalam C++, struktur switch-case digunakan untuk ....",
      "Seorang siswa ingin memeriksa satu variabel yang dapat memiliki beberapa pilihan nilai. Struktur yang tepat adalah ....",
      "Kegunaan utama switch-case dalam program C++ adalah memeriksa ....",
      "Jika sebuah program menyediakan beberapa pilihan berdasarkan nilai satu variabel, percabangan yang sesuai adalah ...."
    ]
  },
  {
    source: 12,
    topic: "C++ — Kata Kunci case",
    options: ["if", "else", "case", "for"],
    answer: 2,
    explanation: "Kata kunci case digunakan di dalam switch untuk menentukan nilai pilihan yang akan dicocokkan.",
    variants: [
      "Dalam struktur switch-case, perintah yang digunakan untuk menentukan pilihan nilai adalah ....",
      "Kata kunci yang ditulis sebelum setiap nilai pilihan di dalam switch adalah ....",
      "Untuk membuat cabang pilihan bernilai 1, 2, atau 3 dalam switch, digunakan kata kunci ....",
      "Pada struktur switch (pilihan), bagian yang memeriksa nilai tertentu ditulis menggunakan ....",
      "Perintah yang menandai setiap alternatif nilai dalam struktur switch adalah ...."
    ]
  },
  {
    source: 13,
    topic: "C++ — Fungsi break",
    options: [
      "Mengulang program dari awal",
      "Menghentikan eksekusi switch",
      "Membuat kondisi menjadi benar",
      "Menampilkan hasil program"
    ],
    answer: 1,
    explanation: "Perintah break digunakan untuk keluar dari struktur switch setelah case yang sesuai dijalankan, sehingga eksekusi tidak berlanjut ke case berikutnya.",
    variants: [
      "Fungsi perintah break dalam struktur switch-case adalah ....",
      "Mengapa perintah break biasanya ditulis setelah instruksi pada setiap case?",
      "Setelah sebuah case dijalankan, perintah yang digunakan untuk keluar dari switch adalah ....",
      "Dalam switch-case, break berfungsi untuk menghentikan ....",
      "Jika ingin mencegah program melanjutkan eksekusi ke case berikutnya setelah pilihan ditemukan, digunakan perintah ...."
    ]
  },
  {
    source: 14,
    topic: "C++ — Fungsi default",
    options: [
      "Semua pilihan bernilai benar",
      "Pilihan yang sesuai ditemukan",
      "Tidak ada pilihan case yang cocok",
      "Program baru dimulai"
    ],
    answer: 2,
    explanation: "Bagian default dijalankan ketika nilai yang diperiksa tidak cocok dengan satu pun pilihan case.",
    variants: [
      "Bagian default pada struktur switch-case akan dijalankan ketika ....",
      "Kapan blok default pada switch dieksekusi?",
      "Jika nilai variabel tidak sesuai dengan seluruh nilai case, bagian yang dijalankan adalah ....",
      "Fungsi default dalam switch-case adalah menyediakan pilihan ketika ....",
      "Pada struktur switch, perintah default dijalankan apabila ...."
    ]
  },
  {
    source: 15,
    topic: "C++ — Output switch-case",
    options: ["Merah", "Biru", "Hijau", "Tidak tersedia"],
    answer: 1,
    explanation: "Nilai pilihan adalah 2. Program menjalankan case 2 dan menampilkan Biru, kemudian break menghentikan switch.",
    variants: [
      "Perhatikan kode berikut!\nint pilihan = 2;\n\nswitch (pilihan) {\n    case 1:\n        cout << \"Merah\";\n        break;\n    case 2:\n        cout << \"Biru\";\n        break;\n    case 3:\n        cout << \"Hijau\";\n        break;\n    default:\n        cout << \"None\";\n}\n\nOutput program tersebut adalah ....",
      "Pada program switch-case dengan pilihan 1 menampilkan Merah, pilihan 2 menampilkan Biru, dan pilihan 3 menampilkan Hijau, apa output jika int pilihan = 1?",
      "Sebuah switch-case memiliki case 1 untuk Merah, case 2 untuk Biru, dan case 3 untuk Hijau. Jika pilihan bernilai 3, outputnya adalah ....",
      "Perhatikan kode switch-case yang sama dengan tiga pilihan warna. Jika int pilihan = 4 dan tidak ada case 4, bagian default menampilkan Tidak tersedia. Outputnya adalah ....",
      "Dalam program pilihan warna, case 1 menampilkan Merah, case 2 menampilkan Biru, dan case 3 menampilkan Hijau. Jika pilihan = 2, outputnya adalah ...."
    ],
    variantAnswers: [1, 0, 2, 3, 1]
  },
  {
    source: 16,
    topic: "C++ — Perulangan for",
    options: ["if", "switch", "for", "else"],
    answer: 2,
    explanation: "Perulangan for cocok digunakan ketika jumlah pengulangan sudah diketahui atau dapat ditentukan melalui inisialisasi, kondisi, dan perubahan.",
    variants: [
      "Jenis perulangan yang cocok digunakan ketika jumlah pengulangan sudah diketahui adalah ....",
      "Seorang siswa ingin mengulang perintah sebanyak 10 kali. Struktur perulangan yang tepat digunakan adalah ....",
      "Dalam C++, perulangan yang memiliki bagian inisialisasi, kondisi, dan perubahan dalam satu baris adalah ....",
      "Jika jumlah pengulangan sudah ditentukan sejak awal, jenis perulangan yang sesuai adalah ....",
      "Perulangan yang umum digunakan untuk menjalankan instruksi dengan jumlah iterasi tertentu disebut ...."
    ]
  },
  {
    source: 17,
    topic: "C++ — Kondisi while",
    options: [
      "Kondisi bernilai benar",
      "Kondisi bernilai salah",
      "Program belum ditutup",
      "Variabel bernilai nol"
    ],
    answer: 0,
    explanation: "Perulangan while terus menjalankan blok perintah selama kondisi yang diperiksa bernilai benar (true).",
    variants: [
      "Perulangan while akan menjalankan perintah selama ....",
      "Kapan blok perintah pada perulangan while dieksekusi kembali?",
      "Dalam C++, perulangan while terus berjalan apabila kondisi bernilai ....",
      "Sebuah program menggunakan while (x < 5). Perulangan berlanjut selama kondisi tersebut ....",
      "Syarat agar perintah di dalam while tetap dijalankan adalah ...."
    ]
  },
  {
    source: 18,
    topic: "C++ — Perbedaan while dan do-while",
    options: [
      "while tidak membutuhkan kondisi",
      "do-while menjalankan perintah minimal satu kali",
      "while hanya dapat digunakan untuk angka",
      "do-while tidak dapat melakukan pengulangan"
    ],
    answer: 1,
    explanation: "Pada do-while, blok perintah dijalankan terlebih dahulu, kemudian kondisi diperiksa. Karena itu, perintah dijalankan minimal satu kali.",
    variants: [
      "Perbedaan utama antara while dan do-while adalah ....",
      "Keistimewaan perulangan do-while dibandingkan while adalah ....",
      "Mengapa blok perintah dalam do-while tetap dijalankan setidaknya satu kali?",
      "Pada struktur do-while, kapan kondisi diperiksa dibandingkan pelaksanaan perintah?",
      "Pernyataan yang benar mengenai perulangan do-while adalah ...."
    ]
  },
  {
    source: 19,
    topic: "C++ — Struktur for",
    options: [
      "for (inisialisasi; kondisi; perubahan)",
      "for (kondisi; inisialisasi; perubahan)",
      "for (perubahan; kondisi; inisialisasi)",
      "for (kondisi)"
    ],
    answer: 0,
    explanation: "Bentuk umum perulangan for adalah for (inisialisasi; kondisi; perubahan). Inisialisasi dilakukan di awal, kondisi diperiksa sebelum iterasi, dan perubahan dilakukan setiap iterasi.",
    variants: [
      "Struktur penulisan perulangan for yang benar adalah ....",
      "Manakah bentuk umum sintaks for dalam bahasa C++?",
      "Dalam perulangan for, urutan bagian yang benar di dalam tanda kurung adalah ....",
      "Siswa ingin menuliskan perulangan for dengan tiga bagian. Pola sintaks yang tepat adalah ....",
      "Penulisan perulangan for yang memuat nilai awal, syarat, dan perubahan variabel ditulis sebagai ...."
    ]
  },
  {
    source: 20,
    topic: "C++ — Operator Penugasan += ",
    options: [
      "Mengurangi angka sebanyak 2",
      "Mengalikan angka dengan 2",
      "Menambahkan nilai angka sebanyak 2",
      "Membagi angka dengan 2"
    ],
    answer: 2,
    explanation: "Operator += menambahkan nilai di sebelah kanan ke variabel di sebelah kiri. Jadi angka += 2 setara dengan angka = angka + 2.",
    variants: [
      "Perintah angka += 2; memiliki arti ....",
      "Dalam C++, perintah skor += 2; digunakan untuk ....",
      "Apa arti operator penugasan majemuk += pada perintah jumlah += 2;?",
      "Jika variabel angka ditulis angka += 2;, perubahan yang dilakukan adalah ....",
      "Perintah nilai += 2; memiliki fungsi untuk ...."
    ]
  }
];

window.REMIDI_ASAS_BANKS = window.REMIDI_ASAS_BANKS || {};
window.REMIDI_ASAS_BANKS["8B|Informatika"] = REMIDI_ASAS_8B_GROUPS.flatMap((group) =>
  group.variants.map((question, index) => ({
    id: "ra8b-" + String(group.source).padStart(2, "0") + "-" + String(index + 1),
    sourceQuestion: group.source,
    topic: group.topic,
    question,
    options: group.options,
    answer: Array.isArray(group.variantAnswers) && Number.isInteger(group.variantAnswers[index])
      ? group.variantAnswers[index]
      : group.answer,
    explanation: group.explanation
  }))
);
