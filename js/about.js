function showEnglish() {
  document.querySelector('.english').style.display = 'block';
  document.querySelector('.chinese').style.display = 'none';
}

function showChinese() {
  document.querySelector('.english').style.display = 'none';
  document.querySelector('.chinese').style.display = 'block';
}

document.querySelectorAll('.div1, .div2, .div3, .div4, .div5').forEach(function(div) {
  div.addEventListener('click', function(event) {
    // Don't interfere if user clicked directly on a link
    if (event.target.tagName.toLowerCase() === 'a') return;

    const link = div.querySelector('a');
    if (!link) return;

    // Open based on the link's target
    if (link.target === '_blank') {
      window.open(link.href, '_blank');
    } else {
      window.location.href = link.href;
    }
  });
});


const slides = document.querySelectorAll('.roll-typeE');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
const counter = document.getElementById('page-counter');

let currentSlide = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });

  // Update page counter
  counter.textContent = `${index + 1} / ${slides.length}`;

  // Disable buttons at the beginning and end
  nextBtn.disabled = index === slides.length - 1;
  prevBtn.disabled = index === 0;
}

nextBtn.addEventListener('click', () => {
  if (currentSlide < slides.length - 1) {
    currentSlide++;
    showSlide(currentSlide);
  }
});

prevBtn.addEventListener('click', () => {
  if (currentSlide > 0) {
    currentSlide--;
    showSlide(currentSlide);
  }
});

showSlide(currentSlide);
