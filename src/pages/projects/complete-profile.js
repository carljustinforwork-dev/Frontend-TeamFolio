// Interaction states preserved from the Stitch prototype.
(function () {
      const tabs = document.querySelectorAll('.profile-role-tab');
      const studentForm = document.getElementById('student-profile-form');
      const profForm = document.getElementById('professor-profile-form');

      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          const role = tab.getAttribute('data-profile-role');
          tabs.forEach(function (t) {
            t.setAttribute('aria-selected', 'false');
            t.classList.remove('bg-light-surface', 'text-light-on-surface', 'shadow-sm');
            t.classList.add('text-light-on-surface-muted');
          });
          tab.setAttribute('aria-selected', 'true');
          tab.classList.add('bg-light-surface', 'text-light-on-surface', 'shadow-sm');
          tab.classList.remove('text-light-on-surface-muted');

          studentForm.classList.toggle('hidden', role !== 'student');
          profForm.classList.toggle('hidden', role !== 'professor');
        });
      });
    })();

import { initializeScreen } from '../../js/main.js';

initializeScreen('complete-profile');
import { $, $$, byText, bind, announce, validate, element } from '../../js/components/ui.js';
import { go } from '../../js/main.js';
import { readState, updateState } from '../../js/services/demo-store.js';

const state = readState();
if (state.role === 'Professor / Teacher') $('[data-profile-role="professor"]').click();
const photo = element('input');
photo.type = 'file';
photo.accept = 'image/*';
photo.hidden = true;
document.body.append(photo);
const photoButton = $('button[aria-label="Upload profile photo"]');
bind(photoButton, () => photo.click());
photo.addEventListener('change', () => {
  const file = photo.files[0];
  if (!file || !file.type.startsWith('image/') || file.size > 1024 * 1024) {
    announce('Choose an image up to 1 MB.');
    return;
  }
  const reader = new FileReader();
  reader.addEventListener('load', () => {
    updateState({ photo: reader.result });
    showPhoto(reader.result);
  });
  reader.readAsDataURL(file);
});
function showPhoto(source) {
  const image = element('img', '', 'h-full w-full rounded-full object-cover');
  image.src = source;
  image.alt = '';
  photoButton.prepend(image);
  image.nextElementSibling?.classList.add('hidden');
}
if (state.photo) showPhoto(state.photo);
const studentFields = $$('#student-profile-form input');
if (state.name) studentFields[0].value = state.name;
if (state.email) studentFields[1].value = state.email;
function saveProfile() {
  const professor = $('[data-profile-role="professor"]').getAttribute('aria-selected') === 'true';
  const fields = $$('input, select', $(professor ? '#professor-profile-form' : '#student-profile-form'));
  fields.slice(0, 4).forEach(field => { field.required = true; });
  if (!validate(fields)) return;
  const role = professor ? 'Professor / Teacher' : state.role === 'Student Leader' ? state.role : 'Student Member';
  updateState({ role, profile: fields.map(field => field.value) });
  go(professor ? 'professor-dashboard' : role === 'Student Leader' ? 'create-project' : 'join-project');
}
bind(byText('a', 'Save & Continue'), saveProfile);
$$('main form').forEach(form => form.addEventListener('submit', event => { event.preventDefault(); saveProfile(); }));

