/* PIXEL HEARTS.exe — script.js
   ================= CUSTOMISE HERE =================
   Change any text inside the quotes. Add or remove lines freely. */
const MESSAGES = [            // Scene 3: shown one by one when she taps the button
  "You deserve beautiful days.",
  "Never forget how special you are.",
  "You make the world a little brighter.",
  "Sending you a pocket full of happiness."
];
const CARDS = [               // Scene 4: flip cards (front = emoji, back = message). Keep 4, 6 or 8.
  ["🌸", "You're braver than you think."],
  ["⭐", "You shine even on cloudy days."],
  ["🍓", "Life is sweeter with you in it."],
  ["🦋", "Your smile is my favourite thing."],
  ["🌙", "Rest well, you did your best today."],
  ["💌", "I'm always cheering for you."]
];
const LETTER = [              // Final letter: one paragraph per line
  "Just wanted to remind you that you're an amazing human.",
  "I hope life gives you plenty of reasons to smile.",
  "Whenever you need a little happiness, remember this tiny corner of the internet is always full of love for you.",
  "Lots of hugs, kisses and happiness!",
  "Love you, bestie! ♡"
];
/* ================= END CUSTOMISE ================= */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const rnd = (a, b) => a + Math.random() * (b - a);
const fx = $('#fx');
const COLORS = ['#ff9ec4', '#ffb6d2', '#ff7fae', '#d9b8ff', '#9fd0ff', '#fff'];

/* ---------- Bunny (inline SVG) ---------- */
function bunny(pink) {
  const b = pink ? '#ffc9de' : '#ffffff', o = pink ? '#f08fb5' : '#f3c9dc', ink = '#4a3552';
  const st = `stroke="${o}" stroke-width="3"`;
  return `<svg viewBox="0 0 200 240" role="img" aria-label="cute bunny">
  <g class="ear l"><ellipse cx="72" cy="48" rx="20" ry="46" fill="${b}" ${st}/><ellipse cx="72" cy="54" rx="9" ry="30" fill="#ffb6d2"/></g>
  <g class="ear r"><ellipse cx="128" cy="48" rx="20" ry="46" fill="${b}" ${st}/><ellipse cx="128" cy="54" rx="9" ry="30" fill="#ffb6d2"/></g>
  <ellipse cx="100" cy="182" rx="56" ry="50" fill="${b}" ${st}/>
  <ellipse cx="72" cy="228" rx="21" ry="10" fill="${b}" ${st}/><ellipse cx="128" cy="228" rx="21" ry="10" fill="${b}" ${st}/>
  <ellipse cx="100" cy="118" rx="62" ry="52" fill="${b}" ${st}/>
  <g class="eyes"><ellipse cx="76" cy="112" rx="7" ry="9" fill="${ink}"/><circle cx="78" cy="108" r="3" fill="#fff"/>
    <ellipse cx="124" cy="112" rx="7" ry="9" fill="${ink}"/><circle cx="126" cy="108" r="3" fill="#fff"/></g>
  <g class="shut"><path d="M68 114q8 8 16 0M116 114q8 8 16 0" fill="none" stroke="${ink}" stroke-width="3.5" stroke-linecap="round"/></g>
  <ellipse cx="58" cy="132" rx="12" ry="8" fill="#ff8fbd" opacity=".55"/><ellipse cx="142" cy="132" rx="12" ry="8" fill="#ff8fbd" opacity=".55"/>
  <ellipse cx="100" cy="124" rx="5" ry="3.5" fill="#ff7fae"/>
  <path d="M100 128q-5 9-13 3M100 128q5 9 13 3" fill="none" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>
  <g class="paw pl"><ellipse cx="66" cy="178" rx="13" ry="17" fill="${b}" ${st}/></g>
  <g class="paw pr"><ellipse cx="134" cy="178" rx="13" ry="17" fill="${b}" ${st}/></g>
</svg>`;
}
$$('.bun').forEach(el => {
  el.innerHTML = bunny('pink' in el.dataset) + (el.classList.contains('b') ? '<span class="bub">!♡</span>' : '');
  if ('wave' in el.dataset) $('svg', el).classList.add('wave');
});

