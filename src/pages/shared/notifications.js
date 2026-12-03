import { initializeScreen } from '../../js/main.js';
initializeScreen('notifications');

import { $, $$, bind } from '../../js/components/ui.js';
import { readState, updateState } from '../../js/services/demo-store.js';
function markRead() {
  $$('.notif-row').forEach(row => row.classList.remove('bg-light-primary-container/30'));
  updateState({ notificationsRead: true });
  const button = $('#mark-read-btn');
  button.disabled = true;
  button.lastElementChild.textContent = 'All caught up';
}
if (readState().notificationsRead) markRead();
bind($('#mark-read-btn'), markRead);

