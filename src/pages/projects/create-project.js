import { initializeScreen } from '../../js/main.js';

initializeScreen('create-project');
import { $, $$, byText, activate } from '../../js/components/ui.js';
import { go } from '../../js/main.js';
import { updateState } from '../../js/services/demo-store.js';

const form = $('main form');
const fields = $$('input, textarea, select', form);
const [name, course, school, description, professor, size, start, end] = fields;
for (const field of [name, course, school, start, end]) field.required = true;
function updateDeadline() { end.min = start.value; }
start.addEventListener('input', updateDeadline);
updateDeadline();
activate(form, byText('a', 'Create New Project'), () => {
  const project = { name: name.value.trim(), course: course.value, school: school.value,
    description: description.value, professor: professor.value, size: size.value,
    start: start.value, end: end.value, code: 'TF-'+crypto.randomUUID().slice(0, 8).toUpperCase() };
  updateState({ project, role: 'Student Leader' });
  go('invite-team-members');
});

