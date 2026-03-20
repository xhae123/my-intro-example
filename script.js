// ===========================
// 스크롤 시 요소 나타나기 (Intersection Observer)
// ===========================

// 화면에 요소가 보이면 'visible' 클래스를 추가한다
var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // 한 번 나타나면 더 이상 감시하지 않는다
      observer.unobserve(entry.target);
    }
  });
}, {
  // 요소가 15% 이상 보일 때 작동
  threshold: 0.15
});

// 'fade-in' 클래스를 가진 모든 요소를 감시한다
var fadeElements = document.querySelectorAll('.fade-in');
fadeElements.forEach(function (el) {
  observer.observe(el);
});


// ===========================
// Hero 패럴랙스 (스크롤 시 글자가 서서히 사라짐)
// ===========================

var heroContent = document.querySelector('.hero-content');

window.addEventListener('scroll', function () {
  var scrollY = window.scrollY;
  var heroHeight = window.innerHeight;

  // 히어로 영역을 벗어나면 계산하지 않는다
  if (scrollY > heroHeight) return;

  // 스크롤할수록 위로 올라가고 투명해진다
  var moveUp = scrollY * 0.3;
  var fadeOut = 1 - (scrollY / heroHeight);

  heroContent.style.transform = 'translateY(-' + moveUp + 'px)';
  heroContent.style.opacity = fadeOut;
});
