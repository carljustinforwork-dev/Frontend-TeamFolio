import { initializeScreen } from '../../js/main.js';
import { animateCounts } from '../../js/components/count-up.js';

initializeScreen('professor-dashboard');
animateCounts();
import { $$ } from '../../js/components/ui.js';
import { route } from '../../js/main.js';
for (const link of $$('main a')) {
  const label = link.textContent;
  if (label.includes('Export CSV')) link.href = route('professor-reports', { export: 'csv' });
  if (label.includes('Export PDF')) link.href = route('professor-reports', { export: 'pdf' });
}

