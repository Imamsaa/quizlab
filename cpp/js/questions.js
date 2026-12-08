/* QuizLab C++ — Tantangan lanjutan. Semua soal SUSAH dengan opsi A-H. Benar +21, salah -3, kosong 0. */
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
      "Gagal karena cout harus ditulis tanpa std::",
      "Berhasil dikompilasi dan menampilkan 12",
      "Gagal karena using namespace std wajib",
      "Berhasil tetapi tidak menampilkan apa pun",
      "Gagal karena main harus bertipe void",
      "Menampilkan 7 lalu 5 pada baris berbeda",
      "Gagal karena return harus sebelum cout",
      "Menampilkan teks literal nilai + 5"
    ],
    "answer": 1,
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
      "12 16",
      "16 16",
      "16 12",
      "12 12",
      "4 12",
      "16 4",
      "12 4",
      "Gagal karena nilai tidak dapat dipakai di blok dalam"
    ],
    "answer": 2,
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
      "X",
      "Y",
      "XY",
      "Tidak ada keluaran karena else milik if pertama",
      "Program gagal dikompilasi",
      "X dan Y pada baris berbeda",
      "Y lalu X",
      "Program masuk infinite loop"
    ],
    "answer": 1,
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
      "Output AB",
      "Output B",
      "Program gagal dikompilasi karena cout setelah return dilarang",
      "Hanya A yang tampil karena return mengakhiri fungsi",
      "Hanya B yang tampil",
      "Program menampilkan A dan B dua kali",
      "Output tidak dapat ditentukan",
      "Program mengulang fungsi main"
    ],
    "answer": 3,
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
      "int tidak boleh berisi 80",
      "Variabel skor dideklarasikan dua kali pada scope yang sama",
      "cout tidak dapat menampilkan int",
      "Nama variabel harus kapital",
      "Variabel wajib bertipe double",
      "Nilai 90 harus string",
      "return 0 harus sebelum deklarasi",
      "Variabel lokal tidak boleh dibuat di main"
    ],
    "answer": 1,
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
      "Mulai Rahasia Selesai",
      "Mulai lalu Selesai pada baris baru",
      "MulaiSelesai",
      "Rahasia",
      "SelesaiMulai",
      "MulaiSelesaiRahasia",
      "Tidak ada keluaran",
      "Gagal karena komentar berada di main"
    ],
    "answer": 2,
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
      "Menghapus { setelah if dan mengganti else menjadi for",
      "Memindahkan return 0 di antara if dan else",
      "Mengganti >= menjadi =",
      "Menambahkan ; setelah else",
      "Menghapus kurung penutup main",
      "Memindahkan cout Remedial sebelum else",
      "Mengganti nilai menjadi string"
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
      "55",
      "99",
      "95",
      "59",
      "Gagal karena angka dideklarasikan dua kali",
      "Menampilkan 5 saja",
      "Menampilkan 9 saja",
      "Blok tambahan tidak boleh dibuat"
    ],
    "answer": 2,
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
      "ABCD dalam satu baris",
      "A lalu B pada baris kedua, CD pada baris ketiga",
      "AB pada baris pertama dan CD pada baris kedua",
      "A pada baris pertama, BCD pada baris kedua",
      "AB, C, dan D masing-masing baris baru",
      "DCBA",
      "Hanya ABC",
      "Hanya AB"
    ],
    "answer": 2,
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
      "3",
      "5",
      "7",
      "10",
      "6",
      "13",
      "Gagal karena y hanya lokal",
      "5 lalu 10"
    ],
    "answer": 3,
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
      "nilai dan Nilai dianggap dua identifier berbeda",
      "int harus dicetak memakai cin",
      "cout hanya menerima huruf kecil",
      "Nama variabel maksimal lima karakter",
      "Nilai harus bertipe string",
      "Identifier harus diawali angka",
      "C++ tidak mendukung variabel lokal",
      "return 0 harus sebelum cout"
    ],
    "answer": 0,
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
      "223",
      "323",
      "233",
      "23",
      "32",
      "Gagal karena blok terpisah",
      "Gagal karena dua cout"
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
      "Berhasil dan menampilkan 10",
      "Berhasil tetapi output kosong",
      "Gagal karena poin berada di luar scope saat dipanggil",
      "Gagal karena blok tambahan tidak boleh ada",
      "Berhasil dan menampilkan 0",
      "Menampilkan alamat memori poin",
      "Gagal karena int tidak boleh di blok",
      "Berhasil jika ditambah endl"
    ],
    "answer": 2,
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
      "Nilai=10;Selesai",
      "Nilai= 10 ; Selesai",
      "Nilai=10 lalu Selesai pada baris baru",
      "10;Nilai=Selesai",
      "Nilai=;10Selesai",
      "Gagal karena cout beda blok",
      "Nilai=10; lalu Selesai pada baris baru",
      "Nilai=10Selesai;"
    ],
    "answer": 0,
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
      "Lulus hanya tampil jika nilai minimal 75",
      "Blok if kosong karena titik koma mengakhiri if; blok sesudahnya berjalan tanpa syarat",
      "Gagal dikompilasi karena titik koma setelah if",
      "Menampilkan Remedial",
      "Loop berjalan terus",
      "Blok setelah if tidak pernah berjalan",
      "Compiler menganggap blok sebagai komentar",
      "Output bergantung nilai sebelumnya"
    ],
    "answer": 1,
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
      "20 4",
      "20 6",
      "7 6",
      "20 20",
      "6 20",
      "4 20",
      "Gagal karena x dideklarasikan ulang",
      "Gagal karena y tidak dapat dipakai"
    ],
    "answer": 1,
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
      "Gagal karena using namespace harus selalu di luar main",
      "Berhasil karena using namespace boleh berada dalam block scope",
      "Gagal karena cout harus std::cout walaupun namespace sudah digunakan",
      "Berhasil tetapi output kosong",
      "Gagal karena main harus void",
      "Menampilkan teks using namespace std",
      "iostream tidak menyediakan cout",
      "return 0 harus di atas"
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
      "total dideklarasikan pada scope main, sedangkan tambahan hanya di scope loop",
      "semua variabel dalam for menjadi global",
      "int selalu hidup sampai komputer mati",
      "cout memperpanjang masa hidup variabel",
      "total dan tambahan berada pada scope yang sama",
      "for menghapus aturan scope",
      "return 0 membuat semua variabel aktif",
      "total merupakan kata kunci C++"
    ],
    "answer": 0,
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
      "ABCDE",
      "ACBDE",
      "ABDEC",
      "EDCBA",
      "ABCD",
      "ACE",
      "ABCED",
      "Gagal karena blok bersarang"
    ],
    "answer": 0,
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
      "Mengganti std::cout menjadi cin",
      "Menghapus int main dan memindahkan kode ke luar fungsi",
      "Menambahkan using namespace std tanpa mengubah titik koma",
      "Mengubah nilai menjadi string",
      "Memindahkan include ke dalam main",
      "Menambahkan else setelah cout",
      "Menghapus kurung penutup"
    ],
    "answer": 0,
    "explanation": "Deklarasi nilai dan return 0 wajib diakhiri titik koma. std::cout sudah benar."
  },
  {
    "id": "db01",
    "chapter": "C++ — Praktik Struktur, Pembuatan, dan Debugging",
    "topicId": "debugging",
    "category": "DEBUGGING KODE",
    "difficulty": "susah",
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
    "difficulty": "susah",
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
    "difficulty": "susah",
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
    "difficulty": "susah",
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
    "difficulty": "susah",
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
    "difficulty": "susah",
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
    "difficulty": "susah",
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
    "difficulty": "susah",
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
    "difficulty": "susah",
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
    "difficulty": "susah",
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
    "difficulty": "susah",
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
    "difficulty": "susah",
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
    "difficulty": "susah",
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
    "difficulty": "susah",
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
    "difficulty": "susah",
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
  },
  {
    "id": "io01",
    "chapter": "C++ — Analisis Kode dan Debugging Lanjutan",
    "topicId": "input-output",
    "category": "INPUT & OUTPUT",
    "difficulty": "susah",
    "question": "Pengguna memasukkan 8 3 5.\nint a, b, c;\ncin >> a >> b >> c;\na = a + b;\nb = a - c;\nc = a + b + c;\ncout << a << \" \" << b << \" \" << c;\nApa outputnya?",
    "options": [
      "11 6 22",
      "11 3 19",
      "8 6 22",
      "11 8 24",
      "11 6 19",
      "8 3 16",
      "16 6 22",
      "11 14 30"
    ],
    "answer": 0,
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
      "35",
      "32",
      "25",
      "17",
      "27",
      "22",
      "30",
      "37"
    ],
    "answer": 1,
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
      "2.5 2.5",
      "2 2.5",
      "2.5 2",
      "2 2",
      "3 2.5",
      "2 3",
      "5 2.5",
      "Error karena int dan double tidak dapat digabung"
    ],
    "answer": 1,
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
      "80",
      "80.5",
      "240",
      "70",
      "90",
      "26",
      "80.333",
      "Program gagal karena rata bertipe double"
    ],
    "answer": 0,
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
      "9 14",
      "14 14",
      "9 9",
      "23 14",
      "5 9",
      "9 5",
      "Gagal karena temp belum memiliki nilai awal"
    ],
    "answer": 1,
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
      "4 7",
      "2 7",
      "4 2",
      "7 2",
      "2 4",
      "7 7",
      "472",
      "Gagal karena a dibaca dua kali"
    ],
    "answer": 1,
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
      "Budi Santoso 8A",
      "Budi",
      "Santoso",
      "8A",
      "Budi Santoso",
      "Input gagal karena ada spasi",
      "Seluruh teks tanpa spasi",
      "Nama"
    ],
    "answer": 1,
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
      "6",
      "7",
      "10",
      "15",
      "3",
      "9",
      "4"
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
      "6 7 9",
      "5 7 8",
      "6 8 9",
      "5 8 9",
      "6 7 8",
      "4 7 8",
      "6 9 9",
      "5 7 9"
    ],
    "answer": 0,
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
      "4 3 31",
      "4 3 12",
      "3 4 31",
      "4 4 35",
      "5 3 34",
      "3 1 22",
      "4 3 19",
      "4 2 27"
    ],
    "answer": 0,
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
      "9 4",
      "4 9",
      "5 13",
      "13 5",
      "4 4",
      "9 9",
      "13 9",
      "5 4"
    ],
    "answer": 1,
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
      "3",
      "4",
      "5",
      "7",
      "8",
      "3.5",
      "2",
      "1"
    ],
    "answer": 1,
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
      "33750",
      "37500",
      "35000",
      "32500",
      "30000",
      "36250",
      "11250",
      "12500"
    ],
    "answer": 0,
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
      "3 2",
      "4 3",
      "1 4",
      "4 5",
      "2 3",
      "3 5",
      "5 4",
      "0 4"
    ],
    "answer": 0,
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
      "24 20",
      "20 24",
      "10 20",
      "24 10",
      "12 20",
      "24 12",
      "20 10",
      "10 24"
    ],
    "answer": 0,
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
      "Mengubah pembagi menjadi 2.0",
      "Mengubah hasil menjadi int",
      "Mengganti / menjadi %",
      "Menghapus kurung a+b",
      "Mengubah a dan b menjadi string",
      "Mengganti cout menjadi cin",
      "Menggunakan == sebagai pembagian",
      "Menambahkan endl setelah deklarasi"
    ],
    "answer": 0,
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
      "21 16 13",
      "17 15 12",
      "15 10 7",
      "17 12 7",
      "10 5 2",
      "21 12 9",
      "17 10 7"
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
      "94 4",
      "94 6",
      "86 8",
      "92 2",
      "95 5",
      "94 8",
      "86 6",
      "96 4"
    ],
    "answer": 0,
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
      "20 karena hasil bagi dikali kembali lalu ditambah sisa",
      "18 karena bagian sisa diabaikan",
      "24 karena 3*6+6",
      "3 karena hanya hasil bagi dipakai",
      "2 karena hanya sisa dipakai",
      "120 karena a dikali b",
      "26 karena a ditambah b",
      "0 karena pembagian integer selalu dibulatkan ke nol"
    ],
    "answer": 0,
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
      "49 7 0",
      "49 0 7",
      "7 49 0",
      "49 7 7",
      "14 7 0",
      "49 1 42",
      "7 7 7",
      "0 7 49"
    ],
    "answer": 0,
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
      "A",
      "B",
      "AB",
      "Tidak ada output",
      "Gagal karena && dan || tidak boleh digabung",
      "Infinite loop",
      "Output 8",
      "Compiler tidak dapat menentukan prioritas"
    ],
    "answer": 0,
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
      "Kondisi pertama sudah benar sehingga cabang berikutnya dilewati",
      "88 dianggap lebih kecil dari 70",
      "else if selalu berjalan setelah if",
      "C++ memeriksa kondisi dari bawah ke atas",
      "int tidak dapat masuk kategori B",
      "Operator >= sama dengan <=",
      "cout pertama menghentikan program",
      "Semua cabang if selalu dijalankan"
    ],
    "answer": 0,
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
      "P",
      "Q",
      "R",
      "PQ",
      "PR",
      "QR",
      "Tidak ada output",
      "Gagal karena nested if"
    ],
    "answer": 0,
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
      "A",
      "B",
      "BC",
      "BCD",
      "ABC",
      "C",
      "D",
      "ABCD"
    ],
    "answer": 2,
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
      "Pilih",
      "PilihUbah",
      "Ubah",
      "Keluar",
      "PilihKeluar",
      "Tidak ada output",
      "Gagal karena break di dalam if",
      "Program mengulang case 1"
    ],
    "answer": 0,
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
      "Y",
      "Z",
      "XY",
      "YZ",
      "XZ",
      "Tidak ada output",
      "Gagal karena ekspresi aritmetika"
    ],
    "answer": 1,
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
      "Lulus",
      "Tidak hadir",
      "Remedial",
      "LulusRemedial",
      "Tidak ada output",
      "Gagal karena bool dibandingkan true",
      "true",
      "75"
    ],
    "answer": 0,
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
      "nilai >= 60 && nilai <= 100",
      "nilai > 60 || nilai < 100",
      "nilai >= 60 || nilai <= 100",
      "nilai > 60 && nilai < 100",
      "nilai < 60 && nilai > 100",
      "nilai == 60 || nilai == 100",
      "nilai != 59 || nilai != 101",
      "!(nilai < 60 && nilai > 100)"
    ],
    "answer": 0,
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
      "x >= 5 && x <= 12",
      "x >= 5 || x <= 12",
      "x < 5 && x > 12",
      "x <= 5 && x >= 12",
      "x == 5 || x == 12",
      "x != 5 && x != 12",
      "!(x < 5) || !(x > 12)",
      "x > 5 && x < 12"
    ],
    "answer": 0,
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
      "YA",
      "TIDAK",
      "YATIDAK",
      "true",
      "false",
      "Gagal karena bool memakai !",
      "Tidak ada output",
      "Bergantung compiler"
    ],
    "answer": 0,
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
      "true",
      "false",
      "13",
      "14",
      "2",
      "4",
      "Gagal karena bool menyimpan ekspresi",
      "Tidak dapat ditentukan"
    ],
    "answer": 0,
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
      "B 7",
      "A 6",
      "C 7",
      "B 6",
      "A 7",
      "C 6",
      "AB 7",
      "Gagal karena x++ di kondisi"
    ],
    "answer": 0,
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
      "A",
      "AB",
      "ABC",
      "C",
      "B",
      "AC",
      "BC",
      "Tidak ada output"
    ],
    "answer": 2,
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
      "20",
      "30",
      "2030",
      "2040",
      "10",
      "3040",
      "40",
      "102030"
    ],
    "answer": 2,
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
      "14",
      "7",
      "17",
      "20",
      "10",
      "12",
      "5",
      "13"
    ],
    "answer": 0,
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
      "nilai >= 80 || hadir >= 90",
      "nilai > 80 && hadir > 90",
      "nilai <= 80 && hadir <= 90",
      "nilai == 80 || hadir == 90",
      "!(nilai < 80 || hadir < 90) == false",
      "nilai >= 90 && hadir >= 80",
      "nilai > 80 || hadir > 90"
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
      "N",
      "MN",
      "4",
      "10",
      "Gagal karena prioritas operator ambigu",
      "Tidak ada output",
      "Berubah setiap dijalankan"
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
      "Ulang 74",
      "Lulus 74",
      "Lulus 69",
      "Ulang 69",
      "Lulus 75",
      "Ulang 75",
      "74 Lulus",
      "69 Ulang"
    ],
    "answer": 0,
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
      "Ganti = menjadi ==",
      "Ganti = menjadi >=",
      "Ganti if menjadi for",
      "Ganti password menjadi string tanpa tanda petik",
      "Hapus else",
      "Tambah titik koma setelah if",
      "Ganti cout menjadi cin",
      "Ganti 1234 menjadi true"
    ],
    "answer": 0,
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
      "P",
      "Q",
      "R",
      "PQ",
      "PR",
      "QR",
      "Tidak ada output",
      "Gagal karena modulus di if"
    ],
    "answer": 0,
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
      "20",
      "10",
      "16",
      "30",
      "24",
      "40",
      "14",
      "12"
    ],
    "answer": 0,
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
      "16",
      "20",
      "36",
      "8",
      "12",
      "15",
      "18",
      "24"
    ],
    "answer": 0,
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
      "6",
      "9",
      "12",
      "3",
      "4",
      "8",
      "2",
      "7"
    ],
    "answer": 0,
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
      "15",
      "9",
      "10",
      "8",
      "11",
      "13",
      "14"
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
      "9",
      "12",
      "15",
      "6",
      "8",
      "10",
      "14",
      "18"
    ],
    "answer": 1,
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
      "2",
      "8",
      "14",
      "0",
      "4",
      "6",
      "3",
      "-4"
    ],
    "answer": 0,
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
      "9 -1",
      "15 -1",
      "9 1",
      "5 -1",
      "15 1",
      "7 -1",
      "9 0",
      "5 0"
    ],
    "answer": 0,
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
      "3",
      "6",
      "9",
      "1",
      "2",
      "4",
      "5",
      "0"
    ],
    "answer": 0,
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
      "9 angka; baris kedua: 3 4 5",
      "6 angka; baris kedua: 3 4 5",
      "9 angka; baris kedua: 2 3 4",
      "3 angka; baris kedua: 4 5 6",
      "9 angka; baris kedua: 4 5 6",
      "12 angka; baris kedua: 3 4 5",
      "9 angka; baris kedua: 2 4 6",
      "6 angka; baris kedua: 4 5 6"
    ],
    "answer": 0,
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
      "42",
      "31",
      "36",
      "40",
      "45",
      "25",
      "33",
      "64"
    ],
    "answer": 0,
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
      "19",
      "28",
      "16",
      "21",
      "18",
      "22",
      "25",
      "14"
    ],
    "answer": 0,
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
      "6",
      "10",
      "15",
      "3",
      "5",
      "8",
      "9",
      "11"
    ],
    "answer": 0,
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
      "16",
      "12",
      "8",
      "6",
      "4",
      "14",
      "9"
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
      "15",
      "30",
      "20",
      "10",
      "12",
      "14",
      "18",
      "25"
    ],
    "answer": 0,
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
      "9 7",
      "12 7",
      "9 6",
      "6 7",
      "12 6",
      "15 7",
      "9 5",
      "7 9"
    ],
    "answer": 0,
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
      "6",
      "8",
      "4",
      "5",
      "7",
      "2",
      "3",
      "10"
    ],
    "answer": 0,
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
      "6 0",
      "9 0",
      "6 1",
      "3 0",
      "9 -1",
      "3 1",
      "6 -1",
      "0 0"
    ],
    "answer": 0,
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
      "-3",
      "3",
      "0",
      "-6",
      "6",
      "9",
      "-9",
      "12"
    ],
    "answer": 3,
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
      "4",
      "8",
      "10",
      "5",
      "7",
      "3",
      "2"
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
      "Mempertahankan kondisi i % 2 != 0",
      "Mengganti total += i menjadi total = i",
      "Mengganti i++ menjadi i += 2 tanpa mengubah kondisi",
      "Mengubah batas loop menjadi i < 9",
      "Mengganti continue menjadi break",
      "Mengubah i % 2 menjadi i / 2",
      "Menginisialisasi total dengan 5"
    ],
    "answer": 0,
    "explanation": "Agar bilangan ganjil dijumlahkan, loop harus melewati bilangan genap. Kondisi continue harus benar saat i%2==0."
  }
];
