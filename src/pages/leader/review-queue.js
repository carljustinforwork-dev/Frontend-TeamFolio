import { initializeScreen } from '../../js/main.js';
initializeScreen('review-queue');

import { $, $$, byText, bind, element, downloadFile, announce } from '../../js/components/ui.js';
import { route } from '../../js/main.js';
import { readState, updateSubmission } from '../../js/services/demo-store.js';

const templateCards = $$('main section:first-child button');
const keys = ['architecture', 'booking-api', 'wireframe'];
const sampleFiles = ['Campus_Architecture_v3.pdf', 'Room_Booking_API.txt', 'Student_Portal_Wireframe.png'];
const records = new Map(templateCards.map((card, index) => {
  const title = $('[data-design-text-token="title-md"]', card).textContent.trim();
  const person = $('[data-design-text-token="label-md"]', card).textContent.split(' • ')[0];
  const milestone = $('[data-design-text-token="body-sm"]', card).textContent.split(' • ')[0];
  return [keys[index], { card, title, person, milestone, files: [{ name: sampleFiles[index] }] }];
}));
const state = readState();
const list = templateCards[0]?.parentElement;
for (const [id, record] of Object.entries(state.submissions ?? {})) {
  const sample = records.get(id);
  if (sample) { Object.assign(sample, record); continue; }
  if (!record.title || !list) continue;
  const card = element('button', record.title, 'text-left rounded-lg border border-light-outline-variant bg-light-surface p-tf-md');
  list.append(card);
  records.set(id, { ...record, card, person: state.profile?.[0] ?? state.name ?? 'Student Member' });
}

const [previewPanel, detail] = $$('main article');
const preview = previewPanel.lastElementChild;
const originalPreview = [...preview.childNodes].map(node => node.cloneNode(true));
const thread = $('#comment-thread');
const originalComments = [...thread.childNodes].map(node => node.cloneNode(true));
const comment = $('#new-comment-input');
comment.setAttribute('aria-label', 'Write a comment');
const initialNote = $('p', detail).textContent.trim();
const status = $('#review-status-text');
const pill = $('#review-status-pill');
let selected;
function display(id) {
  selected = id;
  const item = records.get(id);
  for (const [key, { card }] of records) {
    const active = key === id;
    card.setAttribute('aria-pressed', String(active));
    for (const name of ['border-2','border-light-primary','bg-light-primary-container']) card.classList.toggle(name, active);
    for (const name of ['border','border-light-outline-variant','bg-light-surface']) card.classList.toggle(name, !active);
  }
  $('h2', detail).textContent = item.person;
  $('h2', detail).parentElement.previousElementSibling.textContent = item.person.split(' ').map(word => word[0]).slice(0, 2).join('');
  $('h2 + span', detail).textContent = 'Milestone: '+item.milestone;
  $('p', detail).textContent = item.note || (id === 'architecture' ? initialNote : 'No submission note provided.');
  $('header [data-design-text-token="title-md"]', previewPanel).textContent = item.files?.[0]?.name ?? item.title;
  $('header [data-design-text-token="body-sm"]', previewPanel).textContent = id === 'architecture' ? 'PDF • 2.4 MB • 4 pages' : 'Demo attachment metadata';
  preview.replaceChildren(...(id === 'architecture' ? originalPreview.map(node => node.cloneNode(true)) : [element('h3', item.title, 'font-title text-title-lg'), element('p', (item.files ?? []).map(file => file.name).join(', '), 'break-all')]));
  thread.replaceChildren(...(id === 'architecture' ? originalComments.map(node => node.cloneNode(true)) : []));
  for (const text of item.comments ?? []) thread.append(element('p', text, 'rounded bg-light-surface-low p-tf-sm'));
  if (item.feedback) thread.append(element('p', item.feedback, 'rounded bg-behind-container p-tf-sm text-on-behind-container'));
  status.textContent = { approved: 'Approved', 'needs-changes': 'Needs Changes' }[item.status] ?? 'Needs Review';
  const palettes = { approved: ['bg-approved-container','text-on-approved-container'], 'needs-changes': ['bg-behind-container','text-on-behind-container'], pending: ['bg-needs-review-container','text-on-needs-review-container'] };
  pill.classList.remove(...Object.values(palettes).flat());
  pill.classList.add(...(palettes[item.status] ?? palettes.pending));
  $('#approve-banner').classList.toggle('hidden', item.status !== 'approved');
  $('#approve-btn').disabled = item.status === 'approved';
  byText('a','Request Changes',detail).href = route('request-changes', { review: id });
  comment.placeholder = 'Write a comment for '+item.person.split(' ')[0]+'…';
}
for (const [id, item] of records) bind(item.card, () => display(id));
const requested = new URLSearchParams(location.search).get('review');
if (records.size) display(records.has(requested) ? requested : records.keys().next().value);
bind($('#approve-btn'), () => {
  const item = records.get(selected);
  item.status = 'approved';
  updateSubmission(selected, { id: selected, title: item.title, milestone: item.milestone, status: item.status });
  display(selected);
});
function post() {
  const text = comment.value.trim();
  if (!text) return;
  const item = records.get(selected);
  item.comments = [...(item.comments ?? []), text];
  updateSubmission(selected, { id: selected, comments: item.comments });
  display(selected);
  comment.value = '';
  announce('Comment added.');
}
bind($('#post-comment-btn'), post);
comment.addEventListener('keydown', event => { if (event.key === 'Enter') post(); });
bind(byText('button','Download',previewPanel), () => {
  const item = records.get(selected);
  downloadFile('teamfolio-submission-receipt.txt', [item.title, item.milestone, ...(item.files ?? []).map(file => file.name)].join('\n'));
});

