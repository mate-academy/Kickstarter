'use strict';

const form = document.querySelector('.form');
const emailField = form.querySelector('[name="email"]');
const messageField = form.querySelector('[name="message"]');
const statusText = form.querySelector('.form__status');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setInvalid(field, isInvalid) {
  field.classList.toggle('form__field--invalid', isInvalid);
}

function showStatus(text, isError) {
  statusText.textContent = text;
  statusText.classList.toggle('form__status--error', isError);
}

function validate() {
  const isEmailValid = EMAIL_PATTERN.test(emailField.value.trim());
  const isMessageValid = messageField.value.trim().length > 0;

  setInvalid(emailField, !isEmailValid);
  setInvalid(messageField, !isMessageValid);

  if (!isEmailValid) {
    showStatus('Please enter a valid email, e.g. name@example.com', true);

    return false;
  }

  if (!isMessageValid) {
    showStatus('Please write your message', true);

    return false;
  }

  return true;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!validate()) {
    return;
  }

  form.reset();
  showStatus('Thank you! We will get back to you soon', false);
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

[emailField, messageField].forEach((field) => {
  field.addEventListener('input', () => {
    setInvalid(field, false);
    showStatus('', false);
  });
});
