import { initializeScreen } from '../../js/main.js';
initializeScreen('request-changes');

import { $, $$, bind } from '../../js/components/ui.js';
import { route } from '../../js/main.js';
import { readState, updateSubmission } from '../../js/services/demo-store.js';

const id = new URLSearchParams(location.search).get('review') ?? 'architecture';
const saved = readState().submissions?.[id];
const names = { architecture: 'Architecture Diagram & ERD v3', 'booking-api': 'Room Booking API Endpoints', wireframe: 'Student Portal Wireframe Kit' };
const feedback = $('textarea');
if (id !== 'architecture') feedback.value = saved?.feedback ?? '';
feedback.required = true;
for (const anchor of $$('a[href*="review-queue"]')) anchor.href = route('review-queue', { review: id });
bind($('#submit-feedback-btn'), () => {
  if (!feedback.value.trim()) { feedback.value = ''; feedback.reportValidity(); return; }
  const requested = $$('input[type=checkbox]:checked').map(field => field.closest('label')?.textContent.trim()).filter(Boolean);
  const due = $('input[type=date]').value;
  const text = [feedback.value.trim(), ...requested, due ? 'Revision due '+due : ''].filter(Boolean).join(' · ');
  updateSubmission(id, { id, title: saved?.title ?? names[id] ?? 'Submission', status: 'needs-changes', feedback: text });
  $('#feedback-sent-banner').classList.remove('hidden');
  $('#submit-feedback-btn').disabled = true;
});

