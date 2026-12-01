import { initializeScreen } from '../../js/main.js';
initializeScreen('join-project');

import { $, $$, bind, announce } from '../../js/components/ui.js';
import { dashboard, go } from '../../js/main.js';
import { readState, updateState, demoCode, sampleProject } from '../../js/services/demo-store.js';

const code = $('main input[type=text]');
const link = $('main input[type=url]');
const suppliedCode = new URLSearchParams(location.search).get('code');
if (suppliedCode) code.value = suppliedCode;
function join(name) {
  updateState({ joinedProject: name });
  go(dashboard('Student Member'));
}
function joinByCode() {
  const typed = code.value.trim();
  let invitation = typed.toUpperCase();
  if (link.value.trim()) {
    if (!link.reportValidity()) return;
    const url = new URL(link.value.trim());
    invitation = (url.searchParams.get('code') ?? url.pathname.split('/').filter(Boolean).at(-1) ?? '').toUpperCase();
  }
  if (!invitation || ![demoCode,readState().project?.code].includes(invitation)) {
    announce('Enter a valid demo invitation code or link. Try '+demoCode+'.');
    return;
  }
  join(invitation === demoCode ? sampleProject : readState().project.name);
}
bind($('#join-code-btn'), joinByCode);
[code, link].forEach(field => field.addEventListener('keydown', event => {
  if (event.key === 'Enter') { event.preventDefault(); joinByCode(); }
}));
const declined = new Set(readState().declinedInvitations);
for (const row of $$('.invite-row')) {
  const name = $('h3', row).textContent.trim();
  row.hidden = declined.has(name);
  bind($('.accept-btn', row), () => join(name));
  bind($('.decline-btn', row), () => {
    declined.add(name);
    row.hidden = true;
    updateState({ declinedInvitations: [...declined] });
    announce('Invitation declined.');
  });
}

