/*
 * BANK SOAL QUIZLAB C++
 * Fokus: struktur program, input/output, operator dan percabangan, perulangan, serta debugging.
 * Setiap soal memiliki delapan pilihan A-H. Jawaban kosong bernilai 0.
 */
window.QUIZ_CONFIG = {
  "id": "quizlab-cpp",
  "title": "Kuis Praktik C++",
  "description": "Evaluasi praktik membaca struktur, menyusun, menelusuri, dan melakukan debugging kode C++.",
  "questionsPerSession": 100,
  "sessionDurationMinutes": 120,
  "googleAppsScriptUrl": "https://script.google.com/macros/s/AKfycbzRAqVPOOe982Rozm6K--1n2ZvKUqx5gYnVYjqs-zFtvYrgVvWMzNDNn1NHO1UAKTll/exec",
  "shuffleQuestions": true,
  "shuffleOptions": true,
  "showExplanation": true,
  "selectionPlan": [
    {
      "topicId": "struktur-program",
      "difficulties": {
        "mudah": 5,
        "medium": 10,
        "susah": 5
      }
    },
    {
      "topicId": "input-output",
      "difficulties": {
        "mudah": 5,
        "medium": 10,
        "susah": 5
      }
    },
    {
      "topicId": "operator-percabangan",
      "difficulties": {
        "mudah": 5,
        "medium": 10,
        "susah": 5
      }
    },
    {
      "topicId": "perulangan",
      "difficulties": {
        "mudah": 5,
        "medium": 10,
        "susah": 5
      }
    },
    {
      "topicId": "debugging",
      "difficulties": {
        "mudah": 5,
        "medium": 10,
        "susah": 5
      }
    }
  ],
  "scoring": {
    "mudah": {
      "correct": 7,
      "incorrect": -1
    },
    "medium": {
      "correct": 14,
      "incorrect": -2
    },
    "susah": {
      "correct": 21,
      "incorrect": -3
    }
  }
};

