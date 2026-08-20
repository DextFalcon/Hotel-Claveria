const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? 'Cerrar' : 'Menú';
});

document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    if (menuToggle) menuToggle.textContent = 'Menú';
  });
});

document.querySelector('#availability')?.addEventListener('click', () => {
  const note = document.querySelector('#booking-note');
  note.textContent = 'Demo: aquí conectaremos el canal de reservas del hotel.';
});

document.querySelector('#year').textContent = new Date().getFullYear();
