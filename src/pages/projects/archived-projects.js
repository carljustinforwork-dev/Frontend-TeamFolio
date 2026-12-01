import { initializeScreen } from '../../js/main.js';
initializeScreen('archived-projects');

import { $, $$, bind, announce } from '../../js/components/ui.js';
import { route } from '../../js/main.js';
import { readState, updateState, sampleProject } from '../../js/services/demo-store.js';

const state = readState();
const restored = new Set(state.restoredProjects);
const first = $('.archive-card');
if (state.projectArchived && first) {
  const name = state.project?.name ?? sampleProject;
  const matchingCard = $$('.archive-card').find(card => $('.restore-btn', card).dataset.project === name);
  const card = matchingCard ?? first.cloneNode(true);
  restored.delete(name);
  $('h2, h3', card).textContent = name;
  $('.restore-btn',card).dataset.project = name;
  card.dataset.current = 'true';
  if (!matchingCard) first.before(card);
}
const cards = $$('.archive-card');
const tabs = $$('.archive-tab');
function filter(selected = tabs[0]) {
  const category = selected.dataset.filter;
  for (const tab of tabs) {
    const active = tab === selected;
    tab.setAttribute('aria-pressed', String(active));
    tab.classList.toggle('bg-light-primary', active);
    tab.classList.toggle('text-light-on-primary', active);
    tab.classList.toggle('bg-light-surface', !active);
    tab.classList.toggle('text-light-on-surface-variant', !active);
  }
  for (const card of cards) {
    const name = $('.restore-btn',card).dataset.project;
    card.hidden = restored.has(name) || (category !== 'all' && card.dataset.category !== category);
  }
}
for (const tab of tabs) bind(tab, () => filter(tab));
for (const card of cards) {
  const restore = $('.restore-btn',card);
  const name = restore.dataset.project;
  bind(restore, () => {
    restored.add(name);
    updateState({ restoredProjects: [...restored], ...(card.dataset.current ? { projectArchived: false } : {}) });
    card.hidden = true;
    announce(name+' restored to the demo workspace.');
  });
  const report = $('a[href*="project-completion"]',card);
  if (report) report.href = route('project-completion', { project: name });
}
filter();

