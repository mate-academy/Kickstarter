'use strict';

import './form.js';
import './video.js';

const menu = document.querySelector('.menu');
const burger = document.querySelector('.header__burger');
const closeButton = document.querySelector('.menu__close');

function toggleMenu(isOpen) {
  menu.classList.toggle('menu--open', isOpen);
  document.body.classList.toggle('page--with-menu', isOpen);
}

burger.addEventListener('click', () => toggleMenu(true));
closeButton.addEventListener('click', () => toggleMenu(false));

menu.addEventListener('click', (event) => {
  if (event.target.closest('.menu__link')) {
    toggleMenu(false);
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth >= 1280) {
    toggleMenu(false);
  }
});
