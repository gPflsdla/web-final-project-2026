// 햄버거 메뉴
const menuBtn = document.querySelector('.menu-btn');
const gnb = document.querySelector('.gnb');

menuBtn.addEventListener('click', function () {
  gnb.classList.toggle('open');
});

// 다크모드 (달 리본 누르면)
const themeBtn = document.querySelector('.theme-btn');
const themeText = document.querySelector('.theme-text');

themeBtn.addEventListener('click', function () {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    themeText.textContent = '라이트모드';
  } else {
    themeText.textContent = '다크모드';
  }
});
