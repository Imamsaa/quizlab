/* QuizLab C++ — Tantangan lanjutan. Semua soal SUSAH dengan opsi A-H. Benar +21, salah -3, kosong 0. */
window.QUIZ_CONFIG = {
  "id": "quizlab-cpp",
  "title": "Kuis Praktik C++",
  "description": "100 soal tantangan lanjutan untuk menganalisis alur program, membaca hasil eksekusi, memahami kombinasi kondisi, dan menemukan bug pada kode C++.",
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
        "mudah": 0,
        "medium": 0,
        "susah": 20
      }
    },
    {
      "topicId": "input-output",
      "difficulties": {
        "mudah": 0,
        "medium": 0,
        "susah": 20
      }
    },
    {
      "topicId": "operator-percabangan",
      "difficulties": {
        "mudah": 0,
        "medium": 0,
        "susah": 20
      }
    },
    {
      "topicId": "perulangan",
      "difficulties": {
        "mudah": 0,
        "medium": 0,
        "susah": 20
      }
    },
    {
      "topicId": "debugging",
      "difficulties": {
        "mudah": 0,
        "medium": 0,
        "susah": 20
      }
    }
  ],
  "scoring": {
    "susah": {
      "correct": 21,
      "incorrect": -3
    }
  }
};

window.QUIZ_QUESTIONS = [
  {
    "id": "st01",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan program:\n#include <iostream>\nint main() {\n  int nilai = 7;\n  std::cout << nilai + 5;\n  return 0;\n}\nManakah pernyataan yang tepat?",
    "options": [
      "Gagal karena main harus bertipe void",
      "Gagal karena return harus sebelum cout",
      "Gagal karena using namespace std wajib",
      "Menampilkan teks literal nilai + 5",
      "Menampilkan 7 lalu 5 pada baris berbeda",
      "Gagal karena cout harus ditulis tanpa std::",
      "Berhasil dikompilasi dan menampilkan 12",
      "Berhasil tetapi tidak menampilkan apa pun"
    ],
    "answer": 6,
    "explanation": "std::cout sudah menyebut namespace secara lengkap. Nilai 7 ditambah 5, sehingga outputnya 12."
  },
  {
    "id": "st02",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan program:\nint nilai = 12;\n{\n  int bonus = 4;\n  cout << nilai + bonus << \" \";\n}\ncout << nilai;\nApa keluarannya jika potongan tersebut berada di dalam main?",
    "options": [
      "16 16",
      "Gagal karena nilai tidak dapat dipakai di blok dalam",
      "12 4",
      "12 12",
      "12 16",
      "16 4",
      "16 12",
      "4 12"
    ],
    "answer": 6,
    "explanation": "Di dalam blok, nilai+bonus adalah 16. Setelah blok berakhir, nilai tetap 12. Output 16 12."
  },
  {
    "id": "st03",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan kode:\nint a = 4;\nint b = 7;\nif (a < b)\n  if (b < 5)\n    cout << \"X\";\n  else\n    cout << \"Y\";\nApa yang tampil?",
    "options": [
      "XY",
      "Program masuk infinite loop",
      "Tidak ada keluaran karena else milik if pertama",
      "Program gagal dikompilasi",
      "Y",
      "Y lalu X",
      "X dan Y pada baris berbeda",
      "X"
    ],
    "answer": 4,
    "explanation": "a<b benar. Kondisi b<5 salah. else berpasangan dengan if terdekat, sehingga Y tampil."
  },
  {
    "id": "st04",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan:\nint main() {\n  cout << \"A\";\n  return 0;\n  cout << \"B\";\n}\nPernyataan yang tepat adalah ....",
    "options": [
      "Output tidak dapat ditentukan",
      "Program menampilkan A dan B dua kali",
      "Program mengulang fungsi main",
      "Program gagal dikompilasi karena cout setelah return dilarang",
      "Hanya A yang tampil karena return mengakhiri fungsi",
      "Output AB",
      "Hanya B yang tampil",
      "Output B"
    ],
    "answer": 4,
    "explanation": "return 0 mengakhiri fungsi main. Pernyataan cout setelahnya tidak dieksekusi."
  },
  {
    "id": "st05",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan program:\nint main() {\n  int skor = 80;\n  int skor = 90;\n  cout << skor;\n  return 0;\n}\nApa penyebab utama gagal dikompilasi?",
    "options": [
      "Variabel lokal tidak boleh dibuat di main",
      "int tidak boleh berisi 80",
      "Variabel skor dideklarasikan dua kali pada scope yang sama",
      "Nilai 90 harus string",
      "Variabel wajib bertipe double",
      "Nama variabel harus kapital",
      "return 0 harus sebelum deklarasi",
      "cout tidak dapat menampilkan int"
    ],
    "answer": 2,
    "explanation": "Dua deklarasi bernama skor berada pada scope yang sama, sehingga deklarasi kedua tidak sah."
  },
  {
    "id": "st06",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan:\ncout << \"Mulai\";\n// cout << \"Rahasia\";\ncout << \"Selesai\";\nApa keluaran persisnya?",
    "options": [
      "Tidak ada keluaran",
      "MulaiSelesai",
      "Rahasia",
      "MulaiSelesaiRahasia",
      "SelesaiMulai",
      "Gagal karena komentar berada di main",
      "Mulai lalu Selesai pada baris baru",
      "Mulai Rahasia Selesai"
    ],
    "answer": 1,
    "explanation": "Baris Rahasia adalah komentar. cout tidak menambahkan spasi otomatis, sehingga hasilnya MulaiSelesai."
  },
  {
    "id": "st07",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan struktur:\nint nilai = 90;\nif (nilai >= 75) {\n  cout << \"Lulus\";\nelse {\n  cout << \"Remedial\";\n}\nApa perbaikan strukturnya?",
    "options": [
      "Menambahkan } sebelum else untuk menutup blok if",
      "Mengganti >= menjadi =",
      "Menghapus kurung penutup main",
      "Mengganti nilai menjadi string",
      "Menghapus { setelah if dan mengganti else menjadi for",
      "Memindahkan cout Remedial sebelum else",
      "Menambahkan ; setelah else",
      "Memindahkan return 0 di antara if dan else"
    ],
    "answer": 0,
    "explanation": "Blok if harus ditutup sebelum else. Tambahkan kurung kurawal penutup setelah cout Lulus."
  },
  {
    "id": "st08",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan:\nint angka = 5;\n{\n  int angka = 9;\n  cout << angka;\n}\ncout << angka;\nApa outputnya jika seluruh potongan berada dalam main?",
    "options": [
      "95",
      "Blok tambahan tidak boleh dibuat",
      "99",
      "Gagal karena angka dideklarasikan dua kali",
      "59",
      "Menampilkan 5 saja",
      "Menampilkan 9 saja",
      "55"
    ],
    "answer": 0,
    "explanation": "Variabel angka lokal bernilai 9 hanya di dalam blok. Setelah blok ditutup, angka luar bernilai 5. Output 95."
  },
  {
    "id": "st09",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan:\ncout << \"A\";\ncout << \"B\" << endl;\ncout << \"C\";\ncout << \"D\";\nBagaimana susunan outputnya?",
    "options": [
      "Hanya AB",
      "AB pada baris pertama dan CD pada baris kedua",
      "DCBA",
      "AB, C, dan D masing-masing baris baru",
      "ABCD dalam satu baris",
      "A lalu B pada baris kedua, CD pada baris ketiga",
      "Hanya ABC",
      "A pada baris pertama, BCD pada baris kedua"
    ],
    "answer": 1,
    "explanation": "A dan B dicetak sebelum endl; C dan D dicetak pada baris berikutnya. Jadi AB lalu CD."
  },
  {
    "id": "st10",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan:\nint x = 3;\n{\n  int y = x + 2;\n  x = y * 2;\n}\ncout << x;\nApa hasilnya?",
    "options": [
      "13",
      "10",
      "3",
      "6",
      "Gagal karena y hanya lokal",
      "7",
      "5 lalu 10",
      "5"
    ],
    "answer": 1,
    "explanation": "y=5. Nilai x diubah menjadi y*2=10. Perubahan x tetap berlaku setelah blok berakhir."
  },
  {
    "id": "st11",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan:\nint nilai = 80;\ncout << Nilai;\nMengapa compiler melaporkan identifier tidak dikenal?",
    "options": [
      "return 0 harus sebelum cout",
      "cout hanya menerima huruf kecil",
      "nilai dan Nilai dianggap dua identifier berbeda",
      "Nama variabel maksimal lima karakter",
      "C++ tidak mendukung variabel lokal",
      "Identifier harus diawali angka",
      "Nilai harus bertipe string",
      "int harus dicetak memakai cin"
    ],
    "answer": 2,
    "explanation": "C++ case-sensitive. Variabel dideklarasikan sebagai nilai, tetapi dipanggil sebagai Nilai."
  },
  {
    "id": "st12",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan:\nint a = 2;\ncout << a;\n{\n  int b = 3;\n  cout << b;\n}\ncout << a;\nApa urutan output?",
    "options": [
      "232",
      "Gagal karena dua cout",
      "233",
      "23",
      "32",
      "323",
      "Gagal karena blok terpisah",
      "223"
    ],
    "answer": 0,
    "explanation": "Program mencetak a=2, b=3, lalu a=2 lagi tanpa spasi otomatis."
  },
  {
    "id": "st13",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan:\nint main() {\n  {\n    int poin = 10;\n  }\n  cout << poin;\n  return 0;\n}\nApa hasil kompilasinya?",
    "options": [
      "Gagal karena blok tambahan tidak boleh ada",
      "Berhasil tetapi output kosong",
      "Berhasil dan menampilkan 0",
      "Gagal karena int tidak boleh di blok",
      "Menampilkan alamat memori poin",
      "Berhasil jika ditambah endl",
      "Berhasil dan menampilkan 10",
      "Gagal karena poin berada di luar scope saat dipanggil"
    ],
    "answer": 7,
    "explanation": "poin hanya berlaku di dalam blok tempat deklarasinya. Setelah blok berakhir, poin tidak dapat diakses."
  },
  {
    "id": "st14",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan:\ncout << \"Nilai=\";\n{\n  cout << 10;\n}\ncout << \";\";\ncout << \"Selesai\";\nApa output persisnya?",
    "options": [
      "Nilai= 10 ; Selesai",
      "Nilai=10 lalu Selesai pada baris baru",
      "Nilai=10;Selesai",
      "Nilai=;10Selesai",
      "Gagal karena cout beda blok",
      "10;Nilai=Selesai",
      "Nilai=10Selesai;",
      "Nilai=10; lalu Selesai pada baris baru"
    ],
    "answer": 2,
    "explanation": "Blok tidak menambahkan spasi atau newline. Semua keluaran digabung sesuai urutan perintah."
  },
  {
    "id": "st15",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan:\nint nilai = 50;\nif (nilai >= 75); {\n  cout << \"Lulus\";\n}\nApa yang terjadi?",
    "options": [
      "Gagal dikompilasi karena titik koma setelah if",
      "Output bergantung nilai sebelumnya",
      "Compiler menganggap blok sebagai komentar",
      "Lulus hanya tampil jika nilai minimal 75",
      "Blok setelah if tidak pernah berjalan",
      "Blok if kosong karena titik koma mengakhiri if; blok sesudahnya berjalan tanpa syarat",
      "Loop berjalan terus",
      "Menampilkan Remedial"
    ],
    "answer": 5,
    "explanation": "Titik koma menjadikan badan if kosong. Blok berikutnya adalah blok mandiri, sehingga cout tetap berjalan."
  },
  {
    "id": "st16",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan:\nint x = 4;\n{\n  int y = x + 3;\n  x = y - 1;\n}\n{\n  int x = 20;\n  cout << x << \" \";\n}\ncout << x;\nApa outputnya?",
    "options": [
      "Gagal karena x dideklarasikan ulang",
      "20 20",
      "7 6",
      "6 20",
      "4 20",
      "20 6",
      "20 4",
      "Gagal karena y tidak dapat dipakai"
    ],
    "answer": 5,
    "explanation": "Blok pertama mengubah x luar menjadi 6. Blok kedua membuat x lokal 20. Setelah blok kedua, x luar tetap 6."
  },
  {
    "id": "st17",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan:\n#include <iostream>\nint main() {\n  using namespace std;\n  cout << \"OK\";\n  return 0;\n}\nPernyataan yang benar adalah ....",
    "options": [
      "Gagal karena main harus void",
      "Berhasil karena using namespace boleh berada dalam block scope",
      "return 0 harus di atas",
      "Gagal karena using namespace harus selalu di luar main",
      "Gagal karena cout harus std::cout walaupun namespace sudah digunakan",
      "Berhasil tetapi output kosong",
      "Menampilkan teks using namespace std",
      "iostream tidak menyediakan cout"
    ],
    "answer": 1,
    "explanation": "Using-directive boleh berada di scope blok, termasuk di dalam main."
  },
  {
    "id": "st18",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan:\nint total = 0;\nfor (int i = 1; i <= 2; i++) {\n  int tambahan = i * 3;\n  total += tambahan;\n}\ncout << total;\nMengapa total dapat digunakan setelah loop?",
    "options": [
      "cout memperpanjang masa hidup variabel",
      "return 0 membuat semua variabel aktif",
      "semua variabel dalam for menjadi global",
      "total dideklarasikan pada scope main, sedangkan tambahan hanya di scope loop",
      "for menghapus aturan scope",
      "total dan tambahan berada pada scope yang sama",
      "total merupakan kata kunci C++",
      "int selalu hidup sampai komputer mati"
    ],
    "answer": 3,
    "explanation": "total dideklarasikan di scope luar. tambahan hanya tersedia di dalam blok loop."
  },
  {
    "id": "st19",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan:\ncout << \"A\";\n{\n  cout << \"B\";\n  {\n    cout << \"C\";\n  }\n  cout << \"D\";\n}\ncout << \"E\";\nApa outputnya?",
    "options": [
      "EDCBA",
      "Gagal karena blok bersarang",
      "ABCDE",
      "ACE",
      "ABDEC",
      "ABCD",
      "ABCED",
      "ACBDE"
    ],
    "answer": 2,
    "explanation": "Kurung kurawal membatasi scope tetapi tidak mengubah urutan eksekusi statement."
  },
  {
    "id": "st20",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "struktur-program",
    "category": "STRUKTUR PROGRAM",
    "difficulty": "susah",
    "question": "Perhatikan:\n#include <iostream>\nint main() {\n  int nilai = 10\n  std::cout << nilai;\n  return 0\n}\nPerbaikan minimal agar program dikompilasi adalah ....",
    "options": [
      "Menambahkan titik koma setelah 10 dan setelah return 0",
      "Memindahkan include ke dalam main",
      "Menambahkan else setelah cout",
      "Menghapus kurung penutup",
      "Menghapus int main dan memindahkan kode ke luar fungsi",
      "Mengganti std::cout menjadi cin",
      "Mengubah nilai menjadi string",
      "Menambahkan using namespace std tanpa mengubah titik koma"
    ],
    "answer": 0,
    "explanation": "Deklarasi nilai dan return 0 wajib diakhiri titik koma. std::cout sudah benar."
  },
  {
    "id": "io01",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "Pengguna memasukkan 8 3 5.\nint a, b, c;\ncin >> a >> b >> c;\na = a + b;\nb = a - c;\nc = a + b + c;\ncout << a << \" \" << b << \" \" << c;\nApa outputnya?",
    "options": [
      "11 3 19",
      "11 14 30",
      "8 3 16",
      "11 6 19",
      "8 6 22",
      "16 6 22",
      "11 6 22",
      "11 8 24"
    ],
    "answer": 6,
    "explanation": "Input awal a=8,b=3,c=5. a menjadi 11; b=11−5=6; c=11+6+5=22."
  },
  {
    "id": "io02",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "int a = 17, b = 5;\nint q = a / b;\nint r = a % b;\ncout << q * 10 + r;\nApa nilai yang tampil?",
    "options": [
      "22",
      "27",
      "25",
      "35",
      "30",
      "37",
      "32",
      "17"
    ],
    "answer": 6,
    "explanation": "17/5 menghasilkan 3 dan 17%5 menghasilkan 2. Jadi 3*10+2=32."
  },
  {
    "id": "io03",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "int a = 5, b = 2;\ndouble x = a / b;\ndouble y = a / 2.0;\ncout << x << \" \" << y;\nApa hasil secara konsep?",
    "options": [
      "2 3",
      "2.5 2.5",
      "2 2",
      "2.5 2",
      "2 2.5",
      "3 2.5",
      "5 2.5",
      "Error karena int dan double tidak dapat digabung"
    ],
    "answer": 4,
    "explanation": "a/b adalah pembagian integer sehingga menghasilkan 2. a/2.0 melibatkan double sehingga menghasilkan 2.5."
  },
  {
    "id": "io04",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "Pengguna memasukkan 70 80 90.\nint a, b, c;\ncin >> a >> b >> c;\ndouble rata = (a + b + c) / 3;\ncout << rata;\nBerapakah nilai rata?",
    "options": [
      "240",
      "26",
      "Program gagal karena rata bertipe double",
      "80.5",
      "70",
      "90",
      "80.333",
      "80"
    ],
    "answer": 7,
    "explanation": "Jumlah nilai 240 dan dibagi 3 menghasilkan 80. Bentuk cetak dapat berupa 80 atau 80.0 bergantung format, tetapi nilainya 80."
  },
  {
    "id": "io05",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "int a = 14, b = 9, temp;\ntemp = a;\na = b;\nb = temp;\ncout << a << \" \" << b;\nApa outputnya?",
    "options": [
      "14 9",
      "14 14",
      "Gagal karena temp belum memiliki nilai awal",
      "9 5",
      "5 9",
      "23 14",
      "9 9",
      "9 14"
    ],
    "answer": 7,
    "explanation": "temp menyimpan a=14, a diisi 9, lalu b diisi nilai lama a dari temp, yaitu 14."
  },
  {
    "id": "io06",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "Pengguna memasukkan 4 7 2.\nint a, b;\ncin >> a >> b >> a;\ncout << a << \" \" << b;\nApa hasilnya?",
    "options": [
      "Gagal karena a dibaca dua kali",
      "7 2",
      "472",
      "2 4",
      "7 7",
      "2 7",
      "4 7",
      "4 2"
    ],
    "answer": 5,
    "explanation": "Input pertama mengisi a=4, kedua b=7, dan input ketiga menimpa a menjadi 2."
  },
  {
    "id": "io07",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "Pengguna memasukkan Budi Santoso 8A.\nstring nama;\ncin >> nama;\ncout << nama;\nApa yang tampil?",
    "options": [
      "Input gagal karena ada spasi",
      "8A",
      "Nama",
      "Budi",
      "Seluruh teks tanpa spasi",
      "Santoso",
      "Budi Santoso 8A",
      "Budi Santoso"
    ],
    "answer": 3,
    "explanation": "cin >> pada string berhenti di whitespace pertama, sehingga hanya Budi yang tersimpan."
  },
  {
    "id": "io08",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "int x = 6;\nx += 4;\nx *= 2;\nx -= 5;\nx /= 3;\ncout << x;\nApa hasil akhirnya?",
    "options": [
      "5",
      "10",
      "15",
      "9",
      "6",
      "4",
      "3",
      "7"
    ],
    "answer": 0,
    "explanation": "x berubah 6→10→20→15→5. Pembagian terakhir adalah pembagian integer."
  },
  {
    "id": "io09",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "int a = 4, b = 3;\nint c = a++ + b;\nint d = ++a + b;\ncout << a << \" \" << c << \" \" << d;\nApa outputnya?",
    "options": [
      "4 7 8",
      "5 7 9",
      "6 9 9",
      "5 8 9",
      "5 7 8",
      "6 7 9",
      "6 7 8",
      "6 8 9"
    ],
    "answer": 5,
    "explanation": "a++ memakai nilai lama 4 lalu menaikkan a menjadi 5, jadi c=7. ++a menaikkan a menjadi 6 lebih dahulu, sehingga d=9."
  },
  {
    "id": "io10",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "int x = 19;\nint a = x / 4;\nint b = x % 4;\nint c = a * b + x;\ncout << a << \" \" << b << \" \" << c;\nApa outputnya?",
    "options": [
      "4 4 35",
      "4 3 19",
      "4 2 27",
      "4 3 12",
      "4 3 31",
      "5 3 34",
      "3 1 22",
      "3 4 31"
    ],
    "answer": 4,
    "explanation": "19/4=4 dan 19%4=3. c=4*3+19=31."
  },
  {
    "id": "io11",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "Pengguna memasukkan 9 4.\nint x, y;\ncin >> x >> y;\nx = x - y;\ny = x + y;\nx = y - x;\ncout << x << \" \" << y;\nApa hasilnya?",
    "options": [
      "5 13",
      "5 4",
      "9 4",
      "13 9",
      "4 9",
      "13 5",
      "9 9",
      "4 4"
    ],
    "answer": 4,
    "explanation": "x=5, y=9, kemudian x=4. Output akhirnya 4 9."
  },
  {
    "id": "io12",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "int total = 0;\nint nilai = 7;\ntotal = total + nilai / 2;\ntotal = total + nilai % 2;\ncout << total;\nApa hasilnya?",
    "options": [
      "4",
      "3.5",
      "2",
      "8",
      "3",
      "1",
      "7",
      "5"
    ],
    "answer": 0,
    "explanation": "7/2 menghasilkan 3 dan 7%2 menghasilkan 1. Total akhir 4."
  },
  {
    "id": "io13",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "int harga = 12500;\nint jumlah = 3;\nint bayar = harga * jumlah;\nint diskon = bayar / 10;\nint akhir = bayar - diskon;\ncout << akhir;\nBerapa nilai akhir?",
    "options": [
      "35000",
      "11250",
      "36250",
      "33750",
      "32500",
      "12500",
      "37500",
      "30000"
    ],
    "answer": 3,
    "explanation": "bayar=37.500; diskon=3.750; akhir=33.750."
  },
  {
    "id": "io14",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "int a = 3, b = 8;\nint hasil = a * b - a - b;\na = hasil % 5;\nb = hasil / 5;\ncout << a << \" \" << b;\nApa outputnya?",
    "options": [
      "3 5",
      "4 5",
      "1 4",
      "2 3",
      "5 4",
      "4 3",
      "0 4",
      "3 2"
    ],
    "answer": 7,
    "explanation": "hasil=24−3−8=13. a=13%5=3 dan b=13/5=2."
  },
  {
    "id": "io15",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "Pengguna memasukkan 6 4.\nint p, l;\ncin >> p >> l;\nint luas = p * l;\nint keliling = 2 * (p + l);\ncout << luas << \" \" << keliling;\nApa outputnya?",
    "options": [
      "10 20",
      "24 20",
      "24 10",
      "10 24",
      "24 12",
      "12 20",
      "20 10",
      "20 24"
    ],
    "answer": 1,
    "explanation": "Luas=6*4=24 dan keliling=2*(6+4)=20."
  },
  {
    "id": "io16",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "int a = 10, b = 3;\ndouble hasil = (a + b) / 2;\ncout << hasil;\nAgar hasil menyimpan rata-rata tepat termasuk pecahan, perubahan paling tepat adalah ....",
    "options": [
      "Menambahkan endl setelah deklarasi",
      "Mengganti cout menjadi cin",
      "Menghapus kurung a+b",
      "Mengubah a dan b menjadi string",
      "Mengubah hasil menjadi int",
      "Menggunakan == sebagai pembagian",
      "Mengganti / menjadi %",
      "Mengubah pembagi menjadi 2.0"
    ],
    "answer": 7,
    "explanation": "a dan b bertipe int, sehingga pembagian dilakukan sebagai integer. Pembagi 2.0 membuat ekspresi floating-point."
  },
  {
    "id": "io17",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "int x = 2, y = 5, z = 3;\nx = x + y * z;\ny = x - y;\nz = y - z;\ncout << x << \" \" << y << \" \" << z;\nApa outputnya?",
    "options": [
      "17 12 9",
      "17 12 7",
      "15 10 7",
      "17 15 12",
      "21 16 13",
      "21 12 9",
      "17 10 7",
      "10 5 2"
    ],
    "answer": 0,
    "explanation": "y*z=15, x menjadi 17; y=17−5=12; z=12−3=9."
  },
  {
    "id": "io18",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "int nilai = 86;\nint bonus = nilai / 10;\nnilai = nilai + bonus;\nbonus = nilai % 10;\ncout << nilai << \" \" << bonus;\nApa outputnya?",
    "options": [
      "96 4",
      "92 2",
      "94 4",
      "94 8",
      "86 8",
      "86 6",
      "94 6",
      "95 5"
    ],
    "answer": 2,
    "explanation": "bonus awal=8, nilai menjadi 94, lalu bonus diperbarui menjadi 94%10=4."
  },
  {
    "id": "io19",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "int a = 20, b = 6;\nint hasil = (a / b) * b + (a % b);\ncout << hasil;\nApa yang ditampilkan?",
    "options": [
      "24 karena 3*6+6",
      "0 karena pembagian integer selalu dibulatkan ke nol",
      "26 karena a ditambah b",
      "3 karena hanya hasil bagi dipakai",
      "2 karena hanya sisa dipakai",
      "18 karena bagian sisa diabaikan",
      "20 karena hasil bagi dikali kembali lalu ditambah sisa",
      "120 karena a dikali b"
    ],
    "answer": 6,
    "explanation": "20/6=3 dan 20%6=2. Maka 3*6+2=20."
  },
  {
    "id": "io20",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "Pengguna memasukkan 7.\nint x;\ncin >> x;\nint a = x * x;\nint b = a / x;\nint c = a - b * x;\ncout << a << \" \" << b << \" \" << c;\nApa outputnya?",
    "options": [
      "49 7 7",
      "49 1 42",
      "49 7 0",
      "7 49 0",
      "7 7 7",
      "49 0 7",
      "0 7 49",
      "14 7 0"
    ],
    "answer": 2,
    "explanation": "a=49, b=49/7=7, c=49−7*7=0."
  },
  {
    "id": "op01",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "int x = 8, y = 3, z = 5;\nif (x > y && y > z || x - z == y) cout << \"A\";\nelse cout << \"B\";\nApa outputnya?",
    "options": [
      "Gagal karena && dan || tidak boleh digabung",
      "Output 8",
      "Infinite loop",
      "AB",
      "B",
      "Compiler tidak dapat menentukan prioritas",
      "A",
      "Tidak ada output"
    ],
    "answer": 6,
    "explanation": "x>y benar, y>z salah sehingga bagian && salah. x−z=3 sama dengan y, sehingga bagian OR benar dan A tampil."
  },
  {
    "id": "op02",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "int nilai = 88;\nif (nilai >= 70) cout << \"C\";\nelse if (nilai >= 80) cout << \"B\";\nelse if (nilai >= 90) cout << \"A\";\nelse cout << \"D\";\nMengapa outputnya C, bukan B?",
    "options": [
      "else if selalu berjalan setelah if",
      "cout pertama menghentikan program",
      "Kondisi pertama sudah benar sehingga cabang berikutnya dilewati",
      "int tidak dapat masuk kategori B",
      "Semua cabang if selalu dijalankan",
      "C++ memeriksa kondisi dari bawah ke atas",
      "88 dianggap lebih kecil dari 70",
      "Operator >= sama dengan <="
    ],
    "answer": 2,
    "explanation": "Rangkaian if-else berhenti pada kondisi pertama yang benar. Kondisi >=70 diperiksa sebelum >=80."
  },
  {
    "id": "op03",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "int x = 12;\nif (x > 10)\n  if (x < 15)\n    cout << \"P\";\n  else\n    cout << \"Q\";\nelse\n  cout << \"R\";\nApa hasilnya?",
    "options": [
      "R",
      "Gagal karena nested if",
      "Tidak ada output",
      "P",
      "QR",
      "PR",
      "PQ",
      "Q"
    ],
    "answer": 3,
    "explanation": "x>10 benar, lalu x<15 juga benar. Maka P ditampilkan."
  },
  {
    "id": "op04",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "int kode = 2;\nswitch (kode) {\n  case 1: cout << \"A\";\n  case 2: cout << \"B\";\n  case 3: cout << \"C\"; break;\n  default: cout << \"D\";\n}\nApa outputnya?",
    "options": [
      "ABCD",
      "C",
      "B",
      "BCD",
      "ABC",
      "BC",
      "D",
      "A"
    ],
    "answer": 5,
    "explanation": "Eksekusi dimulai dari case 2. Tanpa break, case 3 ikut dijalankan. Output BC."
  },
  {
    "id": "op05",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "int menu = 1;\nswitch (menu) {\n  case 1:\n    cout << \"Pilih\";\n    if (menu == 1) break;\n  case 2:\n    cout << \"Ubah\";\n    break;\n  default:\n    cout << \"Keluar\";\n}\nApa outputnya?",
    "options": [
      "Program mengulang case 1",
      "PilihUbah",
      "Keluar",
      "Tidak ada output",
      "Pilih",
      "Ubah",
      "Gagal karena break di dalam if",
      "PilihKeluar"
    ],
    "answer": 4,
    "explanation": "menu=1, sehingga case 1 mencetak Pilih. Kondisi if benar dan break menghentikan switch."
  },
  {
    "id": "op06",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "int a = 6, b = 4;\nif (a + b > 10) cout << \"X\";\nelse if (a * b >= 24) cout << \"Y\";\nelse cout << \"Z\";\nApa hasilnya?",
    "options": [
      "X",
      "YZ",
      "XZ",
      "Gagal karena ekspresi aritmetika",
      "XY",
      "Z",
      "Tidak ada output",
      "Y"
    ],
    "answer": 7,
    "explanation": "a+b=10, bukan lebih dari 10. a*b=24 memenuhi >=24, sehingga Y tampil."
  },
  {
    "id": "op07",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "int nilai = 75;\nbool hadir = true;\nif (nilai >= 75)\n  if (hadir == true)\n    cout << \"Lulus\";\n  else\n    cout << \"Tidak hadir\";\nelse\n  cout << \"Remedial\";\nApa outputnya?",
    "options": [
      "Remedial",
      "Lulus",
      "Tidak ada output",
      "75",
      "Gagal karena bool dibandingkan true",
      "true",
      "LulusRemedial",
      "Tidak hadir"
    ],
    "answer": 1,
    "explanation": "Nilai memenuhi batas dan hadir true. Kondisi dalam terpenuhi, sehingga Lulus tampil."
  },
  {
    "id": "op08",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "Nilai valid berada dari 60 sampai 100 termasuk kedua batas. Kondisi yang menerima 60 dan 100, tetapi menolak 59 dan 101 adalah ....",
    "options": [
      "nilai != 59 || nilai != 101",
      "nilai >= 60 || nilai <= 100",
      "nilai > 60 || nilai < 100",
      "nilai < 60 && nilai > 100",
      "nilai >= 60 && nilai <= 100",
      "!(nilai < 60 && nilai > 100)",
      "nilai > 60 && nilai < 100",
      "nilai == 60 || nilai == 100"
    ],
    "answer": 4,
    "explanation": "Rentang inklusif mengharuskan kedua syarat benar sekaligus."
  },
  {
    "id": "op09",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "Manakah ekspresi yang ekuivalen dengan:\n!(x < 5 || x > 12)",
    "options": [
      "!(x < 5) || !(x > 12)",
      "x != 5 && x != 12",
      "x == 5 || x == 12",
      "x >= 5 || x <= 12",
      "x <= 5 && x >= 12",
      "x >= 5 && x <= 12",
      "x < 5 && x > 12",
      "x > 5 && x < 12"
    ],
    "answer": 5,
    "explanation": "Hukum De Morgan mengubah negasi OR menjadi AND dan membalik setiap operator perbandingan."
  },
  {
    "id": "op10",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "bool a = true, b = false, c = true;\nif (!(a && b) && (b || c)) cout << \"YA\";\nelse cout << \"TIDAK\";\nApa hasilnya?",
    "options": [
      "YATIDAK",
      "true",
      "TIDAK",
      "false",
      "Gagal karena bool memakai !",
      "Bergantung compiler",
      "Tidak ada output",
      "YA"
    ],
    "answer": 7,
    "explanation": "a&&b false, negasinya true. b||c true. true&&true menghasilkan YA."
  },
  {
    "id": "op11",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "int a = 2, b = 3, c = 4;\nbool hasil = a + b * c > 13 && c - a == 2;\nApa nilai hasil?",
    "options": [
      "Tidak dapat ditentukan",
      "false",
      "13",
      "2",
      "true",
      "4",
      "14",
      "Gagal karena bool menyimpan ekspresi"
    ],
    "answer": 4,
    "explanation": "b*c=12; a+12=14 sehingga 14>13 benar. c−a=2 juga benar. hasil true."
  },
  {
    "id": "op12",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "int x = 5;\nif (x++ > 5) cout << \"A\";\nelse if (++x > 6) cout << \"B\";\nelse cout << \"C\";\ncout << \" \" << x;\nApa outputnya?",
    "options": [
      "C 6",
      "A 7",
      "C 7",
      "A 6",
      "B 7",
      "B 6",
      "Gagal karena x++ di kondisi",
      "AB 7"
    ],
    "answer": 4,
    "explanation": "x++ membandingkan 5>5 (false), lalu x menjadi 6. ++x menaikkan ke 7 sebelum dibandingkan dengan 6, maka B 7."
  },
  {
    "id": "op13",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "int nilai = 92;\nif (nilai >= 90) cout << \"A\";\nif (nilai >= 80) cout << \"B\";\nif (nilai >= 70) cout << \"C\";\nApa yang tampil?",
    "options": [
      "Tidak ada output",
      "ABC",
      "B",
      "A",
      "AC",
      "BC",
      "C",
      "AB"
    ],
    "answer": 1,
    "explanation": "Ketiga if berdiri sendiri. Nilai 92 memenuhi ketiga kondisi, sehingga ABC dicetak."
  },
  {
    "id": "op14",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "char pilihan = 'B';\nswitch (pilihan) {\n  case 'A': cout << 10; break;\n  case 'B': cout << 20;\n  case 'C': cout << 30; break;\n  default: cout << 40;\n}\nApa outputnya?",
    "options": [
      "10",
      "102030",
      "2040",
      "40",
      "20",
      "3040",
      "2030",
      "30"
    ],
    "answer": 6,
    "explanation": "case B mencetak 20. Karena tidak ada break, case C ikut mencetak 30."
  },
  {
    "id": "op15",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "int x = 10;\nif (x >= 10) x -= 3;\nif (x < 8) x *= 2;\nelse x += 5;\ncout << x;\nApa hasilnya?",
    "options": [
      "10",
      "17",
      "14",
      "20",
      "7",
      "12",
      "5",
      "13"
    ],
    "answer": 2,
    "explanation": "x menjadi 7 setelah dikurangi 3. Kondisi kedua benar, sehingga x dikali 2 dan menjadi 14."
  },
  {
    "id": "op16",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "Syarat sertifikat: nilai minimal 80 DAN kehadiran minimal 90. Diketahui nilai=85 dan hadir=88. Ekspresi yang tepat untuk menguji apakah kedua syarat terpenuhi adalah ....",
    "options": [
      "nilai >= 80 && hadir >= 90",
      "nilai > 80 || hadir > 90",
      "nilai <= 80 && hadir <= 90",
      "nilai >= 80 || hadir >= 90",
      "nilai > 80 && hadir > 90",
      "nilai >= 90 && hadir >= 80",
      "nilai == 80 || hadir == 90",
      "!(nilai < 80 || hadir < 90) == false"
    ],
    "answer": 0,
    "explanation": "Kedua syarat harus benar bersama-sama, sehingga memakai &&. Pada data tersebut hasilnya false karena kehadiran hanya 88."
  },
  {
    "id": "op17",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "int x = 4;\nif (x > 2 && x < 6 || x == 10) cout << \"M\";\nelse cout << \"N\";\nApa outputnya?",
    "options": [
      "M",
      "Tidak ada output",
      "MN",
      "N",
      "Gagal karena prioritas operator ambigu",
      "Berubah setiap dijalankan",
      "10",
      "4"
    ],
    "answer": 0,
    "explanation": "&& dievaluasi sebelum ||. Kedua kondisi di sisi kiri benar, sehingga M tampil."
  },
  {
    "id": "op18",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "int skor = 69;\nif ((skor += 5) >= 75) cout << \"Lulus\";\nelse cout << \"Ulang\";\ncout << \" \" << skor;\nApa outputnya?",
    "options": [
      "Ulang 75",
      "Lulus 75",
      "Ulang 74",
      "74 Lulus",
      "Ulang 69",
      "Lulus 69",
      "69 Ulang",
      "Lulus 74"
    ],
    "answer": 2,
    "explanation": "skor += 5 menjadikan skor 74. Karena 74 belum mencapai 75, output Ulang 74."
  },
  {
    "id": "op19",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "Seorang siswa menulis:\nif (password = 1234)\n  cout << \"Akses diterima\";\nelse\n  cout << \"Ditolak\";\nApa perbaikan yang benar jika tujuan kondisi adalah memeriksa apakah password sama dengan 1234?",
    "options": [
      "Hapus else",
      "Ganti if menjadi for",
      "Tambah titik koma setelah if",
      "Ganti password menjadi string tanpa tanda petik",
      "Ganti = menjadi ==",
      "Ganti = menjadi >=",
      "Ganti 1234 menjadi true",
      "Ganti cout menjadi cin"
    ],
    "answer": 4,
    "explanation": "= adalah assignment. Untuk menguji kesamaan, gunakan ==."
  },
  {
    "id": "op20",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "operator-percabangan",
    "category": "OPERATOR & PERCABANGAN",
    "difficulty": "susah",
    "question": "int x = 9, y = 4;\nif (x % 2 == 1) {\n  if (y % 2 == 0 && x > y) cout << \"P\";\n  else cout << \"Q\";\n} else cout << \"R\";\nApa outputnya?",
    "options": [
      "QR",
      "PR",
      "R",
      "Q",
      "Gagal karena modulus di if",
      "P",
      "PQ",
      "Tidak ada output"
    ],
    "answer": 5,
    "explanation": "x ganjil benar; y genap dan x>y juga benar, maka P dicetak."
  },
  {
    "id": "lp01",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "int total = 0;\nfor (int i = 1; i <= 4; i++) {\n  for (int j = 1; j <= i; j++) total += j;\n}\ncout << total;\nApa hasilnya?",
    "options": [
      "14",
      "12",
      "30",
      "10",
      "16",
      "20",
      "24",
      "40"
    ],
    "answer": 5,
    "explanation": "Jumlah tiap putaran luar adalah 1, 3, 6, dan 10. Totalnya 20."
  },
  {
    "id": "lp02",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "int jumlah = 0;\nfor (int i = 1; i <= 8; i++) {\n  if (i % 2 == 0) continue;\n  jumlah += i;\n}\ncout << jumlah;\nApa hasilnya?",
    "options": [
      "15",
      "36",
      "18",
      "16",
      "12",
      "8",
      "24",
      "20"
    ],
    "answer": 3,
    "explanation": "continue melewati bilangan genap. Yang dijumlahkan 1+3+5+7=16."
  },
  {
    "id": "lp03",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "int hitung = 0;\nfor (int i = 1; i <= 3; i++) {\n  for (int j = 1; j <= 4; j++) {\n    if (j == 3) break;\n    hitung++;\n  }\n}\ncout << hitung;\nApa hasil akhirnya?",
    "options": [
      "8",
      "9",
      "3",
      "7",
      "6",
      "2",
      "4",
      "12"
    ],
    "answer": 4,
    "explanation": "Pada setiap putaran luar, loop dalam hanya berjalan untuk j=1 dan j=2. Dua penambahan dikalikan tiga putaran menghasilkan 6."
  },
  {
    "id": "lp04",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "int jumlah = 0;\nfor (int i = 1; i <= 5; i++) {\n  if (i == 3) continue;\n  jumlah += i;\n}\ncout << jumlah;\nApa outputnya?",
    "options": [
      "12",
      "8",
      "13",
      "9",
      "15",
      "11",
      "14",
      "10"
    ],
    "answer": 0,
    "explanation": "Angka 3 dilewati. Jumlahnya 1+2+4+5=12."
  },
  {
    "id": "lp05",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "int n = 0;\nfor (int i = 1; i <= 5; i++) {\n  i++;\n  n += i;\n}\ncout << n;\nBerapa nilai n?",
    "options": [
      "12",
      "9",
      "10",
      "18",
      "14",
      "15",
      "6",
      "8"
    ],
    "answer": 0,
    "explanation": "Pada tiap putaran, i dinaikkan di dalam blok lalu dinaikkan lagi oleh bagian i++ for. Nilai yang dijumlahkan 2, 4, dan 6, total 12."
  },
  {
    "id": "lp06",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "int x = 20;\nwhile (x > 3) {\n  x -= 6;\n}\ncout << x;\nApa nilai akhir x?",
    "options": [
      "4",
      "14",
      "3",
      "6",
      "-4",
      "2",
      "0",
      "8"
    ],
    "answer": 5,
    "explanation": "x berubah 20→14→8→2. Saat x=2, kondisi x>3 salah dan loop berhenti."
  },
  {
    "id": "lp07",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "int i = 5;\nint jumlah = 0;\ndo {\n  jumlah += i;\n  i -= 2;\n} while (i > 0);\ncout << jumlah << \" \" << i;\nApa outputnya?",
    "options": [
      "5 -1",
      "9 -1",
      "7 -1",
      "9 0",
      "9 1",
      "5 0",
      "15 1",
      "15 -1"
    ],
    "answer": 1,
    "explanation": "Blok berjalan untuk i=5,3,1 sehingga jumlah=9. Setelah itu i menjadi -1 dan kondisi gagal."
  },
  {
    "id": "lp08",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "int total = 0;\nfor (int i = 1; i <= 3; i++) {\n  for (int j = 1; j <= 3; j++) {\n    if (i == j) total++;\n  }\n}\ncout << total;\nBerapa nilai total?",
    "options": [
      "6",
      "1",
      "4",
      "2",
      "9",
      "5",
      "3",
      "0"
    ],
    "answer": 6,
    "explanation": "total bertambah untuk pasangan (1,1), (2,2), dan (3,3). Hasilnya 3."
  },
  {
    "id": "lp09",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "for (int i = 1; i <= 3; i++) {\n  for (int j = 1; j <= 3; j++) cout << i + j << \" \";\n  cout << endl;\n}\nBerapa angka yang dicetak dan apa isi baris kedua?",
    "options": [
      "9 angka; baris kedua: 4 5 6",
      "9 angka; baris kedua: 3 4 5",
      "12 angka; baris kedua: 3 4 5",
      "9 angka; baris kedua: 2 4 6",
      "6 angka; baris kedua: 4 5 6",
      "6 angka; baris kedua: 3 4 5",
      "3 angka; baris kedua: 4 5 6",
      "9 angka; baris kedua: 2 3 4"
    ],
    "answer": 1,
    "explanation": "Loop luar 3 kali dan dalam 3 kali menghasilkan 9 angka. Pada i=2, hasilnya 3,4,5."
  },
  {
    "id": "lp10",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "int hasil = 1;\nfor (int i = 1; i <= 4; i++) {\n  hasil = hasil * 2 + i;\n}\ncout << hasil;\nApa nilai akhir hasil?",
    "options": [
      "25",
      "42",
      "36",
      "45",
      "33",
      "64",
      "40",
      "31"
    ],
    "answer": 1,
    "explanation": "Perubahan hasil: 1→3→8→19→42."
  },
  {
    "id": "lp11",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "int total = 0;\nfor (int i = 1; i <= 7; i++) {\n  if (i % 3 == 0) continue;\n  total += i;\n}\ncout << total;\nApa hasilnya?",
    "options": [
      "16",
      "14",
      "22",
      "19",
      "28",
      "18",
      "25",
      "21"
    ],
    "answer": 3,
    "explanation": "Bilangan 3 dan 6 dilewati. Jumlah 1+2+4+5+7=19."
  },
  {
    "id": "lp12",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "int x = 0;\nfor (int i = 1; i <= 5; i++) {\n  x += i;\n  if (x >= 6) break;\n}\ncout << x;\nBerapa nilai x saat loop berhenti?",
    "options": [
      "9",
      "15",
      "11",
      "10",
      "8",
      "5",
      "3",
      "6"
    ],
    "answer": 7,
    "explanation": "Setelah i=1,2,3, x berturut-turut 1,3,6. Saat mencapai 6, break menghentikan loop."
  },
  {
    "id": "lp13",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "int hasil = 0;\nfor (int i = 1; i <= 4; i++) {\n  for (int j = 1; j <= 4; j++) {\n    if (j > i) break;\n    hasil++;\n  }\n}\ncout << hasil;\nApa hasilnya?",
    "options": [
      "10",
      "12",
      "8",
      "14",
      "9",
      "4",
      "6",
      "16"
    ],
    "answer": 0,
    "explanation": "Loop dalam berjalan 1,2,3,dan 4 kali sesuai nilai i. Total 1+2+3+4=10."
  },
  {
    "id": "lp14",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "int total = 0;\nfor (int i = 2; i <= 10; i += 2) {\n  total += i / 2;\n}\ncout << total;\nApa hasilnya?",
    "options": [
      "18",
      "30",
      "12",
      "20",
      "15",
      "25",
      "14",
      "10"
    ],
    "answer": 4,
    "explanation": "Nilai yang dijumlahkan adalah 1+2+3+4+5=15."
  },
  {
    "id": "lp15",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "int i = 1, jumlah = 0;\nwhile (i <= 6) {\n  jumlah += i;\n  i += 2;\n}\ncout << jumlah << \" \" << i;\nApa outputnya?",
    "options": [
      "9 6",
      "7 9",
      "12 6",
      "15 7",
      "9 5",
      "12 7",
      "6 7",
      "9 7"
    ],
    "answer": 7,
    "explanation": "i yang diproses 1,3,5. Jumlah 9 dan setelah kenaikan terakhir i menjadi 7."
  },
  {
    "id": "lp16",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "int hitung = 0;\nfor (int i = 1; i <= 4; i++) {\n  if (i == 2) continue;\n  for (int j = 1; j <= 2; j++) hitung++;\n}\ncout << hitung;\nApa hasilnya?",
    "options": [
      "8",
      "6",
      "4",
      "2",
      "7",
      "5",
      "3",
      "10"
    ],
    "answer": 1,
    "explanation": "Putaran i=2 dilewati seluruhnya. Tiga putaran lainnya masing-masing menambah hitung dua kali, jadi 6."
  },
  {
    "id": "lp17",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "int n = 3;\nint total = 0;\ndo {\n  total += n;\n  n--;\n} while (n >= 1);\ncout << total << \" \" << n;\nApa hasilnya?",
    "options": [
      "6 1",
      "3 0",
      "0 0",
      "3 1",
      "6 -1",
      "9 -1",
      "6 0",
      "9 0"
    ],
    "answer": 6,
    "explanation": "Blok berjalan saat n=3,2,1. Total 6 dan setelah iterasi terakhir n menjadi 0."
  },
  {
    "id": "lp18",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "int jumlah = 0;\nfor (int i = 0; i < 10; i += 3) {\n  if (i % 2 == 0) jumlah += i;\n  else jumlah -= i;\n}\ncout << jumlah;\nApa hasil akhirnya?",
    "options": [
      "6",
      "-9",
      "-6",
      "12",
      "3",
      "9",
      "0",
      "-3"
    ],
    "answer": 2,
    "explanation": "i bernilai 0,3,6,9. Perubahan jumlah +0,−3,+6,−9 menghasilkan −6."
  },
  {
    "id": "lp19",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "int pola = 0;\nfor (int i = 1; i <= 4; i++) {\n  for (int j = 1; j <= i; j++) {\n    if ((i + j) % 2 == 0) pola++;\n  }\n}\ncout << pola;\nBerapa nilai pola?",
    "options": [
      "6",
      "5",
      "8",
      "7",
      "2",
      "4",
      "10",
      "3"
    ],
    "answer": 0,
    "explanation": "Jumlah pasangan dengan i+j genap untuk i=1..4 berturut-turut 1,1,2,2. Totalnya 6."
  },
  {
    "id": "lp20",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "perulangan",
    "category": "PERULANGAN",
    "difficulty": "susah",
    "question": "Kode berikut dimaksudkan menghitung jumlah bilangan ganjil 1 sampai 9, tetapi justru melewati bilangan ganjil:\nint total = 0;\nfor (int i = 1; i <= 9; i++) {\n  if (i % 2 != 0) continue;\n  total += i;\n}\ncout << total;\nPerbaikan agar hasilnya 25 adalah ....",
    "options": [
      "Mengubah kondisi continue menjadi i % 2 == 0",
      "Mengganti i++ menjadi i += 2 tanpa mengubah kondisi",
      "Mengubah batas loop menjadi i < 9",
      "Mengganti continue menjadi break",
      "Menginisialisasi total dengan 5",
      "Mengganti total += i menjadi total = i",
      "Mengubah i % 2 menjadi i / 2",
      "Mempertahankan kondisi i % 2 != 0"
    ],
    "answer": 0,
    "explanation": "Agar bilangan ganjil dijumlahkan, loop harus melewati bilangan genap. Kondisi continue harus benar saat i%2==0."
  },
  {
    "id": "db01",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "Program dimaksudkan menghitung luas persegi panjang:\nint panjang = 8;\nint lebar = 5;\nint luas = panjang + lebar;\ncout << luas;\nProgram berjalan tanpa error tetapi hasilnya salah. Perbaikan tepat adalah ....",
    "options": [
      "Mengganti lebar menjadi 8",
      "Mengganti cout menjadi cin",
      "Mengganti panjang menjadi 5",
      "Menghapus deklarasi luas",
      "Mengganti + menjadi * pada perhitungan luas",
      "Mengganti ; setelah luas menjadi :",
      "Menambahkan endl sebelum luas",
      "Mengganti int luas menjadi string"
    ],
    "answer": 4,
    "explanation": "Rumus luas persegi panjang adalah panjang dikali lebar, bukan dijumlahkan."
  },
  {
    "id": "db02",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "Program dimaksudkan menampilkan Lulus jika nilai minimal 75:\nint nilai = 80;\nif (nilai = 75) cout << \"Lulus\";\nelse cout << \"Remedial\";\nApa diagnosis dan perbaikan tepat?",
    "options": [
      "Hapus else karena if tidak boleh memakainya",
      "Tambahkan titik koma setelah if",
      "Kode benar karena = berarti lebih besar atau sama dengan",
      "Ganti cout menjadi cin",
      "Ubah nilai menjadi string",
      "Operator assignment mengubah nilai menjadi 75; ganti = menjadi >= untuk memeriksa batas minimal",
      "Ganti if menjadi while",
      "Ganti 75 menjadi 80"
    ],
    "answer": 5,
    "explanation": "Tanda = memberi nilai ke variabel, bukan membandingkan. Untuk syarat minimal 75, gunakan nilai >= 75."
  },
  {
    "id": "db03",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "Program menerima nilai valid dari 60 sampai 100:\nif (nilai >= 60 || nilai <= 100) cout << \"Valid\";\nMengapa nilai di luar rentang juga diterima dan apa perbaikannya?",
    "options": [
      "Operator || membuat salah satu syarat cukup benar; ganti dengan &&",
      "Gunakan = agar nilai ditetapkan",
      "Nilai 60 dan 100 harus dihapus",
      "Hapus kurung kondisi if",
      "Gunakan |||| agar kedua kondisi diperiksa",
      "Operator || harus diganti dengan !=",
      "Balik pembanding tetapi pertahankan ||",
      "Ganti int nilai menjadi bool"
    ],
    "answer": 0,
    "explanation": "Rentang membutuhkan dua syarat sekaligus: nilai>=60 dan nilai<=100. Gunakan &&."
  },
  {
    "id": "db04",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "int nilai = 50;\nif (nilai >= 75);\n  cout << \"Lulus\";\nHasil selalu menampilkan Lulus. Perbaikan paling kecil adalah ....",
    "options": [
      "Mengganti if menjadi switch",
      "Menambahkan titik koma setelah cout",
      "Menambahkan kurung siku pada kondisi",
      "Mengganti cout menjadi cin",
      "Mengganti >= menjadi <=",
      "Menambah else setelah cout",
      "Menghapus titik koma tepat setelah kondisi if",
      "Menghapus nilai=50"
    ],
    "answer": 6,
    "explanation": "Titik koma mengakhiri if dengan badan kosong. Hapus agar cout menjadi badan if."
  },
  {
    "id": "db05",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "Program dimaksudkan menampilkan 1 sampai 5 tetapi tidak pernah berhenti:\nint i = 1;\nwhile (i <= 5) {\n  cout << i;\n}\nApa perbaikan yang benar?",
    "options": [
      "Menambahkan break sebelum cout",
      "Menambahkan i++ di dalam loop agar penghitung berubah",
      "Menambahkan return 0 di setiap iterasi",
      "Mengganti <= menjadi ==",
      "Mengganti while menjadi if",
      "Menghapus cout agar kondisi berubah",
      "Mengganti i=1 menjadi i=5 saja",
      "Mengubah int i menjadi double"
    ],
    "answer": 1,
    "explanation": "i tidak pernah berubah sehingga i<=5 selalu benar. Tambahkan i++ setiap putaran."
  },
  {
    "id": "db06",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "Program menampilkan 1 sampai 5, tetapi angka 5 tidak muncul:\nfor (int i = 1; i < 5; i++) cout << i;\nApa penyebab dan perbaikannya?",
    "options": [
      "Kondisi berhenti sebelum 5; ubah i<5 menjadi i<=5",
      "Ganti for dengan switch",
      "Tambahkan break setelah cout",
      "cout harus sebelum for",
      "i++ membuat 5 dilewati; ganti i--",
      "Operator < tidak boleh dipakai di for",
      "Ubah int menjadi string",
      "Nilai awal harus 0 dan kondisi tetap <5"
    ],
    "answer": 0,
    "explanation": "Kondisi i<5 berhenti ketika i mencapai 5. Gunakan i<=5 agar 5 ikut dicetak."
  },
  {
    "id": "db07",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "int main() {\n  if (true) {\n    int skor = 90;\n  }\n  cout << skor;\n  return 0;\n}\nApa solusi agar skor bisa dipakai pada cout setelah blok if?",
    "options": [
      "Hapus kurung kurawal penutup main",
      "Pindahkan return 0 ke dalam if",
      "Ganti int skor menjadi bool",
      "Ganti if menjadi for",
      "Tambahkan endl setelah deklarasi",
      "Deklarasikan skor pada scope luar sebelum blok if",
      "Ganti cout menjadi cin",
      "Gunakan skor sebelum dideklarasikan"
    ],
    "answer": 5,
    "explanation": "skor hanya tersedia di blok if. Deklarasikan pada scope yang mencakup baris cout."
  },
  {
    "id": "db08",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "Program ingin menampilkan pasangan A dan B sebanyak tiga kali:\nfor (int i = 1; i <= 3; i++)\n  cout << \"A\";\n  cout << \"B\";\nPerbaikan yang tepat adalah ....",
    "options": [
      "Mengubah for menjadi if",
      "Memasukkan kedua perintah cout ke dalam satu blok { } milik for",
      "Menambahkan break setelah cout A",
      "Menghapus i++ agar loop menampilkan kedua huruf",
      "Memindahkan kedua cout ke luar for",
      "Mengganti cout B menjadi cin B",
      "Menghapus kondisi i<=3",
      "Menambahkan titik koma setelah kurung kurawal pembuka"
    ],
    "answer": 1,
    "explanation": "Tanpa kurung kurawal, hanya cout A menjadi badan loop. cout B berjalan sekali setelah loop."
  },
  {
    "id": "db09",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "Menu program seharusnya menampilkan hanya satu tindakan:\nswitch (menu) {\n  case 1: cout << \"Tambah\";\n  case 2: cout << \"Ubah\"; break;\n  default: cout << \"Keluar\";\n}\nJika menu=1 menghasilkan TambahUbah, perbaikannya adalah ....",
    "options": [
      "Menambahkan continue setelah case 1",
      "Mengganti case 2 menjadi default",
      "Menghapus break pada case 2",
      "Menambahkan break setelah cout pada case 1",
      "Menghapus kurung kurawal switch",
      "Memindahkan default sebelum case 1",
      "Mengubah menu menjadi string",
      "Mengganti switch menjadi while"
    ],
    "answer": 3,
    "explanation": "Tanpa break, alur dari case 1 jatuh ke case 2. Tambahkan break setelah Tambah."
  },
  {
    "id": "db10",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "int a = 5, b = 6;\ndouble rata = (a + b) / 2;\ncout << rata;\nMengapa hasilnya 5, bukan 5.5, dan apa perbaikan tepat?",
    "options": [
      "Gunakan modulus agar desimal muncul",
      "Ubah rata menjadi int",
      "a dan b harus string",
      "cout membulatkan semua double ke bawah",
      "double tidak mendukung pecahan",
      "Kurung pada a+b menyebabkan pembulatan",
      "Operator + harus diganti *",
      "Pembagian integer terjadi sebelum disimpan; gunakan pembagi 2.0"
    ],
    "answer": 7,
    "explanation": "Kedua operand pembagian adalah int. Pembagi 2.0 memaksa ekspresi floating-point."
  },
  {
    "id": "db11",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "Program harus membaca angka dari keyboard:\nint angka;\ncout >> angka;\nApa perubahan yang benar?",
    "options": [
      "Mengganti int menjadi bool",
      "Mengganti cout menjadi endl",
      "Mengganti cout >> angka menjadi cin >> angka",
      "Menghapus deklarasi int angka",
      "Mengganti >> menjadi ==",
      "Menggunakan return angka untuk membaca input",
      "Mengganti angka menjadi cout",
      "Mengganti >> menjadi << tetapi tetap cout"
    ],
    "answer": 2,
    "explanation": "cin digunakan untuk membaca input dan operator >> menyimpan input ke variabel."
  },
  {
    "id": "db12",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "int jumlah = 10;\ncout << jmlah;\nApa perbaikan paling tepat tanpa mengubah maksud program?",
    "options": [
      "Mengubah int menjadi double",
      "Mengganti cout menjadi cin",
      "Mengganti semua huruf menjadi kapital",
      "Menambahkan return jumlah sebelum cout",
      "Mengganti jmlah menjadi jumlah pada cout",
      "Menambah using namespace std di bawah cout",
      "Mengganti titik koma menjadi koma",
      "Mengganti jumlah menjadi jmlah pada deklarasi dan semua pemakaian"
    ],
    "answer": 4,
    "explanation": "Nama variabel pada cout salah ketik. Gunakan identifier yang dideklarasikan, yaitu jumlah."
  },
  {
    "id": "db13",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "#include <iostream>\nusing namespace std;\nint main() {\n  cout << \"Selesai\";\n  return 0;\nApa kesalahan struktur yang membuat program belum lengkap?",
    "options": [
      "Header iostream harus setelah main",
      "String harus memakai petik tunggal",
      "using namespace std harus setelah return",
      "main harus diganti start",
      "return 0 harus dihapus",
      "cout harus diganti cin",
      "Kurung kurawal pembuka diganti kurung siku",
      "Kurung kurawal penutup fungsi main belum ada"
    ],
    "answer": 7,
    "explanation": "Fungsi main dibuka dengan { tetapi belum ditutup dengan }. Tambahkan } setelah return 0;."
  },
  {
    "id": "db14",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "Kode dimaksudkan menampilkan Remedial jika nilai<75, selain itu Lulus:\nif (nilai < 75);\n  cout << \"Remedial\";\nelse\n  cout << \"Lulus\";\nApa perbaikan terbaik?",
    "options": [
      "Memindahkan else sebelum cout Remedial",
      "Menghapus cout Lulus",
      "Menambahkan titik koma setelah else",
      "Mengganti nilai menjadi string",
      "Mengganti < menjadi > dan mempertahankan titik koma",
      "Menghapus titik koma setelah kondisi if agar else memiliki pasangan",
      "Mengganti if menjadi switch tanpa case",
      "Menambahkan return 0 sebelum if"
    ],
    "answer": 5,
    "explanation": "Titik koma mengakhiri if terlalu awal, sehingga else tidak memiliki pasangan if. Hapus titik koma tersebut."
  },
  {
    "id": "db15",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "Program dimaksudkan mencetak angka 1 sampai 5 kecuali 3:\nint i = 1;\nwhile (i <= 5) {\n  if (i == 3) continue;\n  cout << i << \" \";\n  i++;\n}\nMengapa program macet pada i=3 dan bagaimana memperbaikinya?",
    "options": [
      "Ubah kondisi menjadi i<3",
      "cout menyebabkan loop terkunci; hapus cout",
      "Tambahkan i-- setelah continue",
      "continue menghentikan seluruh program; ganti dengan break",
      "Ubah while menjadi switch",
      "i harus double",
      "Ganti i==3 menjadi i=3",
      "continue melewati i++; pindahkan kenaikan sebelum kondisi continue atau gunakan kenaikan pada bagian for"
    ],
    "answer": 7,
    "explanation": "Saat i=3, continue melompati i++. Nilai tetap 3 dan loop terus mengulang. Pastikan penghitung tetap naik sebelum continue."
  },
  {
    "id": "db16",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "Kode dimaksudkan menjumlahkan 1 sampai 5:\nint total;\nfor (int i = 1; i <= 5; i++) total += i;\ncout << total;\nApa masalah utama dan perbaikannya?",
    "options": [
      "cout harus di dalam loop",
      "Ubah += menjadi ==",
      "Hapus kondisi i<=5",
      "Tambahkan return total di awal",
      "for tidak boleh menjumlahkan variabel",
      "total belum diinisialisasi; deklarasikan int total = 0",
      "Variabel i harus dideklarasikan sebelum total",
      "Ubah total menjadi bool"
    ],
    "answer": 5,
    "explanation": "Variabel lokal total belum memiliki nilai awal. Accumulator harus dimulai dari 0."
  },
  {
    "id": "db17",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "Program ingin menukar nilai a dan b:\nint a = 4, b = 9, temp;\ntemp = a;\na = b;\nb = a;\ncout << a << \" \" << b;\nMengapa hasilnya 9 9 dan bukan 9 4?",
    "options": [
      "temp harus string",
      "Langkah pertama harus temp=b",
      "Nilai lama a tersimpan di temp, tetapi langkah terakhir harus b = temp",
      "temp harus diisi setelah a=b",
      "Gunakan == untuk menukar nilai",
      "Hapus deklarasi temp",
      "cout menampilkan variabel terakhir dua kali",
      "Nilai a dan b tidak dapat ditukar dengan int"
    ],
    "answer": 2,
    "explanation": "Setelah a=b, nilai lama a masih ada di temp. b harus menerima temp, bukan nilai a yang sudah berubah."
  },
  {
    "id": "db18",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "Program dimaksudkan menampilkan hasil bagi lalu sisa:\nint a = 20, b = 6;\ncout << a / b << \" \" << a % b;\nSiswa justru menulis cout << a % b << \" \" << a / b;. Apa masalahnya?",
    "options": [
      "cout tidak dapat memuat dua ekspresi",
      "Operator % tidak dapat digunakan pada int",
      "cout wajib memakai endl di antara dua nilai",
      "Operator / dan % menghasilkan nilai sama",
      "20/6 menghasilkan 6",
      "Program mencetak 20 dan 6",
      "Urutan output tertukar; yang diharapkan 3 lalu 2, bukan 2 lalu 3",
      "b harus double"
    ],
    "answer": 6,
    "explanation": "20/6 menghasilkan 3 dan 20%6 menghasilkan 2. Urutan ekspresi yang ditukar menghasilkan output 2 3."
  },
  {
    "id": "db19",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "Pengguna memasukkan nama lengkap Siti Aminah. Program harus menyimpan seluruh nama:\nstring nama;\ncin >> nama;\ncout << nama;\nMengapa hanya Siti yang tersimpan dan apa perbaikannya?",
    "options": [
      "string hanya menyimpan satu kata; gunakan dua char",
      "cin hanya menerima huruf kapital",
      "Gunakan cin << nama",
      "Ubah string menjadi int",
      "cout menghapus kata kedua; gunakan endl",
      "cin >> berhenti pada spasi; gunakan getline(cin, nama)",
      "Pengguna harus mengetik tanda petik",
      "Gunakan return nama untuk membaca baris"
    ],
    "answer": 5,
    "explanation": "cin>> membaca satu token sampai whitespace. getline membaca seluruh baris termasuk spasi."
  },
  {
    "id": "db20",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
    "question": "int nilai = 80;\nif (nilai >= 75)\n  cout << \"Lulus\";\n  cout << \"Sertifikat\";\nelse\n  cout << \"Remedial\";\nCompiler bermasalah pada else. Perbaikan agar Lulus dan Sertifikat tampil hanya jika nilai memenuhi syarat adalah ....",
    "options": [
      "Menambahkan titik koma setelah else",
      "Mengubah kedua cout menjadi cin",
      "Mengganti if menjadi dua if terpisah",
      "Mengganti >= menjadi =",
      "Menambahkan kurung kurawal pada if untuk membungkus kedua perintah cout",
      "Memindahkan else ke awal program",
      "Menghapus kurung kurawal penutup main",
      "Menghapus cout Sertifikat karena if hanya boleh satu cout"
    ],
    "answer": 4,
    "explanation": "Tanpa kurung kurawal hanya cout Lulus menjadi badan if. cout Sertifikat berdiri sendiri dan membuat else tidak memiliki pasangan. Bungkus dua cout dengan { }."
  }
];
