const rotators = document.querySelectorAll('.rotator');

rotators.forEach((rotator) => {
  const cases = rotator.querySelectorAll('.rotator__case');
  let curIdx = Array.from(cases).findIndex(
    (item) => item.classList.contains('rotator__case_active')
  );
  if (curIdx < 0) {
    curIdx = 0;
  }
  
  const changeSlide = () => {
    cases.forEach((item) => item.classList.remove('rotator__case_active'));
    
    const curCase = cases[curIdx];
    curCase.classList.add('rotator__case_active');
    
    curCase.style.color = curCase.dataset.color ?? '';
    const speed = curCase.dataset.speed ? Number(curCase.dataset.speed) : 1000;
    
    // Обновление индекса в пределах длины ротатора
    curIdx = (curIdx + 1) % cases.length;
    setTimeout(changeSlide, speed);
  };
  
  changeSlide();
});