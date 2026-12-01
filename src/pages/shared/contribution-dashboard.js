import { initializeScreen } from '../../js/main.js';
import { animateCounts } from '../../js/components/count-up.js';

initializeScreen('contribution-dashboard');
animateCounts();
import { $$ } from '../../js/components/ui.js';
const filters = $$('main select');
const cards = $$('main article').filter(card => card.querySelector('h2'));
function filter() {
  const terms = filters.filter(control => control.selectedIndex > 0).map(control => control.value.toLowerCase());
  for (const card of cards) card.hidden = !terms.every(term => card.textContent.toLowerCase().includes(term));
}
filters.forEach(control => control.addEventListener('change', filter));

