import { initializeScreen } from '../../js/main.js';
initializeScreen('submit-work');

import { $, $$, byText, bind, announce, element } from '../../js/components/ui.js';
import { readState, updateState, updateSubmission } from '../../js/services/demo-store.js';

const panel = $('main article');
const [project, milestone] = $$('select', panel);
const title = $('input[type=text]', panel);
const [description, note] = $$('textarea', panel);
const browse = byText('button', 'browse your computer');
const zone = browse.closest('.border-dashed');
const picker = element('input');
picker.type = 'file';
picker.multiple = true;
picker.hidden = true;
picker.setAttribute('aria-label', 'Select files');
zone.append(picker);
const files = zone.nextElementSibling;
const demoRows = [...files.children];
const current = readState();
const query = new URLSearchParams(location.search);
const previous = current.submissions?.[query.get('revise')];
if (current.project?.name && ![...project.options].some(option => option.value === current.project.name)) {
  project.add(new Option(current.project.name));
}
function selectMilestone(value) {
  if (!value) return;
  const text = [...milestone.options].find(option => option.value.startsWith(value))?.value;
  if (!text) milestone.add(new Option(value));
  milestone.value = text ?? value;
}
const draft = previous ?? current.draft;
if (draft) {
  project.value = draft.project ?? project.value;
  selectMilestone(draft.milestone);
  title.value = draft.title ?? title.value;
  description.value = draft.description ?? description.value;
  note.value = draft.note ?? note.value;
}
selectMilestone(query.get('milestone'));
const queued = new Map();
function addAttachment(resource, simulated) {
  const key = crypto.randomUUID();
  const card = element('div', '', 'flex flex-wrap items-center gap-tf-sm rounded-lg border border-light-outline-variant bg-light-surface-low p-tf-md');
  const label = element('span', resource.name, 'min-w-0 flex-1 break-all font-label text-label-lg');
  const meter = element('progress', '', 'w-20 accent-light-primary');
  meter.max = 100;
  meter.value = simulated ? 0 : 100;
  meter.setAttribute('aria-label', 'Upload progress for '+resource.name);
  const remove = element('button', simulated ? 'Cancel' : 'Remove', 'min-h-11 text-light-primary underline');
  card.append(label, meter, remove);
  files.append(card);
  const timer = simulated ? setInterval(() => {
    meter.value = Math.min(100, meter.value + 20);
    if (meter.value === 100) { clearInterval(timer); remove.textContent = 'Remove'; }
  }, 160) : null;
  bind(remove, () => { clearInterval(timer); queued.delete(key); card.remove(); });
  queued.set(key, { resource, meter });
}
if (draft?.files || query.has('revise')) demoRows.forEach(card => card.remove());
for (const resource of draft?.files ?? []) addAttachment(resource, false);
for (const row of demoRows) bind($('button', row), () => row.remove());

function addFiles(entries) {
  for (const file of entries) {
    if (file.size > 50 * 1024 * 1024) { announce(file.name+' exceeds 50 MB.'); continue; }
    addAttachment({ name: file.name, bytes: file.size, type: file.type }, true);
  }
}
bind(browse, () => picker.click());
picker.addEventListener('change', () => {
  addFiles(picker.files);
  picker.value = '';
});
zone.addEventListener('dragover', event => { event.preventDefault(); zone.classList.add('ring-2'); });
zone.addEventListener('dragleave', () => zone.classList.remove('ring-2'));
zone.addEventListener('drop', event => {
  event.preventDefault();
  zone.classList.remove('ring-2');
  addFiles(event.dataTransfer.files);
});
const linkForm = element('form', '', 'flex flex-wrap gap-tf-sm');
const external = element('input', '', 'min-w-0 flex-1 rounded border border-light-outline p-tf-sm');
external.type = 'url';
external.required = true;
external.placeholder = 'https://';
external.setAttribute('aria-label', 'External link');
const add = element('button', 'Add external link', 'min-h-11 text-light-primary underline');
add.type = 'submit';
linkForm.append(external, add);
zone.after(linkForm);
linkForm.addEventListener('submit', event => {
  event.preventDefault();
  const url = new URL(external.value);
  if (!['https:', 'http:'].includes(url.protocol)) { announce('Use an HTTP or HTTPS link.'); return; }
  addAttachment({ name: url.href, type: 'link' }, false);
  external.value = '';
});
function gather() {
  const metadata = [...queued.values()].map(item => item.resource);
  if (demoRows[0]?.isConnected) metadata.push({ name: 'Campus_Architecture_v3.pdf', type: 'application/pdf' });
  return { title: title.value.trim(), project: project.value, milestone: milestone.value.split(' (Due ')[0],
    description: description.value, note: note.value, files: metadata };
}
bind(byText('button', 'Save Draft'), () => {
  updateState({ draft: gather() });
  announce('Draft saved in this browser.');
});
bind($('#submit-review-btn'), () => {
  const item = gather();
  if (!item.title || !item.files.length) { announce('Enter a title and attach a file or link.'); return; }
  if ([...queued.values()].some(item => item.meter.value < 100)) { announce('Wait for the simulated upload to finish.'); return; }
  const id = query.get('revise') ?? crypto.randomUUID();
  updateSubmission(id, { ...item, id, status: 'pending', date: new Date().toISOString() });
  updateState({ draft: null });
  $('#submit-success-banner').classList.remove('hidden');
  $('#submit-review-btn').disabled = true;
});

