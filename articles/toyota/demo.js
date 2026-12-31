const demo = document.querySelector('#demo');
const reset = demo.querySelector('.reset');

for (const panel of demo.querySelectorAll('.remote')) {
  const manual = panel.classList.contains('old');
  const buttons = panel.querySelectorAll('button');
  const start = buttons[0];
  const state = panel.querySelector(manual ? '.state' : '.banner strong');
  const detail = panel.querySelector('.banner span');
  const doors = panel.querySelector('.doors');
  const engine = panel.querySelector('.engine');
  const stats = panel.querySelector('small');
  let presses, elapsed, timer, locked;

  function setLocked(value) {
    locked = value;
    doors.textContent = locked ? 'Locked' : 'Unlocked';
    doors.classList.toggle('secured', locked);
  }

  function updateStats() {
    stats.textContent = `${presses} ${presses === 1 ? 'press' : 'presses'} · ${elapsed} s`;
  }

  function send(action) {
    for (const button of buttons) button.disabled = true;
    if (manual) {
      state.textContent = 'Request accepted. Waiting for the car…';
    } else {
      panel.setAttribute('data-working', '');
      state.textContent = action === 'lock' ? 'Locking the car before starting…' : 'Starting the car…';
    }
    timer = setTimeout(() => {
      elapsed += 30;
      updateStats();
      if (action !== 'start') {
        setLocked(action === 'lock');
        if (!manual) return send('start');
        state.textContent = locked ? 'Doors locked.' : 'Doors unlocked.';
      } else if (!locked) {
        state.textContent = 'Start refused. You need to lock the doors first.';
      } else {
        panel.removeAttribute('data-working');
        panel.setAttribute('data-running', '');
        engine.textContent = 'Running';
        state.textContent = manual ? 'The car confirmed it started.' : 'Car is running';
        if (detail) detail.textContent = 'It will turn itself off in 10 minutes.';
        start.textContent = 'Started';
        return;
      }
      for (const button of buttons) button.disabled = false;
    }, 2000);
  }

  for (const button of buttons) {
    button.onclick = () => {
      presses++;
      if (manual) elapsed += 3;
      updateStats();
      send(manual ? button.value : 'lock');
    };
  }

  function initialize() {
    clearTimeout(timer);
    presses = elapsed = 0;
    panel.removeAttribute('data-working');
    panel.removeAttribute('data-running');
    if (detail) detail.textContent = '';
    setLocked(false);
    engine.textContent = 'Off';
    state.textContent = 'Try starting the car.';
    start.textContent = 'Start';
    for (const button of buttons) button.disabled = false;
    updateStats();
  }
  reset.addEventListener('click', initialize);
  initialize();
}
demo.hidden = false;
