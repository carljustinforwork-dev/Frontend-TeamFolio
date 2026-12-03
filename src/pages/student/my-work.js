import { initializeScreen } from '../../js/main.js';
initializeScreen('my-work');

import { $, $$, element } from '../../js/components/ui.js';
import { route } from '../../js/main.js';
import { readState } from '../../js/services/demo-store.js';

const sample = $('.submission-card[data-status="needs-changes"]');
const resubmit = sample && $('a', sample);
if (resubmit) resubmit.href = route('submit-work', { milestone: 'System Design', revise: 'architecture' });
const cards = $('.submission-card')?.parentElement;
for (const item of Object.values(readState().submissions ?? {})) {
  if (!item?.title || !cards) continue;
  const card = element('article', '', 'submission-card rounded-lg border border-light-outline-variant bg-light-surface p-tf-lg shadow-sm');
  card.dataset.status = item.status;
  const statuses = { pending: 'Pending Review', approved: 'Approved', 'needs-changes': 'Needs Changes' };
  card.append(element('h2', item.title, 'font-title text-title-lg'),
    element('p', [item.milestone, item.date && new Date(item.date).toLocaleDateString(), statuses[item.status]].filter(Boolean).join(' · ')),
    element('p', (item.files ?? []).map(file => file.name).join(', '), 'break-all'));
  if (item.feedback && item.status === 'needs-changes') {
    card.append(element('p', 'Your team leader requested changes. '+item.feedback, 'mt-tf-sm rounded bg-behind-container p-tf-sm text-on-behind-container'));
    const link = element('a', 'Resubmit', 'inline-block py-tf-sm text-light-primary underline');
    link.href = route('submit-work', { revise: item.id });
    card.append(link);
  }
  cards.prepend(card);
}
const filters = $$('.work-tab');
const submissions = $$('.submission-card');
for (const tab of filters) {
  const filter = tab.dataset.filter;
  const count = submissions.filter(card => filter === 'all' || card.dataset.status === filter).length;
  tab.textContent = tab.textContent.trim().replace(/\(\d+\)/, '('+count+')');
  tab.setAttribute('aria-pressed', String(filter === 'all'));
  tab.addEventListener('click', () => {
    for (const other of filters) {
      const selected = other === tab;
      other.setAttribute('aria-pressed', String(selected));
      other.classList.toggle('bg-light-primary-container', selected);
      other.classList.toggle('text-light-on-primary-container', selected);
      other.classList.toggle('text-light-on-surface-variant', !selected);
    }
    for (const card of submissions) card.hidden = filter !== 'all' && card.dataset.status !== filter;
  });
}