/* ---------- Particles ---------- */
function heart(x, y, ch) {
  if (fx.children.length > 120) return;
  const h = document.createElement('span');
  h.className = 'h';
  h.textContent = ch || (Math.random() < .8 ? '♥' : '✦');
  Object.assign(h.style, { left: x + 'px', top: y + 'px', fontSize: rnd(12, 36) + 'px', color: COLORS[Math.random() * COLORS.length | 0] });
  h.style.setProperty('--dx', rnd(-60, 60) + 'px');
  h.style.setProperty('--d', rnd(3, 6.5) + 's');
  fx.appendChild(h);
  h.addEventListener('animationend', () => h.remove());
}
const burst = (x, y, n) => { for (let i = 0; i < n; i++) heart(x + rnd(-40, 40), y + rnd(-30, 30)); };
const rain = n => { for (let i = 0; i < n; i++) setTimeout(() => heart(rnd(0, innerWidth), innerHeight + 10), i * 60); };
function flyKiss(x, y) {
  const k = document.createElement('span');
  k.className = 'k'; k.textContent = '💋';
  k.style.left = x + 'px'; k.style.top = y + 'px';
  k.style.setProperty('--dx', rnd(-80, 80) + 'px');
  fx.appendChild(k);
  k.addEventListener('animationend', () => k.remove());
}
const center = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r]; };
setInterval(() => { if (!document.hidden) heart(rnd(0, innerWidth), innerHeight + 10); }, 1100); // gentle ambient hearts

/* ---------- Scene engine ---------- */
let cur = 0, run = 0;
const scenes = $$('.scene');
function go(i) {
  run++; cur = i;
  scenes.forEach((s, k) => s.classList.toggle('active', k === i));
  if (hooks[i]) hooks[i](run);
}
$$('[data-go]').forEach(b => b.addEventListener('click', () => { const [x, y] = center(b); burst(x, y, 6); go(cur + 1); }));
$('#replay').addEventListener('click', () => go(0));

/* Scene 2: twinkling stars */
const sky = $('#s2 .sky');
for (let i = 0; i < 16; i++) {
  const s = document.createElement('span');
  s.textContent = i % 3 ? '★' : '♥';
  Object.assign(s.style, { left: rnd(3, 92) + '%', top: rnd(3, 92) + '%', animationDelay: rnd(0, 2) + 's', color: COLORS[i % 5], fontSize: rnd(14, 26) + 'px' });
  sky.appendChild(s);
}

/* Scene 3: animated message cards, one per tap */
let mi = 0;
const b3 = $('#b3');
b3.addEventListener('click', () => {
  if (mi < MESSAGES.length) {
    const d = document.createElement('div');
    d.className = 'msg'; d.textContent = MESSAGES[mi++] + ' ♡';
    $('#s3 .msgs').appendChild(d);
    const [x, y] = center(d); burst(x, y, 5);
    if (mi === MESSAGES.length) b3.textContent = 'Continue ♡';
  } else go(4);
});

/* Scene 4: flip cards */
CARDS.forEach(([front, back]) => {
  const c = document.createElement('button');
  c.className = 'fc';
  c.innerHTML = `<div class="inner"><div class="face front">${front}</div><div class="face back">${back}</div></div>`;
  c.addEventListener('click', () => { c.classList.toggle('on'); const [x, y] = center(c); burst(x, y, 4); });
  $('#s4 .grid').appendChild(c);
});

/* Twinkles around the kiss bunny */
for (let i = 0; i < 8; i++) {
  const t = document.createElement('span');
  t.className = 'tw'; t.textContent = '✦';
  Object.assign(t.style, { left: rnd(8, 88) + '%', top: rnd(0, 70) + '%', animationDelay: rnd(0, 2) + 's' });
  $('#s5 .stage').appendChild(t);
}

