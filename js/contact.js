// 피팅 예약 / 문의하기 탭
const fittingTab = document.querySelector('.fitting-tab');
const questionTab = document.querySelector('.question-tab');
const fittingForm = document.querySelector('.form-fitting');
const questionForm = document.querySelector('.form-question');

fittingTab.addEventListener('click', function () {
  fittingTab.classList.add('active');
  questionTab.classList.remove('active');
  fittingForm.classList.add('open');
  questionForm.classList.remove('open');
});

questionTab.addEventListener('click', function () {
  questionTab.classList.add('active');
  fittingTab.classList.remove('active');
  questionForm.classList.add('open');
  fittingForm.classList.remove('open');
});

// 사이즈 콤보박스
const combo = document.querySelector('.combo');
const comboBtn = document.querySelector('.combo-btn');
const comboText = document.querySelector('.combo-text');
const comboItems = document.querySelectorAll('.combo-list li');

comboBtn.addEventListener('click', function () {
  combo.classList.toggle('open');
});

comboItems.forEach(function (item) {
  item.addEventListener('click', function () {
    comboText.textContent = item.textContent;
    combo.classList.remove('open');
  });
});

// 에러 표시
function showError(input, msg, text) {
  input.classList.add('error');
  msg.textContent = text;
}

function clearError(input, msg) {
  input.classList.remove('error');
  msg.textContent = '';
}

// 성공 모달
const modal = document.querySelector('.modal');
const modalTitle = document.querySelector('.modal-title');
const modalText = document.querySelector('.modal-text');
const closeBtn = document.querySelector('.close-btn');

// 피팅 예약 검사
const fName = document.querySelector('#f-name');
const fPhone = document.querySelector('#f-phone');
const fDay = document.querySelector('#f-day');
const fMemo = document.querySelector('#f-memo');
const fMsgs = document.querySelectorAll('.form-fitting .msg');
const fittingBtn = document.querySelector('.fitting-btn');

fittingBtn.addEventListener('click', function () {
  let ok = true;

  if (fName.value === '') {
    showError(fName, fMsgs[0], '이름을 입력해 주세요.');
    ok = false;
  } else {
    clearError(fName, fMsgs[0]);
  }

  // 숫자 11자리만
  const phoneCheck = /^[0-9]{11}$/;
  if (fPhone.value === '') {
    showError(fPhone, fMsgs[1], '연락처를 입력해 주세요.');
    ok = false;
  } else if (phoneCheck.test(fPhone.value) === false) {
    showError(fPhone, fMsgs[1], '- 없이 숫자 11자리로 입력해 주세요. (예: 01012345678)');
    ok = false;
  } else {
    clearError(fPhone, fMsgs[1]);
  }

  if (fDay.value === '') {
    showError(fDay, fMsgs[2], '방문 희망 요일을 골라 주세요.');
    ok = false;
  } else {
    clearError(fDay, fMsgs[2]);
  }

  if (ok) {
    modalTitle.textContent = '피팅 예약이 접수되었어요';
    modalText.textContent = fDay.value + '요일 방문 일정을 문자로 안내해 드릴게요.';
    modal.classList.add('open');
  }
});

// 문의하기 검사
const qName = document.querySelector('#q-name');
const qEmail = document.querySelector('#q-email');
const qMessage = document.querySelector('#q-message');
const qMsgs = document.querySelectorAll('.form-question .msg');
const questionBtn = document.querySelector('.question-btn');

questionBtn.addEventListener('click', function () {
  let ok = true;

  if (qName.value === '') {
    showError(qName, qMsgs[0], '이름을 입력해 주세요.');
    ok = false;
  } else {
    clearError(qName, qMsgs[0]);
  }

  const emailCheck = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (qEmail.value === '') {
    showError(qEmail, qMsgs[1], '이메일을 입력해 주세요.');
    ok = false;
  } else if (emailCheck.test(qEmail.value) === false) {
    showError(qEmail, qMsgs[1], '이메일 형식이 올바르지 않아요. (예: name@ribonne.com)');
    ok = false;
  } else {
    clearError(qEmail, qMsgs[1]);
  }

  if (qMessage.value === '') {
    showError(qMessage, qMsgs[2], '문의 내용을 입력해 주세요.');
    ok = false;
  } else {
    clearError(qMessage, qMsgs[2]);
  }

  if (ok) {
    modalTitle.textContent = '문의가 접수되었어요';
    modalText.textContent = '남겨 주신 이메일로 하루 안에 답변 드릴게요.';
    modal.classList.add('open');
  }
});

// 모달 닫기 + 입력칸 비우기
closeBtn.addEventListener('click', function () {
  modal.classList.remove('open');
  fName.value = '';
  fPhone.value = '';
  fDay.value = '';
  fMemo.value = '';
  comboText.textContent = '사이즈 선택';
  qName.value = '';
  qEmail.value = '';
  qMessage.value = '';
});
