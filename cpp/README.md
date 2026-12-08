# QuizLab C++

Varian QuizLab untuk latihan praktik pemrograman C++ tingkat SMP, dengan fokus membaca struktur, menyusun program, menelusuri alur kode, dan melakukan debugging.

## Materi

1. **Dasar Program C++** — struktur program, `#include <iostream>`, `main()`, `cout`, `cin`, `endl`, komentar, tanda kurung kurawal, dan `return 0`.
2. **Variabel, Tipe Data, dan Operator** — `int`, `float`, `double`, `char`, `string`, `bool`, operator aritmetika, perbandingan, logika, modulus, dan assignment.
3. **Percabangan** — `if`, `if-else`, `else if`, nested if, `switch-case`, `break`, dan `default`.
4. **Perulangan** — `for`, `while`, `do-while`, accumulator, nested loop, `break`, dan `continue`.

## Menjalankan

Buka folder `cpp/` melalui GitHub Pages atau jalankan `cpp/index.html` dengan Live Server.

- Bank soal: `cpp/js/questions.js`
- Mesin CBT: `cpp/js/app.js`
- Tampilan: `cpp/css/`
- Ikon: `cpp/assets/icons.svg`

## Konfigurasi ujian

Bank berisi 100 soal yang dibagi menjadi lima fokus: struktur program, input/output dan variabel, operator dan percabangan, perulangan, serta debugging. Satu sesi menggunakan seluruh 100 soal dengan durasi maksimal 120 menit. Urutan soal dan pilihan jawaban diacak.

Tidak ada batas tanggal atau jadwal penutupan akses. Peserta dapat membuka dan mengerjakan kuis kapan saja. Setiap sesi memiliki timer maksimal **120 menit** sejak tombol Mulai Ujian ditekan.

## Pilihan jawaban dan penilaian

Setiap soal memiliki delapan opsi jawaban (A–H). Tingkat kesulitan terdiri dari **Mudah**, **Medium**, dan **Susah**.

| Tingkat | Jawaban benar | Jawaban salah |
|---|---:|---:|
| Mudah | +7 | -1 |
| Medium | +14 | -2 |
| Susah | +21 | -3 |

Jawaban kosong bernilai 0. Nilai akhir dikonversi ke skala 0–100 berdasarkan total poin maksimum sesi. Untuk komposisi 25 mudah, 50 medium, dan 25 susah, poin maksimum adalah 1.400.

## Google Sheets

QuizLab C++ menggunakan URL Google Apps Script yang sama dengan QuizLab utama dan QuizLab Word. Data yang dikirim tetap nama peserta, waktu submit server, dan nilai akhir. Tidak ada Apps Script baru dan tidak ada perubahan pada `../apps-script/Code.gs`.