/* ---------- Scene hooks ---------- */
const hooks = {
  2: () => rain(12),
  3: () => { mi = 0; $('#s3 .msgs').innerHTML = ''; b3.textContent = 'Show me ♡'; },
  4: () => $$('.fc').forEach(c => c.classList.remove('on')),
  5: async r => {                                  // the big flying-kiss scene
    const bn = $('#s5 .bun svg'), cap = $('#t5'), fin = $('#f5'), btn = $('#n5');
    cap.innerHTML = '&nbsp;'; fin.classList.remove('show'); btn.classList.add('hide'); bn.classList.remove('kiss');
    await sleep(1200);
    for (let i = 0; i < 5; i++) {
      if (r !== run) return;
      bn.classList.add('kiss'); await sleep(700);  // eyes close, paw to mouth
      if (r !== run) return;
      if (i < 3) { if (!i) cap.innerHTML = ''; cap.insertAdjacentHTML('beforeend', `<b>Mwah!</b> `); }
      if (i === 3) cap.insertAdjacentHTML('beforeend', '<b>♡</b>');
      const [x, y] = center($('#s5 .bun'));
      flyKiss(x, y); burst(x, y - 20, 6 + i * 3); rain(i * 6);
      await sleep(900); bn.classList.remove('kiss'); await sleep(600);
    }
    if (r !== run) return;
    fin.classList.add('show'); btn.classList.remove('hide'); rain(25);
  },
  6: async r => {                                  // two bunnies hug
    const st = $('#s6 .stage'), a = $('.b1', st), b = $('.b2', st), t = $('#t6'), btn = $('#n6');
    st.className = 'stage'; a.classList.remove('smooch'); t.classList.remove('show'); btn.classList.add('hide');
    const step = async (cls, ms) => { if (r !== run) return false; if (cls) st.classList.add(cls); await sleep(ms); return r === run; };
    if (!await step('in', 1800)) return;           // appear separately
    if (!await step('notice', 1500)) return;       // notice each other
    if (!await step('near', 2000)) return;         // walk closer
    if (!await step('hug', 1200)) return;          // hug!
    let [x, y] = center(b); burst(x, y - 40, 12);
    for (let i = 0; i < 3; i++) {                  // cute kisses
      a.classList.add('smooch'); await sleep(500);
      if (r !== run) return;
      const [bx, by, rect] = center(b);
      flyKiss(bx - rect.width * .15, by - rect.height * .1); burst(bx, by - 30, 10);
      await sleep(500); a.classList.remove('smooch'); await sleep(300);
    }
    for (let i = 0; i < 8 && r === run; i++) { rain(10); await sleep(300); }
    if (r !== run) return;
    t.classList.add('show'); btn.classList.remove('hide');
  },
  7: () => {
    $('#letter').innerHTML = LETTER.map((l, i) => `<p style="animation-delay:${i * 1.1 + .3}s">${l}</p>`).join('');
    setTimeout(() => { const [x, y] = center($('#letter')); burst(x, y, 16); rain(20); }, 800);
  }
};

/* ---------- Optional music (generated with WebAudio, no files, never autoplays) ---------- */
let ac, timer, step = 0;
const NOTES = [523, 659, 784, 659, 587, 698, 880, 698, 523, 659, 784, 1047, 784, 659, 587, 523];
function note() {
  const o = ac.createOscillator(), g = ac.createGain(), f = NOTES[step++ % NOTES.length] / 2;
  o.type = 'triangle'; o.frequency.value = f;
  g.gain.setValueAtTime(0, ac.currentTime);
  g.gain.linearRampToValueAtTime(.08, ac.currentTime + .05);
  g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + .9);
  o.connect(g); g.connect(ac.destination);
  o.start(); o.stop(ac.currentTime + 1);
}
$('#music').addEventListener('click', e => {
  const btn = e.currentTarget, on = btn.getAttribute('aria-pressed') !== 'true';
  btn.setAttribute('aria-pressed', on);
  btn.textContent = on ? '♪ Music: on' : '♪ Music: off';
  try {
    if (on) { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); note(); timer = setInterval(note, 520); }
    else clearInterval(timer);
  } catch (err) { btn.textContent = '♪ Music unavailable'; }
});