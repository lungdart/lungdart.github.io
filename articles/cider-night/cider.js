const get = id => document.getElementById(id);
const names = ['Alex','Jo','Pat','Lee'];
// One character per friend: 0 unavailable, 1 yes, 2 maybe.
const sample = ['1000','2020','1111','1112','0200','0010','0000',
                '0100','0002','1100','1102','1011','0020','0001'];
const votes = Array(14).fill(0);
const dates = sample.map((_, i) => new Date(2026, 7, 26 + i)
  .toLocaleDateString('en-US', {weekday:'short', month:'short', day:'numeric'}));
const picker = get('picker');
const full = get('full');
const pick = get('pick');
let expanded = false;

function score(row, index) {
  const people = state => names.filter((_, i) => +row[i] === state)
    .concat(votes[index] === state ? ['You'] : []);
  return {index, yes:people(1), maybe:people(2)};
}

function render() {
  const ranked = sample.map(score).sort((a,b) =>
    b.yes.length - a.yes.length || b.maybe.length - a.maybe.length || a.index - b.index);
  get('status').textContent = ranked[0].yes.length === 5
    ? `All five can make ${dates[ranked[0].index]}!`
    : `${dates[ranked[0].index]} leads · ${ranked[0].yes.length} of 5 can make it`;
  get('nights').replaceChildren();
  for (const {index,yes,maybe} of ranked.slice(0, expanded ? 14 : 3)) {
    const row = document.createElement('div');
    row.className = 'night';
    const info = document.createElement('div');
    const title = document.createElement('b');
    title.textContent = `${dates[index]} · ${yes.length} yes`;
    const list = document.createElement('small');
    list.textContent = [yes.join(', '), maybe.length ? `Maybe: ${maybe.join(', ')}` : '']
      .filter(Boolean).join(' · ') || 'Nobody yet';
    info.append(title,list);
    const join = document.createElement('button');
    const inAlready = votes[index] === 1;
    join.textContent = inAlready ? '✓ In' : 'I’m in';
    join.className = inAlready ? 'yes' : '';
    join.setAttribute('aria-pressed', inAlready);
    join.setAttribute('aria-label', `I’m in for ${dates[index]}`);
    join.id = `join-${index}`;
    join.onclick = () => {
      votes[index] = inAlready ? 0 : 1;
      render();
      (get(join.id) || pick).focus({preventScroll:true});
    };
    row.append(info,join);
    get('nights').append(row);
  }
  votes.forEach((vote,i) => {
    const button = get('dates').children[i];
    button.className = ['','yes','maybe'][vote];
    button.lastChild.textContent = ['No','Yes','Maybe'][vote];
  });
}

dates.forEach((date,i) => {
  const button = document.createElement('button');
  button.append(date,document.createElement('span'));
  button.onclick = () => { votes[i] = (votes[i]+1)%3; render(); };
  get('dates').append(button);
});
full.onclick = () => {
  expanded = !expanded;
  full.textContent = expanded ? 'Top three' : 'Full results';
  full.setAttribute('aria-expanded', expanded);
  render();
  if (expanded) get('status').scrollIntoView({block:'start'});
};
pick.onclick = () => {
  picker.hidden = !picker.hidden;
  pick.setAttribute('aria-expanded', !picker.hidden);
  pick.textContent = picker.hidden ? 'Pick your nights' : 'Hide picker';
  if (!picker.hidden) picker.scrollIntoView({block:'nearest'});
};
get('done').onclick = () => { pick.click(); pick.focus(); };
get('clear').onclick = () => { votes.fill(0); render(); };
get('weekend').onclick = () => {
  for (const i of [2,3,9,10]) votes[i] = 1;
  render();
};
render();
get('poll').hidden = false;

const table = document.querySelector('.report table');
const body = table.tBodies[0];
for (const button of table.querySelectorAll('button')) {
  button.onclick = () => {
    const header = button.parentElement;
    const ascending = header.getAttribute('aria-sort') === 'descending';
    table.querySelector('[aria-sort]').removeAttribute('aria-sort');
    header.setAttribute('aria-sort', ascending ? 'ascending' : 'descending');
    const value = row => parseFloat(row.cells[button.dataset.col].textContent);
    body.append(...Array.from(body.rows).sort((a,b) =>
      ascending ? value(a)-value(b) : value(b)-value(a)));
  };
}
