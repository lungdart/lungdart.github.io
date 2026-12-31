// Fixed examples, not a general kinship calculator. Columns follow the diagram.
const views = {
  Dot: ['You', 'Daughter', 'Daughter', 'Daughter’s partner', 'Granddaughter', 'Granddaughter', 'No label'],
  May: ['Mother', 'You', 'Sister', 'Sister’s partner', 'Daughter', 'Niece', 'No label'],
  Jo:  ['Mother', 'Sister', 'You', 'Partner', 'Niece', 'Daughter', 'Stepdaughter'],
  Len: ['Partner’s mother', 'Partner’s sister', 'Partner', 'You', 'Partner’s niece', 'Stepdaughter', 'Daughter'],
  Ava: ['Grandmother', 'Mother', 'Aunt', 'Aunt’s partner', 'You', 'First cousin', 'No label'],
  Bea: ['Grandmother', 'Aunt', 'Mother', 'Stepfather', 'First cousin', 'You', 'Stepsister'],
  Ivy: ['No label', 'No label', 'Stepmother', 'Father', 'No label', 'Stepsister', 'You']
};
const notes = {
  Dot: 'May and Jo are Dot’s daughters. Their daughters Ava and Bea share a grandmother.',
  May: 'May’s sister Jo is Bea’s mother. That makes Bea May’s niece.',
  Jo: 'Jo → Len → Ivy. Ivy is the daughter of Jo’s partner, so she’s Jo’s stepdaughter.',
  Len: 'Len → Jo → Bea. Len is Bea’s stepfather and Ivy’s father.',
  Ava: 'Ava → May → Dot → Jo → Len → Ivy. There’s a path to Ivy but no label for it here. Pick Bea to see what changes.',
  Bea: 'Bea → Jo → Len → Ivy. Bea and Ivy are stepsisters because their parents are partners. Ava is still Bea’s first cousin.',
  Ivy: 'Ivy → Len → Jo → Dot → May → Ava. Ava is Ivy’s stepsister’s cousin. The tree leaves that one unlabelled.'
};
const people = document.querySelectorAll('.branches button');
document.querySelector('.tree figcaption span').hidden = false;
function show(person) {
  people.forEach((button, i) => {
    const label = views[person][i];
    button.setAttribute('aria-pressed', label === 'You');
    button.querySelector('span').textContent = label;
  });
  document.querySelector('.tree output').textContent = notes[person];
}
people.forEach(button => button.addEventListener('click', () => show(button.firstChild.textContent)));
show('Ava');
