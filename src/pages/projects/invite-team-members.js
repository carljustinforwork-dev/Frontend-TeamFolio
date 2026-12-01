import { initializeScreen } from '../../js/main.js';
initializeScreen('invite-team-members');

import { $, $$, byText, bind, announce } from '../../js/components/ui.js';
import { go, route } from '../../js/main.js';
import { readState, updateState, demoCode } from '../../js/services/demo-store.js';

const { project, invitations = [] } = readState();
const code = project?.code ?? demoCode;
const url = route('join-project', { code });
const link = $('main input[type=text]');
if (link) link.value = url;
for (const node of $$('main span, main p, main h1, main h2')) {
  if (node.children.length) continue;
  if (node.textContent.trim() === demoCode) node.textContent = code;
  if (project && node.textContent.trim() === 'Smart Campus Management System') node.textContent = project.name;
}
async function copy(value) {
  try { await navigator.clipboard.writeText(value); announce('Copied to clipboard.'); }
  catch { announce('Clipboard unavailable. The invitation link can be selected and copied.'); link?.select(); }
}
bind($('#copy-code-btn'), () => copy(code));
bind($('#copy-link-btn'), () => copy(url));
bind($('#share-invite-btn'), async () => {
  if (!navigator.share) { await copy(url); return; }
  try { await navigator.share({ title: 'Teamfolio invitation', url }); }
  catch (error) { if (error.name !== 'AbortError') await copy(url); }
});
const email = $('#invite-email-input');
email.required = true;
bind($('#send-invite-btn'), () => {
  if (!email.reportValidity()) return;
  const value = email.value.trim().toLowerCase();
  if (!invitations.includes(value)) invitations.push(value);
  updateState({ invitations });
  $('#invite-success-text').textContent = 'Demo invitation queued for '+value+'.';
  $('#invite-success-banner').classList.remove('hidden');
  email.value = '';
});
bind(byText('button','Enter Workspace'), () => go('leader-dashboard'));

