// Interaction states preserved from the Stitch prototype.
(function () {
      const tabs = document.querySelectorAll('.view-tab');
      const kanban = document.getElementById('kanban-view');
      const list = document.getElementById('list-view');
      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          const view = tab.getAttribute('data-view');
          tabs.forEach(function (t) {
            t.setAttribute('aria-selected', 'false');
            t.classList.remove('bg-light-primary-container', 'text-light-on-primary-container');
            t.classList.add('text-light-on-surface-variant');
          });
          tab.setAttribute('aria-selected', 'true');
          tab.classList.add('bg-light-primary-container', 'text-light-on-primary-container');
          tab.classList.remove('text-light-on-surface-variant');

          kanban.classList.toggle('hidden', view !== 'kanban');
          list.classList.toggle('hidden', view !== 'list');
        });
      });
    })();

import { initializeScreen } from '../../js/main.js';

initializeScreen('milestone-board');
import { $, $$, element } from '../../js/components/ui.js';
import { route } from '../../js/main.js';

for (const title of $$('#kanban-view h2')) {
  const link = element('a', title.textContent, 'hover:underline');
  link.href = route('submit-work', { milestone: title.textContent.trim() });
  title.replaceChildren(link);
}
for (const row of $$('#list-view tbody tr')) {
  const cell = $('td', row);
  const title = cell.textContent.trim();
  const link = element('a', title, 'hover:underline');
  link.href = route('submit-work', { milestone: title });
  cell.replaceChildren(link);
}

