import { initializeScreen } from '../../js/main.js';
initializeScreen('project-completion');

import { $, bind, announce } from '../../js/components/ui.js';
import { readState, updateState } from '../../js/services/demo-store.js';

function render() {
  const state = readState();
  $('#mark-complete-label').textContent = state.projectCompleted ? 'Completed' : 'Mark Project Completed';
  $('#archive-btn-label').textContent = state.projectArchived ? 'Project Archived' : 'Archive Project';
  $('#project-status-badge').textContent = state.projectArchived ? 'Archived • Read-Only' : state.projectCompleted ? 'Completed' : '6 / 6 Milestones Approved';
  $('#archive-project-btn').disabled = Boolean(state.projectArchived);
  $('#mark-complete-btn').disabled = Boolean(state.projectCompleted);
  $('#status-banner').classList.toggle('hidden', !state.projectCompleted);
  $('#status-banner-text').textContent = state.projectArchived
    ? 'Project moved to Archived Projects.'
    : 'Project marked complete in this demo.';
}
render();
bind($('#mark-complete-btn'), () => { updateState({ projectCompleted: true }); render(); announce('Project marked complete.'); });
bind($('#archive-project-btn'), () => {
  if (!readState().projectCompleted) { announce('Mark the project complete before archiving.'); return; }
  updateState({ projectArchived: true });
  render();
  announce('Project archived.');
});
bind($('#generate-report-btn'), () => window.print());

