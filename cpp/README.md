# QuizLab C++

Varian QuizLab untuk tantangan lanjutan pemrograman C++ tingkat SMP. Soal menekankan penelusuran eksekusi kode, analisis kondisi bertingkat, perulangan bersarang, evaluasi ekspresi, dan diagnosis bug.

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

Bank berisi 100 soal tantangan lanjutan yang dibagi menjadi lima fokus: struktur program, input/output dan variabel, operator dan percabangan, perulangan, serta debugging. Soal berfokus pada tracing beberapa langkah, kombinasi kondisi, scope, pembaruan variabel, break/continue, dan diagnosis kesalahan kompilasi maupun logika. Satu sesi menggunakan seluruh 100 soal dengan durasi maksimal 120 menit. Urutan soal dan pilihan jawaban diacak.

Tidak ada batas tanggal atau jadwal penutupan akses. Peserta dapat membuka dan mengerjakan kuis kapan saja. Setiap sesi memiliki timer maksimal **120 menit** sejak tombol Mulai Ujian ditekan.

## Pilihan jawaban dan penilaian

Setiap soal memiliki delapan opsi jawaban (A–H). **Seluruh 100 soal dikategorikan Susah** dan dibagi rata ke lima fokus materi, masing-masing 20 soal.

| Tingkat | Jumlah | Jawaban benar | Jawaban salah | Kosong |
|---|---:|---:|---:|---:|
| Susah | 100 | +21 | -3 | 0 |

Poin maksimum sesi adalah **2.100**. Nilai akhir dikonversi ke skala 0–100 dengan rumus: `max(0, min(100, poin_diperoleh / 2100 * 100))`. Dengan delapan opsi jawaban, tebakan acak memiliki nilai harapan nol poin sebelum pembulatan.

## Google Sheets

QuizLab C++ menggunakan URL Google Apps Script yang sama dengan QuizLab utama dan QuizLab Word. Data yang dikirim tetap nama peserta, waktu submit server, dan nilai akhir. Tidak ada Apps Script baru dan tidak ada perubahan pada `../apps-script/Code.gs`.
