// Interaction states preserved from the Stitch prototype.
(function () {
      const pwInput = document.getElementById('login-password');
      const toggleBtn = document.getElementById('toggle-login-pw');
      const toggleIcon = document.getElementById('toggle-login-icon');
      if (toggleBtn && pwInput && toggleIcon) {
        toggleBtn.addEventListener('click', function () {
          const isPassword = pwInput.type === 'password';
          pwInput.type = isPassword ? 'text' : 'password';
          toggleIcon.textContent = isPassword ? 'visibility_off' : 'visibility';
          toggleBtn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
        });
      }
    })();

import { initializeScreen } from '../../js/main.js';

initializeScreen('login');
import { $, byText, activate, bind, dialog } from '../../js/components/ui.js';
import { go } from '../../js/main.js';
import { updateState } from '../../js/services/demo-store.js';

const form = $('#login-form');
activate(form, byText('a', 'Log In', form) ?? byText('a', 'Log In', $('main')), () => {
  updateState({ email: $('#login-email').value });
  go('role-selection');
});
bind(byText('button', 'Continue with Google'), () => dialog('Google sign-in', 'Google authentication is unavailable in this demo. Use the prefilled email and password to continue.'));
bind(byText('button', 'Forgot password'), () => dialog('Reset password', 'Password reset requires an authentication provider. The demo accepts the sample sign-in.'));