window.QUIZ_QUESTIONS = [
  {
    "id": "st01",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "mudah",
    "question": "Manakah susunan program C++ paling tepat untuk menampilkan teks Halo?",
    "options": [
      "#include <iostream>\nusing namespace std;\nint main() {\n  cout << \"Halo\";\n  return 0;\n}",
      "int main() {\n#include <iostream>\n  cout << \"Halo\";\n}",
      "using namespace std;\ncout << \"Halo\";\n#include <iostream>",
      "#include <iostream>\nmain {\n  cout << \"Halo\";\n  return 0;\n}",
      "Menggunakan cin untuk menampilkan teks ke layar.",
      "Menulis int main; tanpa tanda kurung.",
      "Menggunakan tanda kurung siku [ ] untuk membatasi blok fungsi.",
      "Menempatkan return 0; sebelum perintah output."
    ],
    "answer": 0,
    "explanation": "Program dasar memuat header iostream, fungsi main(), blok kurung kurawal, perintah cout, dan penutup return 0."
  },
  {
    "id": "st02",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "mudah",
    "question": "Perhatikan kode berikut:\nint main() {\n  cout << \"ICT\";\n  return 0;\n}\nApa yang perlu ditambahkan agar cout dikenali oleh compiler?",
    "options": [
      "#include <iostream> dan using namespace std;",
      "#include <photo.h>",
      "return 0 di bagian paling atas",
      "tanda // sebelum cout",
      "Menulis int main; tanpa tanda kurung.",
      "Menggunakan tanda kurung siku [ ] untuk membatasi blok fungsi.",
      "Menempatkan return 0; sebelum perintah output.",
      "Menulis teks keluaran tanpa tanda petik."
    ],
    "answer": 0,
    "explanation": "cout disediakan oleh pustaka iostream. Dengan using namespace std, cout dapat ditulis tanpa awalan std::."
  },
  {
    "id": "st03",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "mudah",
    "question": "Baris berikut menyebabkan error saat dikompilasi:\nint umur = 13\nPerbaikan yang tepat adalah ....",
    "options": [
      "int umur = 13;",
      "int umur == 13;",
      "int umur : 13;",
      "int umur",
      "Menggunakan tanda kurung siku [ ] untuk membatasi blok fungsi.",
      "Menempatkan return 0; sebelum perintah output.",
      "Menulis teks keluaran tanpa tanda petik.",
      "Menggunakan #include <cout> untuk menyediakan cout."
    ],
    "answer": 0,
    "explanation": "Deklarasi variabel merupakan pernyataan yang diakhiri titik koma."
  },
  {
    "id": "st04",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "mudah",
    "question": "Bagian program yang menjadi titik awal eksekusi program C++ adalah ....",
    "options": [
      "int main()",
      "#include",
      "cout",
      "return",
      "Menempatkan return 0; sebelum perintah output.",
      "Menulis teks keluaran tanpa tanda petik.",
      "Menggunakan #include <cout> untuk menyediakan cout.",
      "Menulis cout >> \"Halo\"; untuk menampilkan teks."
    ],
    "answer": 0,
    "explanation": "Eksekusi program C++ dimulai dari fungsi main()."
  },
  {
    "id": "st05",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "mudah",
    "question": "Perhatikan kode:\nint main() {\n  // cout << \"A\";\n  cout << \"B\";\n  return 0;\n}\nApa yang tampil?",
    "options": [
      "A",
      "B",
      "AB",
      "Tidak ada keluaran",
      "Menulis teks keluaran tanpa tanda petik.",
      "Menggunakan #include <cout> untuk menyediakan cout.",
      "Menulis cout >> \"Halo\"; untuk menampilkan teks.",
      "Menaruh perintah cout di luar fungsi main tanpa fungsi pembungkus."
    ],
    "answer": 1,
    "explanation": "Baris yang diawali // adalah komentar, sehingga tidak dieksekusi. Hanya B yang ditampilkan."
  },
  {
    "id": "st06",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "medium",
    "question": "Urutan yang benar untuk membuat program sederhana yang memakai cin dan cout adalah ....",
    "options": [
      "Header iostream → using namespace std → int main() → pernyataan → return 0",
      "int main() → return 0 → header iostream → pernyataan",
      "cout → #include → using namespace std → main",
      "return 0 → cin → int main() → header",
      "Menggunakan #include <cout> untuk menyediakan cout.",
      "Menulis cout >> \"Halo\"; untuk menampilkan teks.",
      "Menaruh perintah cout di luar fungsi main tanpa fungsi pembungkus.",
      "Menutup blok fungsi dengan tanda kurung biasa )."
    ],
    "answer": 0,
    "explanation": "Header ditulis sebelum fungsi yang menggunakannya. Pernyataan program berada di dalam main(), lalu fungsi diakhiri dengan return 0."
  },
  {
    "id": "st07",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "medium",
    "question": "Perhatikan kode:\n#include <iostream>\nusing namespace std;\nint main() {\n  cout << \"Mulai\";\n  return 0;\nBaris apa yang kurang agar blok main tertutup dengan benar?",
    "options": [
      "}",
      ";",
      "endl",
      "#include <main>",
      "Menulis cout >> \"Halo\"; untuk menampilkan teks.",
      "Menaruh perintah cout di luar fungsi main tanpa fungsi pembungkus.",
      "Menutup blok fungsi dengan tanda kurung biasa ).",
      "Mengganti main() dengan start() sebagai titik masuk standar."
    ],
    "answer": 0,
    "explanation": "Kurung kurawal penutup } diperlukan untuk menutup blok fungsi main()."
  },
  {
    "id": "st08",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "medium",
    "question": "Apa keluaran kode berikut?\nint main() {\n  cout << \"Satu\" << endl;\n  cout << \"Dua\";\n  return 0;\n}",
    "options": [
      "SatuDua pada satu baris",
      "Satu dan Dua pada baris berbeda",
      "Dua lalu Satu",
      "Tidak ada keluaran",
      "Menaruh perintah cout di luar fungsi main tanpa fungsi pembungkus.",
      "Menutup blok fungsi dengan tanda kurung biasa ).",
      "Mengganti main() dengan start() sebagai titik masuk standar.",
      "Menghapus kurung kurawal pembuka setelah main()."
    ],
    "answer": 1,
    "explanation": "endl memindahkan keluaran ke baris baru. Karena itu Satu dan Dua tampil pada baris berbeda."
  },
  {
    "id": "st09",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "medium",
    "question": "Perhatikan perintah:\ncout << \"Nilai\" << 85 << \"A\";\nApa hasil tampilannya?",
    "options": [
      "Nilai 85 A",
      "Nilai85A",
      "85NilaiA",
      "Nilai\n85\nA",
      "Menutup blok fungsi dengan tanda kurung biasa ).",
      "Mengganti main() dengan start() sebagai titik masuk standar.",
      "Menghapus kurung kurawal pembuka setelah main().",
      "Menempatkan #include <iostream> setelah baris yang menggunakan cout."
    ],
    "answer": 1,
    "explanation": "cout tidak menambahkan spasi atau baris baru secara otomatis. Hasilnya adalah Nilai85A."
  },
  {
    "id": "st10",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "medium",
    "question": "Kamu ingin membuat variabel bilangan bulat bernama jumlah dengan nilai awal 0. Baris yang benar adalah ....",
    "options": [
      "int jumlah = 0;",
      "jumlah int = 0;",
      "int = jumlah 0;",
      "jumlah = int(0);",
      "Mengganti main() dengan start() sebagai titik masuk standar.",
      "Menghapus kurung kurawal pembuka setelah main().",
      "Menempatkan #include <iostream> setelah baris yang menggunakan cout.",
      "Menggunakan satu garis miring / untuk komentar satu baris."
    ],
    "answer": 0,
    "explanation": "Tipe data ditulis sebelum nama variabel, kemudian nilai awal diberikan menggunakan tanda =."
  },
  {
    "id": "st11",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "medium",
    "question": "Jika program tidak menggunakan baris using namespace std;, bagaimana cara menulis perintah untuk menampilkan teks?",
    "options": [
      "std::cout << \"Halo\";",
      "system::cout << \"Halo\";",
      "cout::std << \"Halo\";",
      "iostream << \"Halo\";",
      "Menghapus kurung kurawal pembuka setelah main().",
      "Menempatkan #include <iostream> setelah baris yang menggunakan cout.",
      "Menggunakan satu garis miring / untuk komentar satu baris.",
      "Menggunakan titik koma ; sebagai pembuka blok fungsi."
    ],
    "answer": 0,
    "explanation": "Tanpa using namespace std, anggota namespace std harus ditulis dengan awalan std::, misalnya std::cout."
  },
  {
    "id": "st12",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "medium",
    "question": "Perhatikan kode:\nint main() {\n  int nilai = 80;\n  {\n    int bonus = 5;\n    cout << nilai + bonus;\n  }\n  return 0;\n}\nApa keluaran program?",
    "options": [
      "80",
      "5",
      "85",
      "Error karena nilai tidak dapat dibaca",
      "Menempatkan #include <iostream> setelah baris yang menggunakan cout.",
      "Menggunakan satu garis miring / untuk komentar satu baris.",
      "Menggunakan titik koma ; sebagai pembuka blok fungsi.",
      "Menulis return 0; setelah kurung kurawal penutup main."
    ],
    "answer": 2,
    "explanation": "Variabel nilai dapat diakses di blok dalam, begitu juga bonus. Penjumlahannya menghasilkan 85."
  },
  {
    "id": "st13",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "medium",
    "question": "Manakah penulisan fungsi main yang benar untuk program C++ biasa?",
    "options": [
      "int main() { /* isi program */ return 0; }",
      "main int() { /* isi program */ }",
      "function main() { }",
      "void main { return 0; }",
      "Menggunakan satu garis miring / untuk komentar satu baris.",
      "Menggunakan titik koma ; sebagai pembuka blok fungsi.",
      "Menulis return 0; setelah kurung kurawal penutup main.",
      "Menuliskan fungsi utama sebagai main[]."
    ],
    "answer": 0,
    "explanation": "Bentuk standar yang umum dipakai adalah int main() dengan blok kurung kurawal dan nilai kembali integer."
  },
  {
    "id": "st14",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "medium",
    "question": "Perhatikan kode:\n#include <iostream>\nusing namespace std;\nint main(); {\n  cout << \"Belajar\";\n  return 0;\n}\nApa penyebab utama kode tersebut salah?",
    "options": [
      "Titik koma setelah main() mengakhiri deklarasi fungsi sebelum blok dibuka",
      "cout tidak boleh berada di dalam main",
      "return 0 harus berada sebelum cout",
      "iostream tidak dapat digunakan pada C++",
      "Menggunakan titik koma ; sebagai pembuka blok fungsi.",
      "Menulis return 0; setelah kurung kurawal penutup main.",
      "Menuliskan fungsi utama sebagai main[].",
      "Menggunakan endl untuk menerima input keyboard."
    ],
    "answer": 0,
    "explanation": "Tanda titik koma setelah main() membuatnya menjadi deklarasi fungsi, sehingga blok { } tidak menjadi badan fungsi tersebut."
  },
  {
    "id": "st15",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "medium",
    "question": "Kode yang tepat untuk menampilkan teks Nama: Rani dengan satu baris perintah adalah ....",
    "options": [
      "cout << \"Nama: Rani\";",
      "cin >> \"Nama: Rani\";",
      "cout >> \"Nama: Rani\";",
      "print(\"Nama: Rani\");",
      "Menulis return 0; setelah kurung kurawal penutup main.",
      "Menuliskan fungsi utama sebagai main[].",
      "Menggunakan endl untuk menerima input keyboard.",
      "Mendeklarasikan cout sebagai variabel bertipe int."
    ],
    "answer": 0,
    "explanation": "cout digunakan untuk mengirim teks ke layar dengan operator <<."
  },
  {
    "id": "st16",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan kode:\nint nilai = 70;\n{\n  int nilai = 90;\n  cout << nilai << \" \";\n}\ncout << nilai;\nApa keluaran program jika seluruh baris tersebut berada di dalam main()?",
    "options": [
      "70 70",
      "90 90",
      "90 70",
      "70 90",
      "Menuliskan fungsi utama sebagai main[].",
      "Menggunakan endl untuk menerima input keyboard.",
      "Mendeklarasikan cout sebagai variabel bertipe int.",
      "Mengganti kurung kurawal fungsi dengan tanda kurung siku."
    ],
    "answer": 2,
    "explanation": "Variabel nilai di dalam blok menutupi variabel luar selama blok tersebut aktif. Setelah blok berakhir, nilai luar yang bernilai 70 digunakan."
  },
  {
    "id": "st17",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan kode:\n#include <iostream>\nint main() {\n  std::cout << \"Siap\";\n  return 0;\n}\nMengapa kode tersebut dapat menggunakan std::cout tanpa using namespace std?",
    "options": [
      "Karena cout dipanggil dengan namespace lengkap std::",
      "Karena compiler otomatis menambahkan using namespace std",
      "Karena int main mengaktifkan semua namespace",
      "Karena std:: hanya berlaku untuk variabel",
      "Menggunakan endl untuk menerima input keyboard.",
      "Mendeklarasikan cout sebagai variabel bertipe int.",
      "Mengganti kurung kurawal fungsi dengan tanda kurung siku.",
      "Menempatkan seluruh perintah program setelah return 0."
    ],
    "answer": 0,
    "explanation": "Penulisan std::cout secara eksplisit menunjukkan bahwa cout berasal dari namespace std."
  },
  {
    "id": "st18",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan kode:\n#include <iostream>\nusing namespace std;\nint main() {\n  cout << \"A\";\n  if (true) {\n    cout << \"B\";\n  return 0;\n}\nApa perbaikan struktur yang diperlukan?",
    "options": [
      "Menambahkan } untuk menutup blok if sebelum return 0",
      "Menghapus #include <iostream>",
      "Mengganti cout menjadi cin",
      "Menghapus kurung buka pada main",
      "Mendeklarasikan cout sebagai variabel bertipe int.",
      "Mengganti kurung kurawal fungsi dengan tanda kurung siku.",
      "Menempatkan seluruh perintah program setelah return 0.",
      "Menggunakan tanda << untuk menutup fungsi main."
    ],
    "answer": 0,
    "explanation": "Blok if harus ditutup sebelum return 0 dan sebelum penutup fungsi main()."
  },
  {
    "id": "st19",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan kode:\n#include <iostream>\nusing namespace std;\nint main() {\n  int a = 4;\n  int b = 6;\n  cout << a + b << endl;\n  return 0;\n}\nBagian manakah yang bertugas mengakhiri fungsi main dengan status sukses?",
    "options": [
      "int a = 4;",
      "cout << a + b << endl;",
      "return 0;",
      "#include <iostream>",
      "Mengganti kurung kurawal fungsi dengan tanda kurung siku.",
      "Menempatkan seluruh perintah program setelah return 0.",
      "Menggunakan tanda << untuk menutup fungsi main.",
      "Menghapus pasangan kurung tutup pada fungsi."
    ],
    "answer": 2,
    "explanation": "return 0 mengakhiri fungsi main dan secara konvensi menunjukkan program selesai dengan sukses."
  },
  {
    "id": "st20",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Kamu ingin menampilkan tiga baris: Mulai, Proses, Selesai. Manakah implementasi yang benar?",
    "options": [
      "cout << \"Mulai\" << endl;\ncout << \"Proses\" << endl;\ncout << \"Selesai\";",
      "cout >> \"Mulai\" >> \"Proses\" >> \"Selesai\";",
      "cin << \"Mulai\" << endl;\ncin << \"Proses\";",
      "cout << Mulai;\ncout << Proses;\ncout << Selesai;",
      "Menempatkan seluruh perintah program setelah return 0.",
      "Menggunakan tanda << untuk menutup fungsi main.",
      "Menghapus pasangan kurung tutup pada fungsi.",
      "Menulis #include di dalam blok if."
    ],
    "answer": 0,
    "explanation": "Setiap cout menampilkan teks. endl memindahkan keluaran ke baris berikutnya. Teks harus ditulis di dalam tanda petik."
  },
  {
    "id": "io01",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "mudah",
    "question": "Perintah yang tepat untuk membaca bilangan dari keyboard ke variabel umur adalah ....",
    "options": [
      "cin >> umur;",
      "cout << umur;",
      "cin << umur;",
      "input(umur);",
      "cout >> nilai;",
      "cin << nilai;",
      "int nama = \"Budi\";",
      "char nama = \"Budi Santoso\";"
    ],
    "answer": 0,
    "explanation": "cin >> digunakan untuk membaca input dan menyimpannya ke variabel."
  },
  {
    "id": "io02",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "mudah",
    "question": "Perhatikan kode:\nint angka = 12;\ncout << angka;\nApa yang ditampilkan?",
    "options": [
      "angka",
      "12",
      "int",
      "Tidak ada",
      "cin << nilai;",
      "int nama = \"Budi\";",
      "char nama = \"Budi Santoso\";",
      "getline(nama, cin);"
    ],
    "answer": 1,
    "explanation": "cout menampilkan nilai yang tersimpan pada variabel angka, yaitu 12."
  },
  {
    "id": "io03",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "mudah",
    "question": "Perhatikan kode:\nstring nama = \"Dina\";\ncout << \"Halo \" << nama;\nApa hasilnya?",
    "options": [
      "Halo nama",
      "Halo Dina",
      "Dina Halo",
      "string Dina",
      "int nama = \"Budi\";",
      "char nama = \"Budi Santoso\";",
      "getline(nama, cin);",
      "cin >> \"Halo\";"
    ],
    "answer": 1,
    "explanation": "Teks Halo diikuti spasi lalu nilai variabel nama, sehingga hasilnya Halo Dina."
  },
  {
    "id": "io04",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "mudah",
    "question": "Jika pengguna memasukkan 8 5, apa isi variabel setelah kode berikut dijalankan?\nint a, b;\ncin >> a >> b;",
    "options": [
      "a = 8 dan b = 5",
      "a = 5 dan b = 8",
      "a = 85 dan b tidak terisi",
      "a = 8 dan b = 8",
      "char nama = \"Budi Santoso\";",
      "getline(nama, cin);",
      "cin >> \"Halo\";",
      "Menggunakan bool untuk menyimpan nama lengkap."
    ],
    "answer": 0,
    "explanation": "Operator >> membaca nilai secara berurutan. Input pertama masuk ke a dan input kedua ke b."
  },
  {
    "id": "io05",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "mudah",
    "question": "Tipe data yang sesuai untuk menyimpan tinggi badan 152.5 adalah ....",
    "options": [
      "int",
      "double",
      "bool",
      "char",
      "getline(nama, cin);",
      "cin >> \"Halo\";",
      "Menggunakan bool untuk menyimpan nama lengkap.",
      "Menggunakan char untuk menyimpan paragraf panjang."
    ],
    "answer": 1,
    "explanation": "double dapat menyimpan bilangan pecahan seperti 152.5."
  },
  {
    "id": "io06",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "medium",
    "question": "Perhatikan program:\nint a = 7, b = 4;\nint hasil = a + b;\ncout << hasil;\nApa yang ditampilkan?",
    "options": [
      "3",
      "11",
      "74",
      "28",
      "cin >> \"Halo\";",
      "Menggunakan bool untuk menyimpan nama lengkap.",
      "Menggunakan char untuk menyimpan paragraf panjang.",
      "Menggunakan int untuk menyimpan 152.5 tanpa bagian pecahan."
    ],
    "answer": 1,
    "explanation": "Variabel hasil menyimpan penjumlahan 7 + 4, yaitu 11."
  },
  {
    "id": "io07",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "medium",
    "question": "Kamu membuat program menghitung luas persegi panjang. Jika panjang disimpan di p dan lebar di l, rumus yang benar adalah ....",
    "options": [
      "luas = p + l;",
      "luas = p * l;",
      "luas = p / l;",
      "luas = p - l;",
      "Menggunakan bool untuk menyimpan nama lengkap.",
      "Menggunakan char untuk menyimpan paragraf panjang.",
      "Menggunakan int untuk menyimpan 152.5 tanpa bagian pecahan.",
      "Menggunakan % sebagai operator penggabung teks."
    ],
    "answer": 1,
    "explanation": "Luas persegi panjang dihitung dengan panjang dikalikan lebar."
  },
  {
    "id": "io08",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "medium",
    "question": "Perhatikan kode:\nint a = 80, b = 90;\ndouble rata = (a + b) / 2.0;\ncout << rata;\nApa hasilnya?",
    "options": [
      "85",
      "170",
      "80",
      "90",
      "Menggunakan char untuk menyimpan paragraf panjang.",
      "Menggunakan int untuk menyimpan 152.5 tanpa bagian pecahan.",
      "Menggunakan % sebagai operator penggabung teks.",
      "Menggunakan endl untuk membaca input keyboard."
    ],
    "answer": 0,
    "explanation": "Jumlahnya 170. Pembagian dengan 2.0 menghasilkan 85 sebagai bilangan pecahan bertipe double."
  },
  {
    "id": "io09",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "medium",
    "question": "Perintah berikut digunakan untuk membaca satu kata nama:\nstring nama;\ncin >> nama;\nJika input yang diberikan adalah Budi Santoso, nilai nama yang dibaca adalah ....",
    "options": [
      "Budi Santoso",
      "Budi",
      "Santoso",
      "Input ditolak",
      "Menggunakan int untuk menyimpan 152.5 tanpa bagian pecahan.",
      "Menggunakan % sebagai operator penggabung teks.",
      "Menggunakan endl untuk membaca input keyboard.",
      "Membagi harga satuan dengan jumlah barang untuk menghitung total harga."
    ],
    "answer": 1,
    "explanation": "cin >> untuk string berhenti membaca ketika menemukan spasi. Untuk membaca seluruh nama, gunakan getline."
  },
  {
    "id": "io10",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "medium",
    "question": "Manakah deklarasi variabel karakter yang benar untuk menyimpan huruf A?",
    "options": [
      "char huruf = 'A';",
      "char huruf = \"A\";",
      "string huruf = 'A';",
      "int huruf = A;",
      "Menggunakan % sebagai operator penggabung teks.",
      "Menggunakan endl untuk membaca input keyboard.",
      "Membagi harga satuan dengan jumlah barang untuk menghitung total harga.",
      "Menggunakan tanda petik tunggal untuk menyimpan beberapa kata dalam string."
    ],
    "answer": 0,
    "explanation": "char menyimpan satu karakter dan karakter ditulis menggunakan tanda petik tunggal."
  },
  {
    "id": "io11",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "medium",
    "question": "Apa hasil program berikut?\nint x = 5;\nx = x + 2;\ncout << x * 2;",
    "options": [
      "7",
      "10",
      "14",
      "12",
      "Menggunakan endl untuk membaca input keyboard.",
      "Membagi harga satuan dengan jumlah barang untuk menghitung total harga.",
      "Menggunakan tanda petik tunggal untuk menyimpan beberapa kata dalam string.",
      "Menggunakan operator / untuk menggabungkan dua teks."
    ],
    "answer": 2,
    "explanation": "x berubah dari 5 menjadi 7. Kemudian 7 dikalikan 2 menghasilkan 14."
  },
  {
    "id": "io12",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "medium",
    "question": "Kamu ingin menukar isi variabel a dan b menggunakan variabel bantuan sementara. Urutan yang benar adalah ....",
    "options": [
      "temp = a; a = b; b = temp;",
      "a = b; temp = b; b = a;",
      "b = a; a = b; temp = a;",
      "temp = a; b = temp; a = b;",
      "Membagi harga satuan dengan jumlah barang untuk menghitung total harga.",
      "Menggunakan tanda petik tunggal untuk menyimpan beberapa kata dalam string.",
      "Menggunakan operator / untuk menggabungkan dua teks.",
      "Mengubah nilai hasil menjadi string sebelum melakukan penjumlahan angka."
    ],
    "answer": 0,
    "explanation": "Nilai a disimpan dahulu ke temp, kemudian a diisi nilai b, lalu b diisi nilai lama a dari temp."
  },
  {
    "id": "io13",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "medium",
    "question": "Perhatikan kode:\nint nilai = 10;\nnilai++;\ncout << nilai;\nApa yang tampil?",
    "options": [
      "9",
      "10",
      "11",
      "101",
      "Menggunakan tanda petik tunggal untuk menyimpan beberapa kata dalam string.",
      "Menggunakan operator / untuk menggabungkan dua teks.",
      "Mengubah nilai hasil menjadi string sebelum melakukan penjumlahan angka.",
      "Menggunakan cout untuk menyimpan nilai ke dalam variabel."
    ],
    "answer": 2,
    "explanation": "Operator ++ menaikkan nilai variabel satu angka, dari 10 menjadi 11."
  },
  {
    "id": "io14",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "medium",
    "question": "Agar input Budi Santoso dapat disimpan utuh dalam satu variabel string nama, perintah yang tepat adalah ....",
    "options": [
      "getline(cin, nama);",
      "cin >> nama;",
      "cout << nama;",
      "getline(nama, cin);",
      "Menggunakan operator / untuk menggabungkan dua teks.",
      "Mengubah nilai hasil menjadi string sebelum melakukan penjumlahan angka.",
      "Menggunakan cout untuk menyimpan nilai ke dalam variabel.",
      "Menulis cin >> nilai di dalam tanda petik agar input dibaca."
    ],
    "answer": 0,
    "explanation": "getline membaca satu baris penuh termasuk spasi dan menyimpannya ke variabel string."
  },
  {
    "id": "io15",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "medium",
    "question": "Harga satu buku adalah 5000. Jika jumlah buku disimpan pada variabel jumlah, perintah untuk menghitung total harga adalah ....",
    "options": [
      "total = 5000 + jumlah;",
      "total = 5000 * jumlah;",
      "total = jumlah / 5000;",
      "total = 5000 - jumlah;",
      "Mengubah nilai hasil menjadi string sebelum melakukan penjumlahan angka.",
      "Menggunakan cout untuk menyimpan nilai ke dalam variabel.",
      "Menulis cin >> nilai di dalam tanda petik agar input dibaca.",
      "Menggunakan int sebagai tipe data untuk true atau false."
    ],
    "answer": 1,
    "explanation": "Total harga diperoleh dari harga satuan dikalikan jumlah barang."
  },
  {
    "id": "io16",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "Perhatikan kode:\nint menit = 135;\nint jam = menit / 60;\nint sisa = menit % 60;\ncout << jam << \" jam \" << sisa << \" menit\";\nApa hasilnya?",
    "options": [
      "1 jam 15 menit",
      "2 jam 15 menit",
      "1 jam 35 menit",
      "135 jam 0 menit",
      "Menggunakan cout untuk menyimpan nilai ke dalam variabel.",
      "Menulis cin >> nilai di dalam tanda petik agar input dibaca.",
      "Menggunakan int sebagai tipe data untuk true atau false.",
      "Menggunakan double untuk menyimpan satu karakter tanpa konversi."
    ],
    "answer": 1,
    "explanation": "135 dibagi 60 menghasilkan 2 jam penuh, sedangkan 135 % 60 menghasilkan sisa 15 menit. Jadi hasilnya 2 jam 15 menit."
  },
  {
    "id": "io17",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "Program menghitung rata-rata tiga nilai. Potongan kode yang paling tepat adalah ....",
    "options": [
      "double rata = (n1 + n2 + n3) / 3.0;",
      "int rata = n1 + n2 + n3 * 3;",
      "double rata = n1 + n2 + n3 / 3;",
      "double rata = (n1 * n2 * n3) / 3.0;",
      "Menulis cin >> nilai di dalam tanda petik agar input dibaca.",
      "Menggunakan int sebagai tipe data untuk true atau false.",
      "Menggunakan double untuk menyimpan satu karakter tanpa konversi.",
      "Menukar urutan parameter menjadi getline(nama, cin)."
    ],
    "answer": 0,
    "explanation": "Jumlah ketiga nilai harus dikelompokkan dengan tanda kurung dan dibagi 3.0 agar hasil pembagian dapat memiliki pecahan."
  },
  {
    "id": "io18",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "Perhatikan program:\nint a = 9, b = 12;\nint terbesar = a;\nif (b > terbesar) {\n  terbesar = b;\n}\ncout << terbesar;\nApa hasilnya?",
    "options": [
      "9",
      "12",
      "21",
      "0",
      "Menggunakan int sebagai tipe data untuk true atau false.",
      "Menggunakan double untuk menyimpan satu karakter tanpa konversi.",
      "Menukar urutan parameter menjadi getline(nama, cin).",
      "Menggunakan operator << pada cin."
    ],
    "answer": 1,
    "explanation": "Nilai b yaitu 12 lebih besar daripada 9, sehingga variabel terbesar diperbarui menjadi 12."
  },
  {
    "id": "io19",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "Perhatikan kode:\nint total = 0;\nint jumlah = 3;\ndouble rata = total / jumlah;\nJika total kemudian bernilai 10, mengapa hasil pembagian dapat menjadi 3.0, bukan 3.333...?",
    "options": [
      "Karena kedua operand pada ekspresi total / jumlah bertipe int, sehingga pembagian integer dilakukan lebih dahulu",
      "Karena double tidak dapat menyimpan pecahan",
      "Karena operator / selalu membulatkan ke atas",
      "Karena variabel total otomatis menjadi string",
      "Menggunakan double untuk menyimpan satu karakter tanpa konversi.",
      "Menukar urutan parameter menjadi getline(nama, cin).",
      "Menggunakan operator << pada cin.",
      "Menyimpan input angka ke variabel bertipe char."
    ],
    "answer": 0,
    "explanation": "Tipe hasil pembagian ditentukan oleh tipe operand. Pembagian int dengan int membuang bagian pecahan sebelum hasil disimpan ke double."
  },
  {
    "id": "io20",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "Pengguna memasukkan nilai 6 dan 9. Apa keluaran kode berikut?\nint a, b;\ncin >> a >> b;\ncout << \"Jumlah=\" << a + b << \", Kali=\" << a * b;",
    "options": [
      "Jumlah=15, Kali=54",
      "Jumlah=69, Kali=15",
      "Jumlah=15 Kali=54",
      "Jumlah=54, Kali=15",
      "Menukar urutan parameter menjadi getline(nama, cin).",
      "Menggunakan operator << pada cin.",
      "Menyimpan input angka ke variabel bertipe char.",
      "Menggunakan return untuk menerima input."
    ],
    "answer": 0,
    "explanation": "a + b menghasilkan 15 dan a * b menghasilkan 54. Teks tanda baca ditampilkan sesuai perintah cout."
  },
  {
    "id": "op01",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "mudah",
    "question": "Apa hasil ekspresi C++ berikut?\nint hasil = 2 + 3 * 4;",
    "options": [
      "20",
      "14",
      "24",
      "9",
      "Menggunakan = untuk membandingkan dua nilai.",
      "Menggunakan == untuk memberikan nilai baru ke variabel.",
      "Operator && berarti salah satu kondisi harus benar.",
      "Operator || berarti semua kondisi harus benar."
    ],
    "answer": 1,
    "explanation": "Perkalian dikerjakan lebih dahulu: 3 * 4 = 12, lalu ditambah 2 sehingga hasilnya 14."
  },
  {
    "id": "op02",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "mudah",
    "question": "Apa hasil dari ekspresi 17 % 5?",
    "options": [
      "2",
      "3",
      "5",
      "12",
      "Menggunakan == untuk memberikan nilai baru ke variabel.",
      "Operator && berarti salah satu kondisi harus benar.",
      "Operator || berarti semua kondisi harus benar.",
      "Operator ! tidak mengubah nilai boolean."
    ],
    "answer": 0,
    "explanation": "Operator % menghasilkan sisa pembagian. Sisa 17 dibagi 5 adalah 2."
  },
  {
    "id": "op03",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "mudah",
    "question": "Apa hasil ekspresi 10 >= 10?",
    "options": [
      "false",
      "10",
      "true",
      "Error",
      "Operator && berarti salah satu kondisi harus benar.",
      "Operator || berarti semua kondisi harus benar.",
      "Operator ! tidak mengubah nilai boolean.",
      "Operator % menghasilkan hasil pembagian desimal."
    ],
    "answer": 2,
    "explanation": "Operator >= berarti lebih besar atau sama dengan. Karena 10 sama dengan 10, hasilnya true."
  },
  {
    "id": "op04",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "mudah",
    "question": "Perintah yang tepat untuk menampilkan Lulus ketika nilai minimal 75 adalah ....",
    "options": [
      "if (nilai >= 75) cout << \"Lulus\";",
      "if nilai >= 75 cout << \"Lulus\";",
      "if (nilai = 75) cout << \"Lulus\";",
      "for (nilai >= 75) cout << \"Lulus\";",
      "Operator || berarti semua kondisi harus benar.",
      "Operator ! tidak mengubah nilai boolean.",
      "Operator % menghasilkan hasil pembagian desimal.",
      "Operator * digunakan untuk mendapatkan sisa pembagian."
    ],
    "answer": 0,
    "explanation": "Kondisi if ditulis di dalam tanda kurung. Operator >= memeriksa apakah nilai minimal 75."
  },
  {
    "id": "op05",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "mudah",
    "question": "Pada struktur if-else, kapan blok else dijalankan?",
    "options": [
      "Ketika kondisi if bernilai false",
      "Ketika kondisi if bernilai true",
      "Setiap kali program dikompilasi",
      "Sebelum kondisi if diperiksa",
      "Operator ! tidak mengubah nilai boolean.",
      "Operator % menghasilkan hasil pembagian desimal.",
      "Operator * digunakan untuk mendapatkan sisa pembagian.",
      "Menggunakan || ketika kedua syarat harus terpenuhi."
    ],
    "answer": 0,
    "explanation": "Blok else menjadi jalur alternatif ketika kondisi pada if tidak terpenuhi."
  },
  {
    "id": "op06",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "medium",
    "question": "Perhatikan kode:\nint nilai = 80;\nif (nilai >= 75 && nilai <= 100) cout << \"Lulus\";\nApa yang ditampilkan?",
    "options": [
      "Lulus",
      "Tidak Lulus",
      "80",
      "Tidak ada keluaran",
      "Operator % menghasilkan hasil pembagian desimal.",
      "Operator * digunakan untuk mendapatkan sisa pembagian.",
      "Menggunakan || ketika kedua syarat harus terpenuhi.",
      "Menggunakan && ketika cukup salah satu syarat terpenuhi."
    ],
    "answer": 0,
    "explanation": "Kedua kondisi bernilai true: 80 minimal 75 dan tidak lebih dari 100. Operator && memerlukan kedua kondisi benar."
  },
  {
    "id": "op07",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "medium",
    "question": "Perhatikan kode:\nint umur = 12;\nif (umur < 13 || umur > 17) cout << \"Di luar rentang\";\nApa hasilnya?",
    "options": [
      "Di luar rentang",
      "Di dalam rentang",
      "12",
      "Tidak ada keluaran",
      "Operator * digunakan untuk mendapatkan sisa pembagian.",
      "Menggunakan || ketika kedua syarat harus terpenuhi.",
      "Menggunakan && ketika cukup salah satu syarat terpenuhi.",
      "Menempatkan titik koma setelah if agar baris berikutnya menjadi isi if."
    ],
    "answer": 0,
    "explanation": "Umur 12 memenuhi kondisi umur < 13. Operator || cukup membutuhkan salah satu kondisi true."
  },
  {
    "id": "op08",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "medium",
    "question": "Apa hasil kondisi !(5 > 3)?",
    "options": [
      "true",
      "false",
      "5",
      "Error",
      "Menggunakan || ketika kedua syarat harus terpenuhi.",
      "Menggunakan && ketika cukup salah satu syarat terpenuhi.",
      "Menempatkan titik koma setelah if agar baris berikutnya menjadi isi if.",
      "Memeriksa nilai >= 75 sebelum nilai >= 90 saat kategori tertinggi harus diuji lebih dahulu."
    ],
    "answer": 1,
    "explanation": "5 > 3 bernilai true. Operator ! membalik nilai logika menjadi false."
  },
  {
    "id": "op09",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "medium",
    "question": "Sebuah program menerima nilai dari 60 sampai 100, termasuk 60 dan 100. Kondisi yang benar adalah ....",
    "options": [
      "nilai >= 60 && nilai <= 100",
      "nilai > 60 || nilai < 100",
      "nilai >= 60 || nilai <= 100",
      "nilai == 60 && nilai == 100",
      "Menggunakan && ketika cukup salah satu syarat terpenuhi.",
      "Menempatkan titik koma setelah if agar baris berikutnya menjadi isi if.",
      "Memeriksa nilai >= 75 sebelum nilai >= 90 saat kategori tertinggi harus diuji lebih dahulu.",
      "break pada switch digunakan untuk melanjutkan ke case berikutnya."
    ],
    "answer": 0,
    "explanation": "Rentang inklusif memerlukan dua kondisi sekaligus: nilai minimal 60 dan maksimal 100."
  },
  {
    "id": "op10",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "medium",
    "question": "Perhatikan kode kategori nilai berikut. Urutan kondisi yang paling tepat agar kategori tertinggi diperiksa lebih dahulu adalah ....",
    "options": [
      "if (nilai >= 90) A; else if (nilai >= 80) B; else if (nilai >= 70) C; else D;",
      "if (nilai >= 70) C; else if (nilai >= 80) B; else if (nilai >= 90) A; else D;",
      "if (nilai < 90) A; else if (nilai < 80) B; else D;",
      "if (nilai == 90) A; else if (nilai == 80) B; else if (nilai == 70) C;",
      "Menempatkan titik koma setelah if agar baris berikutnya menjadi isi if.",
      "Memeriksa nilai >= 75 sebelum nilai >= 90 saat kategori tertinggi harus diuji lebih dahulu.",
      "break pada switch digunakan untuk melanjutkan ke case berikutnya.",
      "default selalu dijalankan meskipun sebuah case sudah cocok."
    ],
    "answer": 0,
    "explanation": "Pemeriksaan dari batas tertinggi ke terendah mencegah nilai kategori tinggi tertangkap lebih dahulu oleh kondisi yang terlalu umum."
  },
  {
    "id": "op11",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "medium",
    "question": "Perhatikan kode:\nint menu = 2;\nswitch (menu) {\n  case 1: cout << \"Tambah\"; break;\n  case 2: cout << \"Hapus\"; break;\n  default: cout << \"Tidak ada\";\n}\nApa keluarannya?",
    "options": [
      "Tambah",
      "Hapus",
      "Tidak ada",
      "HapusTidak ada",
      "Memeriksa nilai >= 75 sebelum nilai >= 90 saat kategori tertinggi harus diuji lebih dahulu.",
      "break pada switch digunakan untuk melanjutkan ke case berikutnya.",
      "default selalu dijalankan meskipun sebuah case sudah cocok.",
      "switch tidak dapat menggunakan nilai bertipe char."
    ],
    "answer": 1,
    "explanation": "Nilai menu adalah 2, sehingga case 2 dijalankan dan break menghentikan switch."
  },
  {
    "id": "op12",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "medium",
    "question": "Perhatikan kode:\nint x = 1;\nswitch (x) {\n  case 1: cout << \"A\";\n  case 2: cout << \"B\"; break;\n  default: cout << \"C\";\n}\nApa keluaran program?",
    "options": [
      "A",
      "B",
      "AB",
      "ABC",
      "break pada switch digunakan untuk melanjutkan ke case berikutnya.",
      "default selalu dijalankan meskipun sebuah case sudah cocok.",
      "switch tidak dapat menggunakan nilai bertipe char.",
      "case 1..5: merupakan bentuk rentang case standar pada C++."
    ],
    "answer": 2,
    "explanation": "Tidak ada break setelah case 1, sehingga eksekusi berlanjut ke case 2. Hasilnya AB."
  },
  {
    "id": "op13",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "medium",
    "question": "Program seharusnya menampilkan Benar ketika angka sama dengan 10. Baris yang tepat adalah ....",
    "options": [
      "if (angka == 10) cout << \"Benar\";",
      "if (angka = 10) cout << \"Benar\";",
      "if (angka := 10) cout << \"Benar\";",
      "if (angka != 10) cout << \"Benar\";",
      "default selalu dijalankan meskipun sebuah case sudah cocok.",
      "switch tidak dapat menggunakan nilai bertipe char.",
      "case 1..5: merupakan bentuk rentang case standar pada C++.",
      "Operator != berarti kedua nilai sama."
    ],
    "answer": 0,
    "explanation": "Operator == membandingkan dua nilai. Operator = justru memberikan nilai ke variabel."
  },
  {
    "id": "op14",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "medium",
    "question": "Perhatikan kode:\nint nilai = 85;\nbool hadir = true;\nif (hadir) {\n  if (nilai >= 75) cout << \"Lulus\";\n  else cout << \"Remedial\";\n} else {\n  cout << \"Tidak hadir\";\n}\nApa hasilnya?",
    "options": [
      "Lulus",
      "Remedial",
      "Tidak hadir",
      "Tidak ada keluaran",
      "switch tidak dapat menggunakan nilai bertipe char.",
      "case 1..5: merupakan bentuk rentang case standar pada C++.",
      "Operator != berarti kedua nilai sama.",
      "Operator <= berarti lebih besar atau sama dengan."
    ],
    "answer": 0,
    "explanation": "Siswa hadir dan nilainya 85, sehingga kondisi nilai >= 75 benar dan program menampilkan Lulus."
  },
  {
    "id": "op15",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "medium",
    "question": "Kondisi untuk memeriksa bahwa angka positif sekaligus ganjil adalah ....",
    "options": [
      "angka > 0 && angka % 2 != 0",
      "angka > 0 || angka % 2 == 0",
      "angka < 0 && angka % 2 == 0",
      "angka == 0 && angka % 2 != 0",
      "case 1..5: merupakan bentuk rentang case standar pada C++.",
      "Operator != berarti kedua nilai sama.",
      "Operator <= berarti lebih besar atau sama dengan.",
      "Operator >= berarti lebih kecil atau sama dengan."
    ],
    "answer": 0,
    "explanation": "Angka harus lebih besar dari nol dan sisa pembagiannya dengan 2 tidak sama dengan nol."
  },
  {
    "id": "op16",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "Perhatikan kode:\nint a = 4;\nint b = 7;\nif (a < b)\n  if (b > 5) cout << \"X\";\n  else cout << \"Y\";\nApa hasilnya?",
    "options": [
      "X",
      "Y",
      "XY",
      "Tidak ada keluaran",
      "Operator != berarti kedua nilai sama.",
      "Operator <= berarti lebih besar atau sama dengan.",
      "Operator >= berarti lebih kecil atau sama dengan.",
      "! mengubah false menjadi false."
    ],
    "answer": 0,
    "explanation": "Kondisi a < b benar, kemudian b > 5 juga benar, sehingga X ditampilkan. else berpasangan dengan if terdekat."
  },
  {
    "id": "op17",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "Kode berikut ingin memberi kategori: nilai >= 90 adalah A, nilai >= 75 adalah B, selain itu C.\nif (nilai >= 75) cout << \"B\";\nelse if (nilai >= 90) cout << \"A\";\nelse cout << \"C\";\nApa masalah logikanya?",
    "options": [
      "Nilai 90 atau lebih sudah memenuhi kondisi pertama sehingga tidak pernah mencapai kategori A",
      "Operator cout tidak dapat menampilkan huruf",
      "if tidak boleh memakai operator >= ",
      "Kode akan selalu masuk kategori C",
      "Operator <= berarti lebih besar atau sama dengan.",
      "Operator >= berarti lebih kecil atau sama dengan.",
      "! mengubah false menjadi false.",
      "Membandingkan dua nilai menggunakan satu operand saja."
    ],
    "answer": 0,
    "explanation": "Kondisi >= 75 diperiksa terlebih dahulu dan menangkap juga nilai >= 90. Kondisi A harus diperiksa sebelum B."
  },
  {
    "id": "op18",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "Perhatikan kode:\nint nilai = 50;\nif (nilai >= 75);\n  cout << \"Lulus\";\nApa yang sebenarnya terjadi?",
    "options": [
      "Baris cout tetap dijalankan karena titik koma mengakhiri pernyataan if yang kosong",
      "Program tidak dapat dikompilasi karena cout selalu salah",
      "Baris cout hanya dijalankan jika nilai kurang dari 75",
      "Program mengulang if sampai nilai berubah",
      "Operator >= berarti lebih kecil atau sama dengan.",
      "! mengubah false menjadi false.",
      "Membandingkan dua nilai menggunakan satu operand saja.",
      "Operator + digunakan untuk membandingkan kesamaan."
    ],
    "answer": 0,
    "explanation": "Titik koma setelah kondisi if membentuk badan if yang kosong. Baris cout berikutnya berjalan tanpa bergantung pada kondisi."
  },
  {
    "id": "op19",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "Sebuah program menampilkan Bonus jika belanja minimal 100000 dan anggota adalah true. Kondisi yang tepat adalah ....",
    "options": [
      "belanja >= 100000 && anggota == true",
      "belanja >= 100000 || anggota == true",
      "belanja < 100000 && anggota == false",
      "belanja == 100000 && anggota == false",
      "! mengubah false menjadi false.",
      "Membandingkan dua nilai menggunakan satu operand saja.",
      "Operator + digunakan untuk membandingkan kesamaan.",
      "Menggunakan tanda & tunggal untuk operator OR."
    ],
    "answer": 0,
    "explanation": "Kedua syarat harus terpenuhi, sehingga digunakan operator &&."
  },
  {
    "id": "op20",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "Perhatikan kode:\nchar pilihan = 'Z';\nswitch (pilihan) {\n  case 'A': cout << \"Apel\"; break;\n  case 'B': cout << \"Buku\"; break;\n  default: cout << \"Pilihan tidak tersedia\";\n}\nApa keluaran program?",
    "options": [
      "Apel",
      "Buku",
      "Pilihan tidak tersedia",
      "Tidak ada keluaran",
      "Membandingkan dua nilai menggunakan satu operand saja.",
      "Operator + digunakan untuk membandingkan kesamaan.",
      "Menggunakan tanda & tunggal untuk operator OR.",
      "Operator || bernilai true hanya jika kedua kondisi true."
    ],
    "answer": 2,
    "explanation": "Tidak ada case yang cocok dengan Z, sehingga bagian default dijalankan."
  },
  {
    "id": "lp01",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "mudah",
    "question": "Apa keluaran kode berikut?\nfor (int i = 1; i <= 5; i++) cout << i << \" \";",
    "options": [
      "1 2 3 4 5",
      "0 1 2 3 4",
      "1 2 3 4",
      "5 4 3 2 1",
      "continue menghentikan seluruh perulangan.",
      "break hanya melewati iterasi saat ini.",
      "while selalu menjalankan blok minimal satu kali.",
      "do-while memeriksa kondisi sebelum blok dijalankan."
    ],
    "answer": 0,
    "explanation": "Perulangan dimulai dari 1 dan terus berjalan selama i <= 5."
  },
  {
    "id": "lp02",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "mudah",
    "question": "Perhatikan kode:\nint i = 1;\nwhile (i <= 3) {\n  cout << i;\n  i++;\n}\nApa hasilnya?",
    "options": [
      "123",
      "012",
      "1234",
      "333",
      "break hanya melewati iterasi saat ini.",
      "while selalu menjalankan blok minimal satu kali.",
      "do-while memeriksa kondisi sebelum blok dijalankan.",
      "i++ mengurangi nilai penghitung satu angka."
    ],
    "answer": 0,
    "explanation": "Nilai i yang ditampilkan adalah 1, 2, dan 3. Setelah i menjadi 4, kondisi false."
  },
  {
    "id": "lp03",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "mudah",
    "question": "Jika kondisi awal false, berapa kali blok do-while tetap dijalankan?",
    "options": [
      "0 kali",
      "1 kali",
      "2 kali",
      "Tidak terbatas",
      "while selalu menjalankan blok minimal satu kali.",
      "do-while memeriksa kondisi sebelum blok dijalankan.",
      "i++ mengurangi nilai penghitung satu angka.",
      "i-- menambah nilai penghitung satu angka."
    ],
    "answer": 1,
    "explanation": "Blok do dijalankan terlebih dahulu, baru kondisi diperiksa. Karena itu minimal satu kali."
  },
  {
    "id": "lp04",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "mudah",
    "question": "Apa hasil akhir variabel total?\nint total = 0;\nfor (int i = 1; i <= 4; i++) total += i;",
    "options": [
      "4",
      "6",
      "10",
      "15",
      "do-while memeriksa kondisi sebelum blok dijalankan.",
      "i++ mengurangi nilai penghitung satu angka.",
      "i-- menambah nilai penghitung satu angka.",
      "for tidak membutuhkan kondisi perulangan."
    ],
    "answer": 2,
    "explanation": "total menjumlahkan 1 + 2 + 3 + 4 sehingga hasil akhirnya 10."
  },
  {
    "id": "lp05",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "mudah",
    "question": "Berapa kali perintah cout dijalankan?\nfor (int i = 0; i < 10; i += 2) cout << i;",
    "options": [
      "4 kali",
      "5 kali",
      "9 kali",
      "10 kali",
      "i++ mengurangi nilai penghitung satu angka.",
      "i-- menambah nilai penghitung satu angka.",
      "for tidak membutuhkan kondisi perulangan.",
      "Variabel kontrol tidak perlu diperbarui selama kondisi masih true."
    ],
    "answer": 1,
    "explanation": "Nilai i adalah 0, 2, 4, 6, dan 8. Jadi cout dijalankan lima kali."
  },
  {
    "id": "lp06",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "medium",
    "question": "Apa keluaran kode berikut?\nfor (int i = 3; i >= 1; i--) cout << i;",
    "options": [
      "123",
      "321",
      "012",
      "333",
      "i-- menambah nilai penghitung satu angka.",
      "for tidak membutuhkan kondisi perulangan.",
      "Variabel kontrol tidak perlu diperbarui selama kondisi masih true.",
      "Kondisi while diperiksa setelah blok selesai."
    ],
    "answer": 1,
    "explanation": "Perulangan dimulai dari 3 dan dikurangi satu sampai 1, sehingga tampil 321."
  },
  {
    "id": "lp07",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "medium",
    "question": "Perhatikan kode:\nint x = 2;\nwhile (x < 8) {\n  cout << x << \" \";\n  x += 2;\n}\nApa hasilnya?",
    "options": [
      "2 4 6",
      "2 4 6 8",
      "4 6 8",
      "2 3 4 5 6 7",
      "for tidak membutuhkan kondisi perulangan.",
      "Variabel kontrol tidak perlu diperbarui selama kondisi masih true.",
      "Kondisi while diperiksa setelah blok selesai.",
      "do-while tidak pernah berjalan jika kondisi awal false."
    ],
    "answer": 0,
    "explanation": "x bernilai 2, 4, dan 6 saat kondisi x < 8 masih benar. Ketika menjadi 8, perulangan berhenti."
  },
  {
    "id": "lp08",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "medium",
    "question": "Kode yang tepat untuk menjumlahkan semua bilangan genap dari 2 sampai 10 adalah ....",
    "options": [
      "int total = 0; for (int i = 2; i <= 10; i += 2) total += i;",
      "int total = 0; for (int i = 2; i < 10; i++) total += i;",
      "int total = 0; for (int i = 1; i <= 10; i += 2) total += i;",
      "int total = 2; for (int i = 2; i <= 10; i += 2) total = i;",
      "Variabel kontrol tidak perlu diperbarui selama kondisi masih true.",
      "Kondisi while diperiksa setelah blok selesai.",
      "do-while tidak pernah berjalan jika kondisi awal false.",
      "break sama dengan continue."
    ],
    "answer": 0,
    "explanation": "Perulangan dimulai dari 2, bertambah 2, dan berhenti setelah 10. Setiap nilai ditambahkan ke total."
  },
  {
    "id": "lp09",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "medium",
    "question": "Berapa banyak tanda * yang ditampilkan?\nfor (int i = 1; i <= 3; i++) {\n  for (int j = 1; j <= 2; j++) cout << \"*\";\n}",
    "options": [
      "2",
      "3",
      "5",
      "6",
      "Kondisi while diperiksa setelah blok selesai.",
      "do-while tidak pernah berjalan jika kondisi awal false.",
      "break sama dengan continue.",
      "continue sama dengan return 0."
    ],
    "answer": 3,
    "explanation": "Perulangan luar berjalan tiga kali. Setiap putaran menjalankan perulangan dalam dua kali, sehingga total 3 × 2 = 6."
  },
  {
    "id": "lp10",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "medium",
    "question": "Apa fungsi break pada kode perulangan?",
    "options": [
      "Menghentikan perulangan saat itu juga",
      "Melewati satu putaran saja",
      "Menambah nilai penghitung",
      "Mengulang program dari awal",
      "do-while tidak pernah berjalan jika kondisi awal false.",
      "break sama dengan continue.",
      "continue sama dengan return 0.",
      "Loop bersarang selalu membuat perulangan dalam berjalan satu kali."
    ],
    "answer": 0,
    "explanation": "break menghentikan perulangan yang sedang berjalan."
  },
  {
    "id": "lp11",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "medium",
    "question": "Apa keluaran kode berikut?\nfor (int i = 1; i <= 4; i++) {\n  if (i == 2) continue;\n  cout << i;\n}",
    "options": [
      "1234",
      "234",
      "134",
      "12",
      "break sama dengan continue.",
      "continue sama dengan return 0.",
      "Loop bersarang selalu membuat perulangan dalam berjalan satu kali.",
      "Perulangan for selalu berjalan tepat sepuluh kali."
    ],
    "answer": 2,
    "explanation": "Ketika i bernilai 2, continue melewati cout. Nilai 1, 3, dan 4 tetap ditampilkan."
  },
  {
    "id": "lp12",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "medium",
    "question": "Perhatikan kode:\nint i = 1;\nwhile (i <= 5) {\n  cout << i;\n}\nMengapa perulangan tidak berhenti secara normal?",
    "options": [
      "Nilai i tidak pernah bertambah sehingga kondisi i <= 5 selalu benar",
      "while hanya boleh memakai string",
      "cout menghentikan perulangan",
      "Angka 5 tidak dapat digunakan pada kondisi",
      "continue sama dengan return 0.",
      "Loop bersarang selalu membuat perulangan dalam berjalan satu kali.",
      "Perulangan for selalu berjalan tepat sepuluh kali.",
      "i += 2 berarti nilai i dikurangi dua."
    ],
    "answer": 0,
    "explanation": "Variabel penghitung i tidak berubah di dalam loop. Tambahkan i++ agar kondisi akhirnya menjadi false."
  },
  {
    "id": "lp13",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "medium",
    "question": "Kamu ingin menampilkan angka 1 sampai 10. Apa kesalahan pada kode berikut?\nfor (int i = 1; i < 10; i++) cout << i << \" \";",
    "options": [
      "Kondisi i < 10 membuat angka 10 tidak ikut ditampilkan",
      "Variabel i harus bertipe string",
      "Operator ++ tidak boleh di for",
      "cout tidak dapat berada di dalam for",
      "Loop bersarang selalu membuat perulangan dalam berjalan satu kali.",
      "Perulangan for selalu berjalan tepat sepuluh kali.",
      "i += 2 berarti nilai i dikurangi dua.",
      "Kondisi i < 5 mencakup nilai i sama dengan 5."
    ],
    "answer": 0,
    "explanation": "Untuk memasukkan 10, gunakan kondisi i <= 10."
  },
  {
    "id": "lp14",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "medium",
    "question": "Apa keluaran kode berikut?\nfor (int i = 1; i <= 3; i++) {\n  i++;\n  cout << i << \" \";\n}",
    "options": [
      "1 2 3",
      "2 4",
      "2 3 4",
      "1 3",
      "Perulangan for selalu berjalan tepat sepuluh kali.",
      "i += 2 berarti nilai i dikurangi dua.",
      "Kondisi i < 5 mencakup nilai i sama dengan 5.",
      "Perintah cout di luar blok loop ikut diulang."
    ],
    "answer": 1,
    "explanation": "Di dalam blok i bertambah satu sebelum dicetak. Setelah itu bagian perubahan for menambah satu lagi, sehingga yang dicetak 2 dan 4."
  },
  {
    "id": "lp15",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "medium",
    "question": "Perhatikan kode:\nint i = 1;\ndo {\n  cout << i;\n  i++;\n} while (i <= 3);\nApa hasilnya?",
    "options": [
      "123",
      "012",
      "1234",
      "234",
      "i += 2 berarti nilai i dikurangi dua.",
      "Kondisi i < 5 mencakup nilai i sama dengan 5.",
      "Perintah cout di luar blok loop ikut diulang.",
      "Titik koma setelah for selalu menjadi tanda pembuka blok berikutnya."
    ],
    "answer": 0,
    "explanation": "Blok dijalankan untuk i = 1, 2, dan 3. Setelah menjadi 4, kondisi false."
  },
  {
    "id": "lp16",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "Apa hasil akhir variabel total?\nint total = 0;\nfor (int i = 1; i <= 3; i++) {\n  total += i * i;\n}\ncout << total;",
    "options": [
      "6",
      "9",
      "14",
      "36",
      "Kondisi i < 5 mencakup nilai i sama dengan 5.",
      "Perintah cout di luar blok loop ikut diulang.",
      "Titik koma setelah for selalu menjadi tanda pembuka blok berikutnya.",
      "while (false) tetap menjalankan blok satu kali."
    ],
    "answer": 2,
    "explanation": "Program menjumlahkan kuadrat 1, 2, dan 3: 1 + 4 + 9 = 14."
  },
  {
    "id": "lp17",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "Apa keluaran program berikut?\nint hasil = 1;\nfor (int i = 1; i <= 5; i++) hasil *= i;\ncout << hasil;",
    "options": [
      "15",
      "20",
      "100",
      "120",
      "Perintah cout di luar blok loop ikut diulang.",
      "Titik koma setelah for selalu menjadi tanda pembuka blok berikutnya.",
      "while (false) tetap menjalankan blok satu kali.",
      "for (int i = 1; i <= 3; i--) selalu berhenti normal."
    ],
    "answer": 3,
    "explanation": "hasil dikalikan berturut-turut dengan 1, 2, 3, 4, dan 5. Hasilnya 5 faktorial, yaitu 120."
  },
  {
    "id": "lp18",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "Berapa baris yang dihasilkan kode berikut?\nfor (int i = 1; i <= 4; i++) {\n  for (int j = 1; j <= 3; j++) cout << \"*\";\n  cout << endl;\n}",
    "options": [
      "3 baris",
      "4 baris",
      "7 baris",
      "12 baris",
      "Titik koma setelah for selalu menjadi tanda pembuka blok berikutnya.",
      "while (false) tetap menjalankan blok satu kali.",
      "for (int i = 1; i <= 3; i--) selalu berhenti normal.",
      "Perubahan variabel kontrol tidak memengaruhi jumlah iterasi."
    ],
    "answer": 1,
    "explanation": "Setiap satu putaran loop luar mencetak satu baris. Karena loop luar berjalan empat kali, ada empat baris."
  },
  {
    "id": "lp19",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "Perhatikan kode:\nfor (int i = 1; i <= 3; i++);\n{\n  cout << \"A\";\n}\nApa yang terjadi?",
    "options": [
      "Perintah cout dijalankan satu kali karena titik koma mengakhiri for dengan badan kosong",
      "Perintah cout dijalankan tiga kali",
      "Program tidak dapat dikompilasi karena for tidak boleh memakai titik koma",
      "Perintah cout tidak pernah dijalankan",
      "while (false) tetap menjalankan blok satu kali.",
      "for (int i = 1; i <= 3; i--) selalu berhenti normal.",
      "Perubahan variabel kontrol tidak memengaruhi jumlah iterasi.",
      "Loop dalam selalu berjalan setelah loop luar selesai."
    ],
    "answer": 0,
    "explanation": "Titik koma langsung setelah for menjadi badan loop yang kosong. Blok setelahnya berdiri sendiri dan dijalankan satu kali."
  },
  {
    "id": "lp20",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "Kamu ingin mencetak angka 5, 4, 3, 2, 1. Perulangan while yang benar adalah ....",
    "options": [
      "int i = 5; while (i >= 1) { cout << i; i--; }",
      "int i = 1; while (i <= 5) { cout << i; i--; }",
      "int i = 5; while (i <= 1) { cout << i; i--; }",
      "int i = 5; while (i >= 1) { cout << i; i++; }",
      "for (int i = 1; i <= 3; i--) selalu berhenti normal.",
      "Perubahan variabel kontrol tidak memengaruhi jumlah iterasi.",
      "Loop dalam selalu berjalan setelah loop luar selesai.",
      "endl menghentikan perulangan."
    ],
    "answer": 0,
    "explanation": "Penghitung dimulai dari 5, kondisi menjaga agar nilai minimal 1, dan i-- mengurangi nilai setiap putaran."
  },
  {
    "id": "db01",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "mudah",
    "question": "Program berikut mengalami error:\nint nilai = 90\ncout << nilai;\nApa perbaikan paling tepat?",
    "options": [
      "Menambahkan titik koma setelah 90",
      "Mengganti cout menjadi cin",
      "Menghapus variabel nilai",
      "Menambahkan tanda // di depan cout",
      "Menghapus semua titik koma dari program.",
      "Mengganti seluruh operator pembanding dengan operator assignment.",
      "Memindahkan semua deklarasi variabel ke luar main tanpa alasan.",
      "Menghapus seluruh kurung kurawal agar blok otomatis tertutup."
    ],
    "answer": 0,
    "explanation": "Deklarasi int nilai = 90 harus diakhiri dengan titik koma."
  },
  {
    "id": "db02",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "mudah",
    "question": "Perhatikan kode:\nint jumlah = 5;\ncout << jmlah;\nMengapa compiler melaporkan nama yang tidak dikenal?",
    "options": [
      "Karena variabel ditulis jmlah, padahal dideklarasikan sebagai jumlah",
      "Karena cout hanya untuk string",
      "Karena angka 5 tidak boleh disimpan",
      "Karena variabel harus selalu bernama angka",
      "Mengganti seluruh operator pembanding dengan operator assignment.",
      "Memindahkan semua deklarasi variabel ke luar main tanpa alasan.",
      "Menghapus seluruh kurung kurawal agar blok otomatis tertutup.",
      "Menambahkan titik koma setelah setiap if tanpa memeriksa strukturnya."
    ],
    "answer": 0,
    "explanation": "Nama identifier harus konsisten. jmlah berbeda dari jumlah."
  },
  {
    "id": "db03",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "mudah",
    "question": "Program memakai cout tetapi tidak memiliki deklarasi header. Baris yang perlu ditambahkan di bagian atas adalah ....",
    "options": [
      "#include <iostream>",
      "#include <picture>",
      "#include <keyboard>",
      "#include <website>",
      "Memindahkan semua deklarasi variabel ke luar main tanpa alasan.",
      "Menghapus seluruh kurung kurawal agar blok otomatis tertutup.",
      "Menambahkan titik koma setelah setiap if tanpa memeriksa strukturnya.",
      "Mengganti semua cin menjadi cout pada setiap input."
    ],
    "answer": 0,
    "explanation": "Header iostream menyediakan fasilitas input dan output seperti cin dan cout."
  },
  {
    "id": "db04",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "mudah",
    "question": "Program tidak menggunakan using namespace std;. Manakah perbaikan untuk baris cout << \"Halo\";?",
    "options": [
      "std::cout << \"Halo\";",
      "cout::std << \"Halo\";",
      "iostream::cout >> \"Halo\";",
      "system cout \"Halo\";",
      "Menghapus seluruh kurung kurawal agar blok otomatis tertutup.",
      "Menambahkan titik koma setelah setiap if tanpa memeriksa strukturnya.",
      "Mengganti semua cin menjadi cout pada setiap input.",
      "Mengubah semua nama variabel menjadi huruf besar tanpa memperbarui penggunaannya."
    ],
    "answer": 0,
    "explanation": "Tanpa using namespace std, tulis cout dengan namespace lengkap std::cout."
  },
  {
    "id": "db05",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "mudah",
    "question": "Perhatikan kode:\nint angka;\ncin << angka;\nApa perbaikan yang benar untuk menerima input ke angka?",
    "options": [
      "cin >> angka;",
      "cin == angka;",
      "cout >> angka;",
      "cout << angka;",
      "Menambahkan titik koma setelah setiap if tanpa memeriksa strukturnya.",
      "Mengganti semua cin menjadi cout pada setiap input.",
      "Mengubah semua nama variabel menjadi huruf besar tanpa memperbarui penggunaannya.",
      "Menghapus pembaruan variabel penghitung dari while."
    ],
    "answer": 0,
    "explanation": "Operator >> digunakan bersama cin untuk membaca nilai dari input."
  },
  {
    "id": "db06",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "medium",
    "question": "Kode ini seharusnya menampilkan Lulus jika nilai sama dengan 75.\nif (nilai = 75) cout << \"Lulus\";\nApa perbaikan logikanya?",
    "options": [
      "Mengganti = menjadi == pada kondisi if",
      "Mengganti if menjadi for",
      "Mengganti cout menjadi cin",
      "Menghapus variabel nilai",
      "Mengganti semua cin menjadi cout pada setiap input.",
      "Mengubah semua nama variabel menjadi huruf besar tanpa memperbarui penggunaannya.",
      "Menghapus pembaruan variabel penghitung dari while.",
      "Mengganti && dengan || saat kedua syarat harus terpenuhi."
    ],
    "answer": 0,
    "explanation": "Tanda = melakukan assignment. Untuk membandingkan nilai, gunakan ==."
  },
  {
    "id": "db07",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "medium",
    "question": "Program ingin menghitung jumlah dua angka, tetapi hasil selalu berisi angka kedua saja.\nint total = 0;\ntotal = angka1;\ntotal = angka2;\nApa perbaikan agar keduanya dijumlahkan?",
    "options": [
      "total = angka1 + angka2;",
      "total = angka1 * angka2;",
      "total = angka1 - angka2;",
      "total == angka1 + angka2;",
      "Mengubah semua nama variabel menjadi huruf besar tanpa memperbarui penggunaannya.",
      "Menghapus pembaruan variabel penghitung dari while.",
      "Mengganti && dengan || saat kedua syarat harus terpenuhi.",
      "Membalik kondisi if tanpa menyesuaikan isi else."
    ],
    "answer": 0,
    "explanation": "Pernyataan total = angka2 menimpa nilai sebelumnya. Gunakan penjumlahan kedua variabel dalam satu ekspresi."
  },
  {
    "id": "db08",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "medium",
    "question": "Program menghitung rata-rata:\nint a = 5, b = 6;\ndouble rata = (a + b) / 2;\nMengapa hasilnya dapat menjadi 5.0, bukan 5.5?",
    "options": [
      "Pembagian dilakukan sebagai integer karena kedua operand bertipe int",
      "double tidak mendukung pecahan",
      "Operator + menghapus nilai pecahan",
      "Variabel a dan b harus bertipe string",
      "Menghapus pembaruan variabel penghitung dari while.",
      "Mengganti && dengan || saat kedua syarat harus terpenuhi.",
      "Membalik kondisi if tanpa menyesuaikan isi else.",
      "Menambahkan break di luar switch atau perulangan."
    ],
    "answer": 0,
    "explanation": "Ekspresi int dibagi int menghasilkan pembagian integer. Ubah salah satu operand menjadi pecahan, misalnya / 2.0."
  },
  {
    "id": "db09",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "medium",
    "question": "Program ingin mencetak angka 1 sampai 5, tetapi angka 5 tidak muncul.\nfor (int i = 1; i < 5; i++) cout << i;\nApa perbaikannya?",
    "options": [
      "Mengubah kondisi menjadi i <= 5",
      "Mengubah i++ menjadi i--",
      "Mengubah i = 1 menjadi i = 5",
      "Menghapus kondisi for",
      "Mengganti && dengan || saat kedua syarat harus terpenuhi.",
      "Membalik kondisi if tanpa menyesuaikan isi else.",
      "Menambahkan break di luar switch atau perulangan.",
      "Menggunakan return sebelum baris program yang masih perlu dijalankan."
    ],
    "answer": 0,
    "explanation": "Operator < menghentikan loop sebelum i mencapai 5. Gunakan <= agar angka 5 ikut dicetak."
  },
  {
    "id": "db10",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "medium",
    "question": "Mengapa kode berikut bisa menjadi infinite loop?\nint i = 0;\nwhile (i < 3) {\n  cout << i;\n}",
    "options": [
      "Nilai i tidak pernah diperbarui di dalam perulangan",
      "while harus selalu memakai i--",
      "cout tidak boleh ada di while",
      "Kondisi i < 3 selalu salah",
      "Membalik kondisi if tanpa menyesuaikan isi else.",
      "Menambahkan break di luar switch atau perulangan.",
      "Menggunakan return sebelum baris program yang masih perlu dijalankan.",
      "Menambahkan kurung buka tanpa kurung tutup pasangannya."
    ],
    "answer": 0,
    "explanation": "Karena i tetap 0, kondisi i < 3 selalu benar. Tambahkan i++ di dalam loop."
  },
  {
    "id": "db11",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "medium",
    "question": "Perhatikan kode:\nint nilai = 50;\nif (nilai >= 75);\n  cout << \"Lulus\";\nMengapa Lulus tetap tercetak?",
    "options": [
      "Titik koma setelah if membuat badan if kosong, sehingga cout berjalan terpisah",
      "Nilai 50 lebih besar dari 75",
      "cout otomatis mengubah nilai",
      "Compiler mengabaikan semua kondisi",
      "Menambahkan break di luar switch atau perulangan.",
      "Menggunakan return sebelum baris program yang masih perlu dijalankan.",
      "Menambahkan kurung buka tanpa kurung tutup pasangannya.",
      "Menempatkan else sebelum if."
    ],
    "answer": 0,
    "explanation": "Hapus titik koma setelah kondisi if agar cout menjadi perintah yang dikendalikan oleh kondisi."
  },
  {
    "id": "db12",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "medium",
    "question": "Kode berikut tidak memiliki pasangan kurung kurawal yang benar:\nint main() {\n  if (true) {\n    cout << \"OK\";\n  return 0;\n}\nApa perbaikannya?",
    "options": [
      "Menambahkan } sebelum return 0 untuk menutup blok if",
      "Menghapus int main()",
      "Mengganti true menjadi 1.5",
      "Menambahkan #include di akhir program",
      "Menggunakan return sebelum baris program yang masih perlu dijalankan.",
      "Menambahkan kurung buka tanpa kurung tutup pasangannya.",
      "Menempatkan else sebelum if.",
      "Menghapus header iostream walaupun program menggunakan cout."
    ],
    "answer": 0,
    "explanation": "Blok if harus ditutup terlebih dahulu sebelum fungsi main dilanjutkan ke return 0."
  },
  {
    "id": "db13",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "medium",
    "question": "Program menu menampilkan dua pilihan sekaligus padahal hanya satu yang dipilih. Penyebab paling mungkin pada switch adalah ....",
    "options": [
      "break tidak ditulis pada akhir case",
      "case menggunakan angka",
      "default diletakkan setelah case",
      "switch menggunakan variabel int",
      "Menambahkan kurung buka tanpa kurung tutup pasangannya.",
      "Menempatkan else sebelum if.",
      "Menghapus header iostream walaupun program menggunakan cout.",
      "Mengubah string menjadi int untuk menyimpan teks."
    ],
    "answer": 0,
    "explanation": "Tanpa break, eksekusi dapat berlanjut ke case berikutnya (fall-through)."
  },
  {
    "id": "db14",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "medium",
    "question": "Program ingin mencetak angka dari 1 sampai 5, tetapi kondisi awalnya salah:\nint i = 1;\nwhile (i > 5) {\n  cout << i;\n  i++;\n}\nApa perbaikan kondisinya?",
    "options": [
      "i <= 5",
      "i < 0",
      "i == 0",
      "i >= 10",
      "Menempatkan else sebelum if.",
      "Menghapus header iostream walaupun program menggunakan cout.",
      "Mengubah string menjadi int untuk menyimpan teks.",
      "Mengganti operator >> pada cin menjadi <<."
    ],
    "answer": 0,
    "explanation": "Karena i dimulai dari 1, kondisi i > 5 langsung false. Gunakan i <= 5 untuk mengulang sampai 5."
  },
  {
    "id": "db15",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "medium",
    "question": "Kamu ingin menyimpan teks Halo ke variabel string. Penulisan yang paling tepat adalah ....",
    "options": [
      "string pesan = \"Halo\";",
      "string pesan = 'Halo';",
      "char pesan = \"Halo\";",
      "int pesan = \"Halo\";",
      "Menghapus header iostream walaupun program menggunakan cout.",
      "Mengubah string menjadi int untuk menyimpan teks.",
      "Mengganti operator >> pada cin menjadi <<.",
      "Menghapus titik koma pada deklarasi variabel."
    ],
    "answer": 0,
    "explanation": "String menyimpan teks dan menggunakan tanda petik ganda. Tanda petik tunggal digunakan untuk satu karakter char."
  },
  {
    "id": "db16",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "Perhatikan kode:\nint main() {\n  int nilai = 80;\n  if (nilai >= 75) {\n    cout << \"Lulus\";\n  }\n  cout << nilai;\n}\nApa yang perlu ditambahkan agar fungsi main ditutup dengan rapi dan mengembalikan status sukses?",
    "options": [
      "return 0; sebelum kurung kurawal penutup fungsi",
      "return 0; sebelum int nilai",
      "break; setelah cout << nilai",
      "continue; setelah if",
      "Mengubah string menjadi int untuk menyimpan teks.",
      "Mengganti operator >> pada cin menjadi <<.",
      "Menghapus titik koma pada deklarasi variabel.",
      "Menghapus kurung kurawal penutup dari fungsi main."
    ],
    "answer": 0,
    "explanation": "return 0 diletakkan di akhir fungsi main, setelah pernyataan lain dan sebelum kurung kurawal penutup."
  },
  {
    "id": "db17",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "Perhatikan kode:\nint main() {\n  if (true) {\n    int skor = 90;\n  }\n  cout << skor;\n  return 0;\n}\nMengapa baris cout << skor; menyebabkan error?",
    "options": [
      "Variabel skor hanya berlaku di dalam blok if tempat variabel itu dideklarasikan",
      "Variabel int tidak dapat ditampilkan",
      "cout hanya dapat menampilkan variabel global",
      "if tidak boleh memiliki variabel",
      "Mengganti operator >> pada cin menjadi <<.",
      "Menghapus titik koma pada deklarasi variabel.",
      "Menghapus kurung kurawal penutup dari fungsi main.",
      "Menambahkan titik koma setelah for sebelum blok yang harus diulang."
    ],
    "answer": 0,
    "explanation": "Cakupan variabel lokal berakhir pada kurung kurawal blok tempat variabel dideklarasikan. Deklarasikan skor sebelum blok jika perlu digunakan sesudahnya."
  },
  {
    "id": "db18",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "Program ingin memeriksa apakah x berada di antara 5 dan 10. Kode yang salah adalah:\nif (x >= 5 || x <= 10) cout << \"Masuk\";\nMengapa kondisi tersebut salah untuk rentang?",
    "options": [
      "Operator || membuat hampir semua nilai memenuhi salah satu sisi; gunakan &&",
      "Operator >= tidak dapat dipakai dalam if",
      "cout harus berada sebelum if",
      "x harus bertipe string",
      "Menghapus titik koma pada deklarasi variabel.",
      "Menghapus kurung kurawal penutup dari fungsi main.",
      "Menambahkan titik koma setelah for sebelum blok yang harus diulang.",
      "Mengganti == dengan = pada perbandingan."
    ],
    "answer": 0,
    "explanation": "Untuk rentang 5 sampai 10 kedua syarat harus benar bersamaan, sehingga gunakan &&, bukan ||."
  },
  {
    "id": "db19",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "Perhatikan kode:\nint x = 4;\ncout; << x;\nApa perbaikan sintaksnya?",
    "options": [
      "cout << x;",
      "cout >> x;",
      "cin << x;",
      "cout == x;",
      "Menghapus kurung kurawal penutup dari fungsi main.",
      "Menambahkan titik koma setelah for sebelum blok yang harus diulang.",
      "Mengganti == dengan = pada perbandingan.",
      "Menghapus seluruh deklarasi variabel yang digunakan."
    ],
    "answer": 0,
    "explanation": "Tanda titik koma mengakhiri pernyataan. Dalam perintah output, cout dan << harus berada dalam satu pernyataan."
  },
  {
    "id": "db20",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "Perhatikan kode:\nfor (int i = 1; i <= 3; i++)\n  cout << \"A\";\n  cout << \"B\";\nProgram ingin mencetak AB sebanyak tiga kali (ABABAB). Apa perbaikannya?",
    "options": [
      "Menambahkan kurung kurawal agar kedua cout menjadi isi perulangan",
      "Menghapus i++",
      "Mengganti for menjadi switch",
      "Menghapus cout << \"A\";",
      "Menambahkan titik koma setelah for sebelum blok yang harus diulang.",
      "Mengganti == dengan = pada perbandingan.",
      "Menghapus seluruh deklarasi variabel yang digunakan.",
      "Memindahkan cout ke luar fungsi main."
    ],
    "answer": 0,
    "explanation": "Tanpa kurung kurawal, hanya cout << \"A\"; yang menjadi badan for. Perintah cout << \"B\"; berjalan sekali setelah loop selesai. Bungkus kedua perintah dalam { }."
  }
];
