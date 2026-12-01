// Interaction states preserved from the Stitch prototype.
(function () {
      const pwInput = document.getElementById('signup-password');
      const toggleBtn = document.getElementById('toggle-signup-pw');
      const toggleIcon = document.getElementById('toggle-signup-icon');
      const errBtn = document.getElementById('toggle-validation-demo');
      const emailInput = document.getElementById('signup-email');
      const emailErr = document.getElementById('email-error');
      const confirmInput = document.getElementById('signup-confirm');
      const confirmErr = document.getElementById('confirm-error');
      let showErr = false;

      if (toggleBtn && pwInput && toggleIcon) {
        toggleBtn.addEventListener('click', function () {
          const isPw = pwInput.type === 'password';
          pwInput.type = isPw ? 'text' : 'password';
          toggleIcon.textContent = isPw ? 'visibility_off' : 'visibility';
        });
      }

      if (errBtn) {
        errBtn.addEventListener('click', function () {
          showErr = !showErr;
          emailErr.classList.toggle('hidden', !showErr);
          confirmErr.classList.toggle('hidden', !showErr);
          emailInput.setAttribute('aria-invalid', showErr ? 'true' : 'false');
          confirmInput.setAttribute('aria-invalid', showErr ? 'true' : 'false');
          emailInput.classList.toggle('border-light-error', showErr);
          emailInput.classList.toggle('bg-light-error-container', showErr);
          confirmInput.classList.toggle('border-light-error', showErr);
          confirmInput.classList.toggle('bg-light-error-container', showErr);
        });
      }
    })();

import { initializeScreen } from '../../js/main.js';

initializeScreen('signup');
import { $, byText, activate, bind, dialog } from '../../js/components/ui.js';
import { go } from '../../js/main.js';
import { updateState } from '../../js/services/demo-store.js';

const password = $('#signup-password');
const confirmation = $('#signup-confirm');
$('#terms-check').required = true;
function comparePasswords() {
  password.setCustomValidity(password.value.length < 8 ? 'Use at least eight characters.' : '');
  confirmation.setCustomValidity(password.value === confirmation.value ? '' : 'Passwords must match.');
}
password.addEventListener('input', comparePasswords);
confirmation.addEventListener('input', comparePasswords);
comparePasswords();
activate($('#signup-form'), byText('a', 'Create Account', $('main')), () => {
  updateState({ name: $('#signup-name').value, email: $('#signup-email').value });
  go('email-verification');
});
bind(byText('button', 'Sign up with Google'), () => dialog('Google sign-up', 'This demo uses email registration. Google authentication requires a backend integration.'));
bind(byText('button', 'Terms of Service'), () => dialog('Demo terms', 'This prototype is for demonstration. Use sample information only.'));
bind(byText('button', 'Academic Privacy Policy'), () => dialog('Demo privacy', 'This prototype stores profile and workflow data in this browser. Passwords are never saved.'));

