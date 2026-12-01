const rotator = document.querySelector('.rotator');
const cases = rotator.querySelectorAll('.rotator__case');
let idx = 0;
setInterval(() => {
  if (idx === cases.length) {
    idx = 0;
  }
  cases.forEach(rotatorCase => rotatorCase.classList.remove('rotator__case_active'));
  
  cases[idx].classList.add('rotator__case_active');
  idx++;
}, 1000);