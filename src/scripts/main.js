
import '../styles/main.scss';

const burger = document.querySelector('.header__burger');
const menu = document.querySelector('.tablet-menu');
const closeButton = document.querySelector('.tablet-menu__close');
const menuLinks = document.querySelectorAll('.tablet-menu__link');
const menuBuy = document.querySelector('.tablet-menu__buy');

function openMenu() {
  if (!burger || !menu) {
    return;
  }

  menu.classList.add('is-open');
  menu.setAttribute('aria-hidden', 'false');
  burger.setAttribute('aria-expanded', 'true');
  document.body.classList.add('menu-is-open');
}

function closeMenu() {
  if (!burger || !menu) {
    return;
  }

  menu.classList.remove('is-open');
  menu.setAttribute('aria-hidden', 'true');
  burger.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-is-open');
}

burger?.addEventListener('click', openMenu);
closeButton?.addEventListener('click', closeMenu);

menuLinks.forEach((link) => {
  link.addEventListener('click', closeMenu);
});

menuBuy?.addEventListener('click', closeMenu);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMenu();
  }
});
