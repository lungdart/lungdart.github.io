// House Lights preview, pared down to Move and Twinkle.
const lights = document.querySelector('#lights');
const play = document.querySelector('#play');
const speed = document.querySelector('#speed');
const twinkle = document.querySelector('#twinkle');
const fract = x => x - Math.floor(x);
const bulbs = [];
for (const [start, end, y, count] of [[51, 389, 190, 22], [355, 670, 129, 21]]) {
  for (let i = 0; i < count; i++) {
    const bulb = document.createElementNS(lights.namespaceURI, 'use');
    bulb.setAttribute('href', '#bulb');
    bulb.setAttribute('x', start + (end - start) * i / (count - 1));
    bulb.setAttribute('y', y);
    lights.append(bulb);
    const phase = fract(Math.sin(bulbs.length * 127.1 + 3 * 311.7) * 43758.5453) * 40;
    bulbs.push({bulb, phase});
  }
}

let time = 0, offset = 0, last = 0;
function draw() {
  bulbs.forEach(({bulb, phase}, i) => {
    // Repeated stops in the palette hold each colour between transitions.
    const x = fract(i / bulbs.length * 5 - offset) * 8;
    const green = Math.max(0, Math.min(1, x - 3, 8 - x));
    const white = twinkle.checked ? Math.max(0, Math.sin(time * 1.3 + phase)) ** 24 : 0;
    const mix = value => Math.round(255 * (value + (1 - value) * white));
    bulb.style.color = `rgb(${mix(1 - green)},${mix(green)},${mix(0)})`;
  });
}

let running = !matchMedia('(prefers-reduced-motion: reduce)').matches;
let visible = false, request;
function tick(now) {
  const dt = last ? (now - last) / 1000 : 0;
  last = now;
  time += dt;
  offset += dt * speed.value / 3 * 0.08;
  draw();
  request = requestAnimationFrame(tick);
}
function sync() {
  cancelAnimationFrame(request);
  last = 0;
  play.textContent = running ? 'Pause' : 'Play';
  if (running && visible) request = requestAnimationFrame(tick);
}
play.onclick = () => { running = !running; sync(); };
twinkle.onchange = draw;
document.querySelector('.controls').hidden = false;
draw();
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  sync();
}).observe(document.querySelector('#house'));
