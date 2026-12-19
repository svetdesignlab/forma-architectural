
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

// Мобильное меню

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');

  menuButton.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

// Галерея с увеличением фотографий

const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('p');

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.gallery-card').forEach(card => {
  card.addEventListener('click', () => {
    lightboxImage.src = card.dataset.image;
    lightboxImage.alt = card.dataset.caption;
    lightboxCaption.textContent = card.dataset.caption;

    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');

    document.body.style.overflow = 'hidden';
  });
});

lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);

lightbox.addEventListener('click', event => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeLightbox();
  }
});

// Демонстрационная форма обратной связи

document.querySelector('.contact-form').addEventListener('submit', event => {
  event.preventDefault();

  const status = document.querySelector('.form-status');

  status.textContent =
    'Спасибо! Форма работает в демонстрационном режиме. Для приёма заявок нужно подключить отправку данных на сервер.';

  event.target.reset();
});
