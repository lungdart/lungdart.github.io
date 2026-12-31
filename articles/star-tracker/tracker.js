const byId = id => document.getElementById(id);
const balance = byId('balance');
const amount = byId('amount');
const log = byId('history');
const note = byId('note');
const reason = byId('reason');
const buttons = document.querySelectorAll('.actions button');
let pending;

function update() {
  const valid = amount.value !== '' && amount.validity.valid;
  byId('less').disabled = !valid || +amount.value <= 1;
  byId('more').disabled = !valid || +amount.value >= 100;
  for (const button of buttons) {
    const add = button.dataset.sign === '1';
    button.disabled = !valid || (!add && +balance.value === 0);
    button.querySelector('b').textContent = (add ? '+' : '−') + (valid ? amount.value : '?');
    button.setAttribute('aria-label', `${add ? 'Add' : 'Spend'} ${amount.value} stars`);
  }
}

function record(change, text, when = new Date().toLocaleTimeString([], {hour:'numeric', minute:'2-digit'})) {
  balance.value = +balance.value + change;
  const row = document.createElement('li');
  const value = document.createElement('b');
  value.className = change > 0 ? 'earn' : 'spend';
  value.textContent = (change > 0 ? '+' : '−') + Math.abs(change);
  const time = document.createElement('small');
  time.textContent = when;
  row.append(value, time);
  if (text) {
    const label = document.createElement('i');
    label.textContent = text;
    row.append(label);
  }
  log.prepend(row);
  log.scrollTop = 0;
  update();
}

function reset() {
  log.replaceChildren();
  balance.value = 0;
  amount.value = 1;
  byId('ask').checked = false;
  record(30, 'Reading', 'Saturday');
  record(-10, 'Roblox', 'Sunday');
  record(4, 'Math', 'Monday');
}

byId('less').onclick = () => { amount.stepDown(); update(); };
byId('more').onclick = () => { amount.stepUp(); update(); };
amount.oninput = update;
byId('reset').onclick = reset;

for (const button of buttons) {
  let started;
  button.oncontextmenu = event => event.preventDefault();
  button.onpointerdown = event => { started = event.timeStamp; };
  button.onpointercancel = () => { started = undefined; };
  button.onclick = event => {
    const held = event.detail > 0 && event.timeStamp - started >= 500;
    started = undefined;
    pending = Math.max(-balance.value, button.dataset.sign * amount.value);
    if (!held && !byId('ask').checked) return record(pending);
    reason.value = '';
    note.querySelector('label').textContent = pending > 0 ? `Add ${pending} stars` : `Spend ${-pending} stars`;
    note.showModal();
  };
}
byId('cancel').onclick = () => note.close();
note.querySelector('form').onsubmit = event => {
  event.preventDefault();
  record(pending, reason.value.trim());
  note.close();
};
reset();
byId('example').hidden = false;
