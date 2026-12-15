 
 <script>
    new LuminousGallery(document.querySelectorAll(".photo-gallery"));
  </script>




document.addEventListener('DOMContentLoaded', () => {
  const track = document.querySelector('.slider-track');
  const items = document.querySelectorAll('.slider-item');
  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');
  const dotsContainer = document.querySelector('.slider-dots');

  if (!track || items.length === 0) return;

  let currentIndex = 0;

  // 画面幅に応じて1画面に表示する枚数を判定（PCは3枚、スマホは1枚基準）
  function getVisibleCount() {
    return window.innerWidth >= 800 ? 3 : 1;
  }

  // スライドできる最大位置を計算
  function getMaxIndex() {
    return Math.max(0, items.length - getVisibleCount());
  }

  // ドットインジケーターを生成
  function createDots() {
    dotsContainer.innerHTML = '';
    const maxIndex = getMaxIndex();
    for (let i = 0; i <= maxIndex; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.classList.add('slider-dot');
      if (i === currentIndex) dot.classList.add('active');
      dot.addEventListener('click', () => {
        currentIndex = i;
        updateSlider();
      });
      dotsContainer.appendChild(dot);
    }
  }

  // スライダーの位置とドットを更新
  function updateSlider() {
    const maxIndex = getMaxIndex();
    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (currentIndex < 0) currentIndex = 0;

    const itemWidth = items[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    const moveX = (itemWidth + gap) * currentIndex;

    track.style.transform = `translateX(-${moveX}px)`;

    const dots = document.querySelectorAll('.slider-dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentIndex);
    });
  }

  prevBtn.addEventListener('click', () => {
    const maxIndex = getMaxIndex();
    currentIndex = currentIndex > 0 ? currentIndex - 1 : maxIndex;
    updateSlider();
  });

  nextBtn.addEventListener('click', () => {
    const maxIndex = getMaxIndex();
    currentIndex = currentIndex < maxIndex ? currentIndex + 1 : 0;
    updateSlider();
  });

  // スマホのスワイプ操作にも対応
  let startX = 0;
  track.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    const diffX = startX - e.changedTouches[0].clientX;
    if (Math.abs(diffX) > 40) {
      if (diffX > 0) {
        nextBtn.click();
      } else {
        prevBtn.click();
      }
    }
  });

  window.addEventListener('resize', () => {
    createDots();
    updateSlider();
  });

  createDots();
  updateSlider();
});
