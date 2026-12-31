const duration = document.querySelector('#duration');
function drawExample() {
  const weeks = Number(duration.value);
  const label = `${weeks} ${weeks === 1 ? 'week' : 'weeks'}`;
  document.querySelector('#weeks').value = label;
  duration.setAttribute('aria-valuetext', label);
  document.querySelector('#example-desc').textContent =
    `Both prices rise 30 cents in one week and fall back over ${label}. The gap stays at 50 cents.`;
  const end = 138 + 60 * weeks;
  document.querySelector('#wholesale').setAttribute('points', `78,202 138,142 ${end},202 498,202`);
  document.querySelector('#pump').setAttribute('points', `78,102 138,42 ${end},102 498,102`);
}
duration.oninput = drawExample;
drawExample();
document.querySelector('#duration-controls').hidden = false;

// Response magnitudes in cents for a 10-cent shock, with the interval
// for the contrast estimated from the joint covariance of the coefficients.
const estimates = {
  first: {rise: 10.3143, fall: 12.5443, low: -4.716, high: 0.256},
  total: {rise: 10.9827, fall: 12.0622, low: -3.082, high: 0.923}
};
const horizon = document.querySelector('#horizon');
function cents(n) {
  return `${n < 0 ? '−' : '+'}${Math.abs(n).toFixed(1)}¢`;
}
function drawResults() {
  const {rise, fall, low, high} = estimates[horizon.querySelector(':checked').value];
  for (const [selector, value] of [['.up', rise], ['.down', -fall]]) {
    const row = document.querySelector(selector);
    row.querySelector('span').style.width = `${100 * Math.abs(value) / 14}%`;
    row.querySelector('b').textContent = cents(value);
  }
  document.querySelector('#interval').textContent =
    `Estimated difference: ${cents(rise - fall)}. 95% confidence interval: ${cents(low)} to ${cents(high)}.`;
}
horizon.onchange = drawResults;
drawResults();
horizon.hidden = false;
