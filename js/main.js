// 인트로 리본
const intro = document.querySelector('.intro');
const ribbonBtn = document.querySelector('.ribbon-btn');

ribbonBtn.addEventListener('click', function () {
  intro.classList.add('open');
});

// 스크롤하면 나타나는 효과
AOS.init();
