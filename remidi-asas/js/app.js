(() => {
  'use strict';

  const questionBank = Array.isArray(window.REMIDI_ASAS_QUESTIONS)
    ? window.REMIDI_ASAS_QUESTIONS
    : [];

  const classSubjects = {
    '9A': ['Informatika'],
    '9B': ['Informatika'],
    '8B': ['Informatika'],
    '7B': ['Informatika', 'KKA'],
    '7A_TCP_ICP': ['KKA']
  };

  const classLabels = {
    '9A': '9A',
    '9B': '9B',
    '8B': '8B',
    '7B': '7B',
    '7A_TCP_ICP': '7A TCP / ICP'
  };

  const form = document.getElementById('participant-form');
  const nameInput = document.getElementById('student-name');
  const classSelect = document.getElementById('student-class');
  const subjectSelect = document.getElementById('student-subject');
  const subjectHint = document.getElementById('subject-hint');
  const resultPanel = document.getElementById('form-result');

  function clearErrors() {
    document.getElementById('name-error').textContent = '';
    document.getElementById('class-error').textContent = '';
    document.getElementById('subject-error').textContent = '';
    nameInput.removeAttribute('aria-invalid');
    classSelect.removeAttribute('aria-invalid');
    subjectSelect.removeAttribute('aria-invalid');
  }

  function updateSubjectOptions() {
    const selectedClass = classSelect.value;
    const subjects = classSubjects[selectedClass] || [];

    subjectSelect.replaceChildren();
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = selectedClass ? 'Pilih mata pelajaran' : 'Pilih kelas terlebih dahulu';
    subjectSelect.appendChild(placeholder);
    subjectSelect.disabled = subjects.length === 0;

    subjects.forEach((subject) => {
      const option = document.createElement('option');
      option.value = subject;
      option.textContent = subject;
      subjectSelect.appendChild(option);
    });

    // For classes with only one eligible subject, select it automatically.
    if (subjects.length === 1) {
      subjectSelect.value = subjects[0];
      subjectHint.textContent = 'Mata pelajaran untuk kelas ini adalah ' + subjects[0] + '.';
    } else if (subjects.length > 1) {
      subjectHint.textContent = 'Kelas 7B dapat memilih Informatika atau KKA.';
    } else {
      subjectHint.textContent = 'Pilihan mata pelajaran akan muncul setelah kelas dipilih.';
    }

    clearErrors();
    resultPanel.hidden = true;
  }

  classSelect.addEventListener('change', updateSubjectOptions);
  subjectSelect.addEventListener('change', () => {
    document.getElementById('subject-error').textContent = '';
    subjectSelect.removeAttribute('aria-invalid');
    resultPanel.hidden = true;
  });
  nameInput.addEventListener('input', () => {
    document.getElementById('name-error').textContent = '';
    nameInput.removeAttribute('aria-invalid');
    resultPanel.hidden = true;
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();
    resultPanel.hidden = true;

    const studentName = nameInput.value.trim().replace(/\s+/g, ' ');
    const studentClass = classSelect.value;
    const studentSubject = subjectSelect.value;
    let valid = true;

    if (!studentName) {
      document.getElementById('name-error').textContent = 'Nama lengkap wajib diisi.';
      nameInput.setAttribute('aria-invalid', 'true');
      valid = false;
    }

    if (!classSubjects[studentClass]) {
      document.getElementById('class-error').textContent = 'Silakan pilih kelas.';
      classSelect.setAttribute('aria-invalid', 'true');
      valid = false;
    }

    const allowedSubjects = classSubjects[studentClass] || [];
    if (!allowedSubjects.includes(studentSubject)) {
      document.getElementById('subject-error').textContent = 'Mata pelajaran tidak sesuai dengan kelas.';
      subjectSelect.setAttribute('aria-invalid', 'true');
      valid = false;
    }

    if (!valid) return;

    document.getElementById('result-title').textContent = 'Data peserta berhasil diperiksa';
    document.getElementById('result-summary').textContent =
      studentName + ' · Kelas ' + classLabels[studentClass] + ' · ' + studentSubject + '.';

    const pendingMessage = document.querySelector('.result-pending');
    if (questionBank.length === 0) {
      pendingMessage.textContent = 'Bank soal belum tersedia. Pengerjaan remedial belum dapat dimulai.';
    } else {
      pendingMessage.textContent = 'Bank soal sudah tersedia (' + questionBank.length + ' soal). Mesin ujian akan diaktifkan pada tahap integrasi berikutnya.';
    }

    resultPanel.hidden = false;
    resultPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  updateSubjectOptions();
})();