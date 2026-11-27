const slides = Array.from(document.querySelectorAll('.list-img .item'));
const infos = Array.from(document.querySelectorAll('.box-info .info'));
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');
const carousel = document.querySelector('.carousel');

const themes = ['theme-cyan', 'theme-pink', 'theme-gold', 'theme-coral'];

let index = 0;
const maxIndex = Math.min(slides.length, infos.length) - 1;

function showSlide(nextIndex) {
  if (maxIndex < 0) return;

  index = (nextIndex + maxIndex + 1) % (maxIndex + 1);

  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle('active', slideIndex === index);
  });

  infos.forEach((info, infoIndex) => {
    info.classList.toggle('active', infoIndex === index);
  });

  carousel.classList.remove('theme-cyan', 'theme-pink', 'theme-gold', 'theme-coral');
  carousel.classList.add(themes[index] || 'theme-cyan');
}

nextBtn.addEventListener('click', () => showSlide(index + 1));
prevBtn.addEventListener('click', () => showSlide(index - 1));

showSlide(0);