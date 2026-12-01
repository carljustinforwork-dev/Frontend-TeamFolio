import { initializeScreen } from '../../js/main.js';
initializeScreen('settings');

import { $, $$, byText, bind, announce, validate } from '../../js/components/ui.js';
import { readState, updateState } from '../../js/services/demo-store.js';

const fields = $$('main input');
const state = readState();
const saved = state.preferences;
if (saved) {
  fields.forEach((field,index) => {
    if (field.type === 'checkbox') field.checked = Boolean(saved[index]);
    else field.value = saved[index];
  });
}
function setTheme(theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  $('#theme-light-btn').setAttribute('aria-pressed', String(theme === 'light'));
  $('#theme-dark-btn').setAttribute('aria-pressed', String(theme === 'dark'));
  updateState({ theme });
}
setTheme(state.theme ?? 'light');
bind($('#theme-light-btn'), () => setTheme('light'));
bind($('#theme-dark-btn'), () => setTheme('dark'));
bind(byText('button','Save Preferences'), () => {
  if (!validate(fields)) return;
  updateState({ preferences: fields.map(field => field.type === 'checkbox' ? field.checked : field.value) });
  announce('Preferences saved.');
});

