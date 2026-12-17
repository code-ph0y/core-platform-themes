const root = document.documentElement;
const byId = id => document.getElementById(id);
for (const [id, attribute] of [['mode','vwsMode'],['density','vwsDensity']]) {
  byId(id).addEventListener('change', event => { root.dataset[attribute] = event.target.value; });
}
const table = byId('roles');
const form = byId('role-form');
let editing = null;
function filter() {
  const query = byId('search').value.trim().toLowerCase();
  const rows = Array.from(table.rows);
  let visible = 0;
  for (const row of rows) {
    row.hidden = !Array.from(row.cells).slice(0,2).some(cell => cell.textContent.toLowerCase().includes(query));
    if (!row.hidden) visible++;
  }
  byId('role-count').textContent = String(rows.length);
  byId('results').textContent = `${visible} of ${rows.length} roles`;
}
function createMode() {
  editing = null;
  byId('form-title').textContent = 'Create role';
}
byId('search').addEventListener('input', filter);
byId('create').addEventListener('click', () => { form.reset(); createMode(); byId('name').focus(); });
table.addEventListener('click', event => {
  const button = event.target.closest('button[data-edit]');
  if (!button) return;
  form.reset();
  editing = button.closest('tr');
  byId('name').value = editing.cells[0].textContent;
  byId('label').value = editing.cells[1].textContent;
  byId('description').value = editing.dataset.description || '';
  byId('permission').checked = editing.dataset.permission === 'true';
  byId('form-title').textContent = 'Edit role';
  byId('name').focus();
});
form.addEventListener('reset', () => { createMode(); byId('form-feedback').textContent = 'Demo only — changes are kept in this preview until reload.'; });
form.addEventListener('submit', event => {
  event.preventDefault();
  const name = byId('name').value.trim(), label = byId('label').value.trim();
  if (!name || !label) { byId('form-feedback').textContent = 'Enter both a role name and display label.'; return; }
  if (Array.from(table.rows).some(row => row !== editing && row.cells[0].textContent === name)) {
    byId('form-feedback').textContent = 'That role name already exists in the preview.'; return;
  }
  const row = editing || table.insertRow();
  if (!editing) {
    for (let i = 0; i < 4; i++) row.insertCell();
    const badge = document.createElement('span'); badge.className = 'vws-badge'; badge.textContent = 'Example'; row.cells[2].append(badge);
    const button = document.createElement('button'); button.type = 'button'; button.className = 'vws-button'; button.dataset.edit = ''; button.textContent = 'Edit'; row.cells[3].append(button);
  }
  row.cells[0].textContent = name; row.cells[1].textContent = label;
  row.dataset.description = byId('description').value;
  row.dataset.permission = String(byId('permission').checked);
  form.reset(); filter();
  byId('form-feedback').textContent = 'Example role saved locally for this preview.';
});
filter();
