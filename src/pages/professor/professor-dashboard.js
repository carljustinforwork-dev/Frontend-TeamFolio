import { initializeScreen } from '../../js/main.js';

initializeScreen('professor-dashboard');
import { $$ } from '../../js/components/ui.js';
import { route } from '../../js/main.js';
for (const link of $$('main a')) {
  const label = link.textContent;
  if (label.includes('Export CSV')) link.href = route('professor-reports', { export: 'csv' });
  if (label.includes('Export PDF')) link.href = route('professor-reports', { export: 'pdf' });
}

