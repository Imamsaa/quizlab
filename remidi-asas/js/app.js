(() => {
  'use strict';

  const questionBank = Array.isArray(window.REMIDI_ASAS_QUESTIONS)
    ? window.REMIDI_ASAS_QUESTIONS
    : [];
  const config = window.REMIDI_ASAS_CONFIG || {};
  const questionsPerSession = Number(config.questionsPerSession) || 40;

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

  const $ = (id) => document.getElementById(id);
  const form = $('participant-form');
  const nameInput = $('student-name');
  const classSelect = $('student-class');
  const subjectSelect = $('student-subject');
  const subjectHint = $('subject-hint');
  const resultPanel = $('form-result');
  const startExamButton = $('start-exam-button');
  const examPanel = $('exam-panel');
  const examResults = $('exam-results');
  const contentGrid = document.querySelector('.content-grid');
  const hero = document.querySelector('.hero');

  let participant = null;
  let examQuestions = [];
  let currentQuestionIndex = 0;
  let selectedAnswers = new Map();
  let examFinished = false;

  function shuffle(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
    }
    return copy;
  }

  function clearErrors() {
    $('name-error').textContent = '';
    $('class-error').textContent = '';
    $('subject-error').textContent = '';
    nameInput.removeAttribute('aria-invalid');
    classSelect.removeAttribute('aria-invalid');
    subjectSelect.removeAttribute('aria-invalid');
  }

  function hideFormResult() {
    resultPanel.hidden = true;
    startExamButton.hidden = true;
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

    if (subjects.length === 1) {
      subjectSelect.value = subjects[0];
      subjectHint.textContent = 'Mata pelajaran untuk kelas ini adalah ' + subjects[0] + '.';
    } else if (subjects.length > 1) {
      subjectHint.textContent = 'Kelas 7B dapat memilih Informatika atau KKA.';
    } else {
      subjectHint.textContent = 'Pilihan mata pelajaran akan muncul setelah kelas dipilih.';
    }

    clearErrors();
    hideFormResult();
  }

  function setFormMessage(title, summary, pendingMessage, canStart) {
    $('result-title').textContent = title;
    $('result-summary').textContent = summary;
    document.querySelector('.result-pending').textContent = pendingMessage;
    startExamButton.hidden = !canStart;
    resultPanel.hidden = false;
    resultPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  classSelect.addEventListener('change', updateSubjectOptions);
  subjectSelect.addEventListener('change', () => {
    $('subject-error').textContent = '';
    subjectSelect.removeAttribute('aria-invalid');
    hideFormResult();
  });
  nameInput.addEventListener('input', () => {
    $('name-error').textContent = '';
    nameInput.removeAttribute('aria-invalid');
    hideFormResult();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();
    hideFormResult();

    const studentName = nameInput.value.trim().replace(/\s+/g, ' ');
    const studentClass = classSelect.value;
    const studentSubject = subjectSelect.value;
    let valid = true;

    if (!studentName) {
      $('name-error').textContent = 'Nama lengkap wajib diisi.';
      nameInput.setAttribute('aria-invalid', 'true');
      valid = false;
    }

    if (!classSubjects[studentClass]) {
      $('class-error').textContent = 'Silakan pilih kelas.';
      classSelect.setAttribute('aria-invalid', 'true');
      valid = false;
    }

    const allowedSubjects = classSubjects[studentClass] || [];
    if (!allowedSubjects.includes(studentSubject)) {
      $('subject-error').textContent = 'Mata pelajaran tidak sesuai dengan kelas.';
      subjectSelect.setAttribute('aria-invalid', 'true');
      valid = false;
    }

    if (!valid) return;

    participant = {
      name: studentName,
      studentClass,
      classLabel: classLabels[studentClass],
      subject: studentSubject
    };

    if (studentClass !== config.enabledClass || studentSubject !== config.enabledSubject) {
      setFormMessage(
        'Identitas berhasil diperiksa',
        studentName + ' · Kelas ' + classLabels[studentClass] + ' · ' + studentSubject + '.',
        'Bank soal untuk pilihan ini belum diaktifkan. Saat ini yang tersedia hanya Remidi Informatika kelas 9A.',
        false
      );
      return;
    }

    if (questionBank.length < questionsPerSession) {
      setFormMessage(
        'Bank soal belum mencukupi',
        studentName + ' · Kelas 9A · Informatika.',
        'Bank soal belum mencapai jumlah yang dibutuhkan untuk satu sesi.',
        false
      );
      return;
    }

    setFormMessage(
      'Data peserta berhasil diperiksa',
      studentName + ' · Kelas 9A · Informatika.',
      'Bank soal berisi ' + questionBank.length + ' soal. Sistem akan memilih ' + questionsPerSession + ' soal secara acak untuk sesi ini.',
      true
    );
  });

  function prepareSession() {
    const pool = shuffle(questionBank);
    examQuestions = pool.slice(0, questionsPerSession).map((question) => ({
      ...question,
      choices: shuffle(question.options.map((text, index) => ({
        text,
        correct: index === question.answer
      })))
    }));

    selectedAnswers = new Map();
    currentQuestionIndex = 0;
    examFinished = false;
  }

  function startExam() {
    if (!participant || participant.studentClass !== '9A' || participant.subject !== 'Informatika') {
      return;
    }
    if (questionBank.length < questionsPerSession) {
      setFormMessage(
        'Bank soal belum siap',
        'Kelas 9A · Informatika',
        'Bank soal belum mencukupi untuk memulai sesi.',
        false
      );
      return;
    }

    prepareSession();
    hero.hidden = true;
    contentGrid.hidden = true;
    resultPanel.hidden = true;
    examResults.hidden = true;
    examPanel.hidden = false;
    $('exam-participant').textContent = 'Peserta: ' + participant.name + ' · Kelas ' + participant.classLabel;
    renderQuestion();
    examPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderQuestion() {
    if (!examQuestions.length || examFinished) return;

    const question = examQuestions[currentQuestionIndex];
    const total = examQuestions.length;
    const selectedIndex = selectedAnswers.get(question.id);

    $('exam-question-number').textContent =
      'SOAL ' + (currentQuestionIndex + 1) + ' DARI ' + total;
    $('exam-question-topic').textContent = question.topic;
    $('exam-question-text').textContent = question.question;

    const optionsContainer = $('exam-options');
    optionsContainer.replaceChildren();

    question.choices.forEach((choice, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'exam-option' + (selectedIndex === index ? ' selected' : '');
      button.setAttribute('aria-pressed', selectedIndex === index ? 'true' : 'false');

      const letter = document.createElement('span');
      letter.className = 'exam-option-letter';
      letter.textContent = String.fromCharCode(65 + index);

      const text = document.createElement('span');
      text.className = 'exam-option-text';
      text.textContent = choice.text;

      button.append(letter, text);
      button.addEventListener('click', () => {
        selectedAnswers.set(question.id, index);
        renderQuestion();
      });
      optionsContainer.appendChild(button);
    });

    $('previous-question').disabled = currentQuestionIndex === 0;
    $('next-question').disabled = currentQuestionIndex === total - 1;
    $('next-question').textContent = currentQuestionIndex === total - 1 ? 'Soal terakhir' : 'Berikutnya →';

    renderQuestionNavigation();
    updateExamProgress();
  }

  function renderQuestionNavigation() {
    const container = $('exam-question-nav');
    container.replaceChildren();

    examQuestions.forEach((question, index) => {
      const button = document.createElement('button');
      const isCurrent = index === currentQuestionIndex;
      const isAnswered = selectedAnswers.has(question.id);
      button.type = 'button';
      button.className = 'question-nav-button';
      if (isAnswered) button.classList.add('answered');
      if (isCurrent) button.classList.add('current');
      button.textContent = String(index + 1);
      button.setAttribute('aria-label', 'Buka soal nomor ' + (index + 1));
      button.setAttribute('aria-current', isCurrent ? 'step' : 'false');
      button.addEventListener('click', () => {
        currentQuestionIndex = index;
        renderQuestion();
      });
      container.appendChild(button);
    });
  }

  function updateExamProgress() {
    const total = examQuestions.length;
    const answered = selectedAnswers.size;
    const percent = Math.round((answered / total) * 100);

    $('exam-progress-text').textContent = 'Terjawab ' + answered + ' dari ' + total;
    $('exam-progress-percent').textContent = percent + '%';
    $('exam-progress-fill').style.width = percent + '%';
    $('exam-answered-count').textContent = answered + '/' + total;
    $('finish-exam-button').disabled = answered !== total;
    $('finish-exam-hint').textContent = answered === total
      ? 'Semua soal sudah dijawab. Periksa kembali sebelum menyelesaikan.'
      : 'Masih ada ' + (total - answered) + ' soal yang belum dijawab.';
  }

  function showReview() {
    const container = $('exam-review-list');
    container.replaceChildren();

    examQuestions.forEach((question, index) => {
      const chosenIndex = selectedAnswers.get(question.id);
      const chosen = question.choices[chosenIndex];
      const correct = question.choices.find((choice) => choice.correct);
      const isCorrect = Boolean(chosen && chosen.correct);

      const details = document.createElement('details');
      details.className = 'exam-review-item ' + (isCorrect ? 'review-correct' : 'review-wrong');

      const summary = document.createElement('summary');
      summary.textContent = (index + 1) + '. ' + question.question;
      const content = document.createElement('div');
      content.className = 'exam-review-content';

      const yourAnswer = document.createElement('p');
      yourAnswer.textContent = 'Jawabanmu: ' + (chosen ? chosen.text : 'Tidak dijawab');

      const correctAnswer = document.createElement('p');
      correctAnswer.textContent = 'Jawaban benar: ' + correct.text;

      const explanation = document.createElement('p');
      explanation.textContent = question.explanation;

      content.append(yourAnswer, correctAnswer, explanation);
      details.append(summary, content);
      container.appendChild(details);
    });
  }

  function finishExam() {
    if (examFinished || selectedAnswers.size !== examQuestions.length) return;
    examFinished = true;

    const correctCount = examQuestions.reduce((total, question) => {
      const selectedIndex = selectedAnswers.get(question.id);
      return total + (question.choices[selectedIndex]?.correct ? 1 : 0);
    }, 0);
    const wrongCount = examQuestions.length - correctCount;
    const score = Math.round((correctCount / examQuestions.length) * 100);

    $('exam-result-heading').textContent = 'Remidi selesai';
    $('exam-result-participant').textContent =
      participant.name + ' · Kelas ' + participant.classLabel + ' · ' + participant.subject;
    $('exam-final-score').textContent = String(score);
    $('exam-correct-count').textContent = String(correctCount);
    $('exam-wrong-count').textContent = String(wrongCount);

    showReview();
    examPanel.hidden = true;
    examResults.hidden = false;
    examResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function restartRemidi() {
    examQuestions = [];
    selectedAnswers.clear();
    currentQuestionIndex = 0;
    examFinished = false;
    examResults.hidden = true;
    examPanel.hidden = true;
    hero.hidden = false;
    contentGrid.hidden = false;
    hideFormResult();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  startExamButton.addEventListener('click', startExam);
  $('previous-question').addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
      currentQuestionIndex -= 1;
      renderQuestion();
    }
  });
  $('next-question').addEventListener('click', () => {
    if (currentQuestionIndex < examQuestions.length - 1) {
      currentQuestionIndex += 1;
      renderQuestion();
    }
  });
  $('finish-exam-button').addEventListener('click', finishExam);
  $('restart-remidi').addEventListener('click', restartRemidi);

  updateSubjectOptions();
})();