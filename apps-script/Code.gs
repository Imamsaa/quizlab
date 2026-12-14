/**
 * QuizLab -> Google Sheets
 *
 * Remidi ASAS menulis ke satu spreadsheet dengan sheet terpisah:
 * - 9A Informatika
 * - 9B Informatika
 * - 8B Informatika
 * - 7B Informatika
 * - 7B KKA
 * - 7A KKA (program TCP/ICP tercatat pada kolom Program)
 *
 * Hasil dari modul QuizLab utama yang hanya mengirim name dan score
 * tetap diterima di sheet lama "Hasil QuizLab" agar integrasi lama tidak putus.
 */

const SPREADSHEET_ID = ''; // Isi hanya jika project Apps Script dibuat secara standalone.

const LEGACY_SHEET_NAME = 'Hasil QuizLab';
const REMIDI_DEADLINE_ISO = '2026-12-15T18:00:00+07:00';
const REMIDI_SUBMISSION_GRACE_MS = 2 * 60 * 1000; // Waktu toleransi pengiriman otomatis/jaringan.

const RESULT_SHEETS = [
  { key: '9A|Informatika', name: '9A Informatika' },
  { key: '9B|Informatika', name: '9B Informatika' },
  { key: '8B|Informatika', name: '8B Informatika' },
  { key: '7B|Informatika', name: '7B Informatika' },
  { key: '7B|KKA', name: '7B KKA' },
  { key: '7A_TCP_ICP|KKA', name: '7A KKA' }
];

const RESULT_HEADERS = [
  'Nama Lengkap',
  'Kelas',
  'Program',
  'Mata Pelajaran',
  'Waktu Submit',
  'Nilai',
  'Benar',
  'Salah',
  'Kosong',
  'Waktu Pengerjaan',
  'Pelanggaran',
  'Keterangan'
];

/**
 * Jalankan sekali dari editor Apps Script.
 * Jika script terikat ke spreadsheet, buka melalui Extensions > Apps Script.
 * Fungsi ini membuat semua sheet hasil tanpa menghapus sheet yang sudah ada.
 */
