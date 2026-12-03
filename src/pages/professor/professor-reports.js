import { initializeScreen } from '../../js/main.js';
initializeScreen('professor-reports');

import { $, $$, bind, downloadFile } from '../../js/components/ui.js';

const data = $$('main table tr').map(row => [...row.cells].map(cell => cell.textContent.trim().replace(/\s+/g,' ')));
const quote = value => '"'+(/^[=+\-@\t\r]/.test(value) ? "'"+value : value).replaceAll('"','""')+'"';
bind($('#export-csv-btn'), () => downloadFile('teamfolio-contribution-log.csv', data.map(row => row.map(quote).join(',')).join('\r\n'), 'text/csv'));
bind($('#export-pdf-btn'), () => window.print());
const action = new URLSearchParams(location.search).get('export');
if (action === 'csv' || action === 'pdf') {
  history.replaceState({}, '', location.pathname);
  $(action === 'csv' ? '#export-csv-btn' : '#export-pdf-btn').focus();
}

