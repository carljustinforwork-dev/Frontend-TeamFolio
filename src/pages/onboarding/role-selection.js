// Interaction states preserved from the Stitch prototype.
(function () {
      const cards = document.querySelectorAll('.role-card');
      const continueLabel = document.getElementById('role-continue-label');

      cards.forEach(function (card) {
        card.addEventListener('click', function () {
          cards.forEach(function (c) {
            c.setAttribute('aria-checked', 'false');
            c.setAttribute('data-component-id', 'card-role-option');
            c.classList.remove('bg-light-primary-container', 'border-2', 'border-light-primary');
            c.classList.add('bg-light-surface', 'border', 'border-light-outline-variant');
            const iconWrap = c.querySelector('.role-icon');
            iconWrap.classList.remove('bg-light-primary', 'text-light-on-primary');
            iconWrap.classList.add('bg-light-surface-secondary', 'text-light-on-surface-variant');
            c.querySelector('.role-check').classList.add('hidden');
          });

          card.setAttribute('aria-checked', 'true');
          card.setAttribute('data-component-id', 'card-role-selected');
          card.classList.add('bg-light-primary-container', 'border-2', 'border-light-primary');
          card.classList.remove('bg-light-surface', 'border-light-outline-variant');
          const activeIcon = card.querySelector('.role-icon');
          activeIcon.classList.add('bg-light-primary', 'text-light-on-primary');
          activeIcon.classList.remove('bg-light-surface-secondary', 'text-light-on-surface-variant');
          card.querySelector('.role-check').classList.remove('hidden');

          const roleName = card.getAttribute('data-role');
          if (continueLabel && roleName) {
            continueLabel.textContent = 'Continue as ' + roleName;
          }
        });
      });
    })();

import { initializeScreen } from '../../js/main.js';

initializeScreen('role-selection');
import { $, $$, bind } from '../../js/components/ui.js';
import { go } from '../../js/main.js';
import { readState, updateState } from '../../js/services/demo-store.js';

const roles = $$('.role-card');
const selected = roles.find(card => card.dataset.role === readState().role);
selected?.click();
for (const card of roles) {
  card.addEventListener('keydown', event => {
    const offsets = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (!(event.key in offsets)) return;
    event.preventDefault();
    const next = roles[(roles.indexOf(card) + roles.length + offsets[event.key]) % roles.length];
    next.focus();
    next.click();
  });
}
bind($('#role-continue-btn'), () => {
  updateState({ role: $('.role-card[aria-checked="true"]').dataset.role });
  go('complete-profile');
});

