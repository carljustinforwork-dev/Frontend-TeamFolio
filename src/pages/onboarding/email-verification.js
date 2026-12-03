// Interaction states preserved from the Stitch prototype.
(function () {
      const stateBtns = document.querySelectorAll('.state-btn');
      const loadingEl = document.getElementById('verify-status-loading');
      const successEl = document.getElementById('verify-status-success');
      const errorEl = document.getElementById('verify-status-error');
      const otpBoxes = document.querySelectorAll('.otp-box');

      stateBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          const state = btn.getAttribute('data-state');
          stateBtns.forEach(function (b) {
            b.classList.remove('bg-light-primary-container', 'text-light-on-primary-container');
            b.classList.add('text-light-on-surface-muted');
          });
          btn.classList.add('bg-light-primary-container', 'text-light-on-primary-container');
          btn.classList.remove('text-light-on-surface-muted');

          loadingEl.classList.toggle('hidden', state !== 'loading');
          successEl.classList.toggle('hidden', state !== 'success');
          errorEl.classList.toggle('hidden', state !== 'error');

          otpBoxes.forEach(function (box) {
            box.classList.toggle('border-light-error', state === 'error');
            box.classList.toggle('border-approved', state === 'success');
            box.classList.toggle('border-light-primary', state === 'default' || state === 'loading');
          });
        });
      });
    })();

import { initializeScreen } from '../../js/main.js';

initializeScreen('email-verification');
import { $, $$, byText, bind, announce } from '../../js/components/ui.js';
import { go } from '../../js/main.js';
import { updateState } from '../../js/services/demo-store.js';

const boxes = $$('.otp-box');
function verify() {
  if (boxes.map(box => box.value).join('') !== '123456') {
    $('[data-state="error"]').click();
    announce('Use the demo verification code 123456.');
    boxes[0].focus();
    return;
  }
  updateState({ verified: true });
  $('[data-state="success"]').click();
  go('role-selection');
}
boxes.forEach((box, index) => {
  box.inputMode = 'numeric';
  box.addEventListener('input', () => {
    box.value = box.value.replace(/\D/g, '').slice(0, 1);
    if (box.value) boxes[index + 1]?.focus();
  });
  box.addEventListener('keydown', event => {
    if (event.key === 'Backspace' && !box.value) boxes[index - 1]?.focus();
    if (event.key === 'Enter') verify();
  });
  box.addEventListener('paste', event => {
    const value = event.clipboardData.getData('text').replace(/\D/g, '');
    if (!value) return;
    event.preventDefault();
    boxes.slice(index).forEach((field, offset) => { field.value = value[offset] ?? ''; });
    boxes[Math.min(index + value.length, boxes.length - 1)].focus();
  });
});
bind(byText('a', 'Continue', $('main')), verify);
bind(byText('button','Resend verification code'), () => announce('Demo verification code: 123456.'));