function setupQuizLab() {
  const spreadsheet = SPREADSHEET_ID
    ? SpreadsheetApp.openById(SPREADSHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();

  if (!spreadsheet) {
    throw new Error('Buka Apps Script dari Extensions > Apps Script pada spreadsheet tujuan, atau isi SPREADSHEET_ID.');
  }

  spreadsheet.setSpreadsheetTimeZone('Asia/Jakarta');
  PropertiesService.getScriptProperties().setProperty('SPREADSHEET_ID', spreadsheet.getId());

  RESULT_SHEETS.forEach(function (definition) {
    getOrCreateResultSheet_(spreadsheet, definition.name);
  });

  // Pertahankan sheet generik untuk modul QuizLab lama.
  getOrCreateLegacySheet_(spreadsheet);
  SpreadsheetApp.flush();

  return 'QuizLab siap. ' + RESULT_SHEETS.length + ' sheet remedial tersedia di: ' + spreadsheet.getName();
}

function doGet() {
  return jsonResponse_({
    success: true,
    message: 'QuizLab result endpoint is ready.',
    resultSheets: RESULT_SHEETS.map(function (item) { return item.name; })
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(10000);

    const params = (e && e.parameter) ? e.parameter : {};
    const name = safeCellText_(params.name);
    const score = Number(params.score);

    if (!name) {
      return jsonResponse_({ success: false, message: 'Nama peserta wajib diisi.' });
    }

    if (!Number.isFinite(score) || score < 0 || score > 100) {
      return jsonResponse_({ success: false, message: 'Nilai akhir tidak valid.' });
    }

    const spreadsheet = getSpreadsheet_();
    const hasClassOrSubject = Boolean(params.studentClass || params.subject);

    // Modul QuizLab lama hanya mengirim nama dan nilai.
    if (!hasClassOrSubject) {
      const legacySheet = getOrCreateLegacySheet_(spreadsheet);
      legacySheet.appendRow([name, new Date(), Math.round(score)]);
      formatLegacyRow_(legacySheet, legacySheet.getLastRow());

      return jsonResponse_({
        success: true,
        message: 'Hasil QuizLab berhasil disimpan.'
      });
    }

    const studentClass = String(params.studentClass || '').trim();
    const subject = String(params.subject || '').trim();
    const track = String(params.track || '').trim().toUpperCase();
    const key = studentClass + '|' + subject;
    const definition = RESULT_SHEETS.find(function (item) {
      return item.key === key;
    });

    if (!definition) {
      return jsonResponse_({
        success: false,
        message: 'Kombinasi kelas dan mata pelajaran tidak terdaftar.'
      });
    }

    if (studentClass === '7A_TCP_ICP' && track !== 'TCP' && track !== 'ICP') {
      return jsonResponse_({
        success: false,
        message: 'Program kelas 7A harus TCP atau ICP.'
      });
    }

    const correct = safeCount_(params.correct);
    const wrong = safeCount_(params.wrong);
    const unanswered = safeCount_(params.unanswered);
    const elapsedSeconds = safeCount_(params.elapsedSeconds);
    const violations = safeCount_(params.violations);
    const timeExpired = String(params.timeExpired || '').toLowerCase() === 'true';
    const clientSubmittedAt = Number(params.clientSubmittedAt);
    const deadlineMs = Date.parse(REMIDI_DEADLINE_ISO);
    const receivedAt = Date.now();
    const submittedBeforeDeadline = Number.isFinite(clientSubmittedAt) &&
      clientSubmittedAt <= deadlineMs;

    // Tolak pengumpulan manual setelah deadline. Toleransi dua menit hanya
    // untuk permintaan yang dimulai sebelum deadline atau auto-submit waktu habis.
    if (
      receivedAt > deadlineMs + REMIDI_SUBMISSION_GRACE_MS ||
      (receivedAt > deadlineMs && !submittedBeforeDeadline && !timeExpired)
    ) {
      return jsonResponse_({
        success: false,
        message: 'Batas pengerjaan Remidi ASAS telah berakhir pada 15 Desember 2026 pukul 18.00 WIB.'
      });
    }

    if (correct + wrong + unanswered !== 40) {
      return jsonResponse_({
        success: false,
        message: 'Jumlah benar, salah, dan kosong harus berjumlah 40.'
      });
    }

    const displayClass = studentClass === '7A_TCP_ICP' ? '7A' : studentClass;
    const program = studentClass === '7A_TCP_ICP' ? track : '';
    const sheet = getOrCreateResultSheet_(spreadsheet, definition.name);

    sheet.appendRow([
      name,
      displayClass,
      program,
      subject,
      new Date(),
      Math.round(score),
      correct,
      wrong,
      unanswered,
      formatDuration_(elapsedSeconds),
      violations,
      timeExpired ? 'Waktu habis' : 'Selesai'
    ]);

    formatResultRow_(sheet, sheet.getLastRow());

    return jsonResponse_({
      success: true,
      message: 'Hasil remedial berhasil disimpan.',
      sheet: definition.name
    });
  } catch (error) {
    console.error(error);
    return jsonResponse_({
      success: false,
      message: String(error && error.message ? error.message : error)
    });
  } finally {
    if (lock.hasLock()) {
      lock.releaseLock();
    }
  }
}

function getSpreadsheet_() {
  const savedId = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  const spreadsheetId = savedId || SPREADSHEET_ID;

  if (!spreadsheetId) {
    throw new Error('Spreadsheet belum dikonfigurasi. Jalankan setupQuizLab() sekali dari editor atau isi SPREADSHEET_ID.');
  }

  return SpreadsheetApp.openById(spreadsheetId);
}

function getOrCreateResultSheet_(spreadsheet, sheetName) {
  let sheet = spreadsheet.getSheetByName(sheetName);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(sheetName);
  }

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, RESULT_HEADERS.length).setValues([RESULT_HEADERS]);
    sheet.getRange(1, 1, 1, RESULT_HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#dbeafe')
      .setFontColor('#1e3a5f');
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 230);
    sheet.setColumnWidth(2, 90);
    sheet.setColumnWidth(3, 100);
    sheet.setColumnWidth(4, 145);
    sheet.setColumnWidth(5, 165);
    sheet.setColumnWidth(6, 80);
    sheet.setColumnWidths(7, 3, 75);
    sheet.setColumnWidth(10, 135);
    sheet.setColumnWidth(11, 95);
    sheet.setColumnWidth(12, 125);
    sheet.getRange(2, 1, sheet.getMaxRows() - 1, 1).setNumberFormat('@');
  }

  return sheet;
}

function getOrCreateLegacySheet_(spreadsheet) {
  let sheet = spreadsheet.getSheetByName(LEGACY_SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(LEGACY_SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, 3).setValues([[
      'Nama Peserta',
      'Waktu Submit',
      'Nilai Akhir'
    ]]);
    sheet.getRange(1, 1, 1, 3)
      .setFontWeight('bold')
      .setBackground('#dbeafe')
      .setFontColor('#1e3a5f');
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 240);
    sheet.setColumnWidth(2, 180);
    sheet.setColumnWidth(3, 120);
  }

  return sheet;
}

function formatResultRow_(sheet, row) {
  sheet.getRange(row, 5).setNumberFormat('dd/MM/yyyy HH:mm:ss');
  sheet.getRange(row, 6, 1, 4).setNumberFormat('0');
  sheet.getRange(row, 11).setNumberFormat('0');
}

function formatLegacyRow_(sheet, row) {
  sheet.getRange(row, 2).setNumberFormat('dd/MM/yyyy HH:mm:ss');
  sheet.getRange(row, 3).setNumberFormat('0');
}

function safeCount_(value) {
  const count = Number(value);
  return Number.isFinite(count) && count >= 0 ? Math.floor(count) : 0;
}

function safeCellText_(value) {
  const text = String(value || '').trim();
  // Cegah input nama yang diawali karakter formula spreadsheet.
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function formatDuration_(seconds) {
  const safe = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(safe / 60);
  const remainder = safe % 60;
  return String(minutes).padStart(2, '0') + ':' + String(remainder).padStart(2, '0');
}

function jsonResponse_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
