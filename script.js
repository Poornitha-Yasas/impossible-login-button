const $ = (id) => document.getElementById(id);

const card = $('card');
const form = $('form');
const email = $('email');
const password = $('password');
const emailField = $('emailField');
const passField = $('passField');
const emailErr = $('emailErr');
const passErr = $('passErr');
const eye = $('eye');
const dock = $('dock');
const cta = $('cta');
const ctaLabel = $('ctaLabel');
const socket = $('socket');
const tether = $('tether');
const line = $('line');
const anchor = $('anchor');
const statusChip = $('statusChip');
const statusMsg = $('statusMsg');
const dodgeBadge = $('dodgeBadge');
const dodgeCountEl = $('dodgeCount');
const lockPill = $('lockPill');
const lockText = $('lockText');
const strengthFill = $('strengthFill');
const passCount = $('passCount');
const successOverlay = $('successOverlay');
const successCopy = $('successCopy');
const finalDodges = $('finalDodges');
const finalRank = $('finalRank');
const retryBtn = $('retryBtn');
const forgotBtn = $('forgotBtn');
const signupBtn = $('signupBtn');
const confettiCanvas = $('confettiCanvas');

const finePointer = matchMedia('(pointer: fine)').matches;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

const valid = { email: false, password: false };
let state = 'idle';
let dodges = 0;
let lastDodgeCounted = 0;

const TEASE_MESSAGES = [
  'Nope! Type a valid email and password first.',
  'Ooh, so close! Still not signing you in.',
  'Nice reflexes — mine are better.',
  'I can do this all day. Just type the form!',
  'Catch me if you can. Spoiler: you can\'t.',
  'Plot twist: the real password is 8+ chars.',
  'My cardio is unmatched right now.',
  'Are we playing tag or logging in?',
  'This button has trust issues until inputs are valid.',
  'Respect the hustle, still running!',
  'Okay, legend… maybe type an email now?'
];

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
const validCount = () => Number(valid.email) + Number(valid.password);

function setStatus(text, tone = '') {
  statusMsg.textContent = text;
  statusChip.className = 'status-chip' + (tone ? ` ${tone}` : '');
}

function updateStrength() {
  const len = password.value.length;
  passCount.textContent = `${Math.min(len, 8)}/8`;
  const pct = clamp((len / 12) * 100, 0, 100);
  let color = '#fb7185';
  if (len >= 8) color = '#34d399';
  else if (len >= 4) color = '#fbbf24';
  strengthFill.style.width = `${pct}%`;
  strengthFill.style.background = color;
}

function check() {
  valid.email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
  valid.password = password.value.length >= 8;

  emailField.classList.toggle('valid', valid.email);
  passField.classList.toggle('valid', valid.password);
  email.setAttribute('aria-invalid', emailField.classList.contains('error') ? 'true' : 'false');
  password.setAttribute('aria-invalid', passField.classList.contains('error') ? 'true' : 'false');

  updateStrength();

  const count = validCount();
  const unlocked = count === 2;

  cta.classList.toggle('ready', unlocked);
  document.body.classList.toggle('is-unlocked', unlocked);
  lockPill.classList.toggle('unlocked', unlocked);
  lockText.textContent = unlocked ? 'Unlocked' : 'Locked';

  if (state === 'idle') {
    if (unlocked) {
      ctaLabel.textContent = 'Sign In →';
      setStatus('Button tamed! Click Sign In to celebrate.', 'ready');
    } else if (count === 1) {
      ctaLabel.textContent = 'Almost…';
      setStatus(
        valid.email
          ? 'Email looks great! Now add an 8+ char password.'
          : 'Password looks good! Now enter a valid email.',
        ''
      );
    } else {
      ctaLabel.textContent = 'Continue';
      if (dodges === 0) {
        setStatus('Go on, try clicking Continue before typing.', '');
      }
    }
  }
}

function recordDodge() {
  const now = performance.now();
  if (now - lastDodgeCounted < 320 || validCount() === 2 || state !== 'idle') return;
  lastDodgeCounted = now;
  dodges += 1;
  dodgeCountEl.textContent = String(dodges);

  dodgeBadge.classList.remove('pop');
  void dodgeBadge.offsetWidth;
  dodgeBadge.classList.add('pop');
  setTimeout(() => dodgeBadge.classList.remove('pop'), 220);

  const count = validCount();
  if (count === 1) {
    setStatus(
      valid.email
        ? `Halfway there! Finish your password (${dodges} dodges).`
        : `Almost! Fix your email to stop the running (${dodges} dodges).`,
      'tease'
    );
  } else {
    const idx = Math.min(TEASE_MESSAGES.length - 1, Math.floor((dodges - 1) / 1));
    setStatus(TEASE_MESSAGES[idx % TEASE_MESSAGES.length], 'tease');
  }

  const labelSnark = dodges >= 10 ? 'Unstoppable' : dodges >= 5 ? 'Too slow!' : dodges >= 2 ? 'Nope!' : 'Missed!';
  ctaLabel.textContent = labelSnark;
  clearTimeout(recordDodge._t);
  recordDodge._t = setTimeout(() => {
    if (state === 'idle' && validCount() < 2) {
      ctaLabel.textContent = validCount() === 1 ? 'Almost…' : 'Continue';
    }
  }, 650);
}

// Lightweight Confetti Celebration
function launchConfetti() {
  if (reducedMotion || !confettiCanvas) return;
  const ctx = confettiCanvas.getContext('2d');
  const w = (confettiCanvas.width = window.innerWidth);
  const h = (confettiCanvas.height = window.innerHeight);
  const colors = ['#34d399', '#a78bfa', '#fbbf24', '#60a5fa', '#f472b6', '#ffffff'];
  const pieces = Array.from({ length: 90 }, () => ({
    x: w * 0.5 + (Math.random() - 0.5) * 160,
    y: h * 0.45,
    vx: (Math.random() - 0.5) * 11,
    vy: -Math.random() * 11 - 4,
    size: Math.random() * 6 + 4,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.25,
    color: colors[Math.floor(Math.random() * colors.length)],
    life: 1
  }));

  function tick() {
    ctx.clearRect(0, 0, w, h);
    let alive = false;
    for (const p of pieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.26;
      p.rot += p.vrot;
      p.life -= 0.011;
      if (p.life <= 0) continue;
      alive = true;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
      ctx.restore();
    }
    if (alive) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, w, h);
  }
  requestAnimationFrame(tick);
}

[email, password].forEach((input) => {
  input.addEventListener('input', () => {
    const f = input.closest('.field');
    f.classList.remove('error');
    const errEl = input === email ? emailErr : passErr;
    errEl.textContent = '';
    check();
  });
});

eye.addEventListener('click', () => {
  const show = password.type === 'password';
  password.type = show ? 'text' : 'password';
  eye.classList.toggle('on', show);
  eye.setAttribute('aria-pressed', String(show));
  eye.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
  password.focus();
});

forgotBtn.addEventListener('click', () => {
  setStatus('Hint: use any valid email and 8+ characters.', '');
  email.focus();
});

signupBtn.addEventListener('click', () => {
  setStatus('Just fill the fields above — no signup required!', '');
  email.focus();
});

function getPatienceRank(count) {
  if (count === 0) return 'Sniper';
  if (count <= 3) return 'Speedy';
  if (count <= 8) return 'Persistent';
  return 'Legend';
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (state !== 'idle') return;

  if (validCount() < 2) {
    if (!valid.email) {
      emailField.classList.remove('error');
      void emailField.offsetWidth;
      emailField.classList.add('error');
      emailErr.textContent = 'Enter a valid email like alex@company.com.';
      email.setAttribute('aria-invalid', 'true');
    }
    if (!valid.password) {
      passField.classList.remove('error');
      void passField.offsetWidth;
      passField.classList.add('error');
      passErr.textContent = 'Password must be at least 8 characters.';
      password.setAttribute('aria-invalid', 'true');
    }
    recordDodge();
    (valid.email ? password : email).focus();
    return;
  }

  state = 'loading';
  cta.classList.add('loading');
  setStatus('Unlocking session…', 'ready');
  await wait(950);

  state = 'done';
  cta.classList.remove('loading');
  card.classList.add('success');
  const handle = email.value.trim().split('@')[0];
  successCopy.textContent = `Welcome aboard, ${handle}! Your inputs finally caught the button.`;
  finalDodges.textContent = String(dodges);
  finalRank.textContent = getPatienceRank(dodges);
  successOverlay.hidden = false;
  launchConfetti();
});

retryBtn.addEventListener('click', () => {
  successOverlay.hidden = true;
  card.classList.remove('success');
  email.value = '';
  password.value = '';
  password.type = 'password';
  eye.classList.remove('on');
  eye.setAttribute('aria-pressed', 'false');
  eye.setAttribute('aria-label', 'Show password');
  emailErr.textContent = '';
  passErr.textContent = '';
  emailField.classList.remove('error', 'valid');
  passField.classList.remove('error', 'valid');
  dodges = 0;
  dodgeCountEl.textContent = '0';
  state = 'idle';
  check();
  email.focus();
});

// Mouse can never click it while incomplete
cta.addEventListener('pointerdown', (e) => {
  if (finePointer && e.pointerType === 'mouse' && validCount() < 2) {
    e.preventDefault();
    escape();
    recordDodge();
  }
});

cta.addEventListener('click', (e) => {
  if (finePointer && e.detail > 0 && validCount() < 2) {
    e.preventDefault();
    recordDodge();
  }
});

const pos = { x: 0, y: 0 };
const vel = { x: 0, y: 0 };
const target = { x: 0, y: 0 };
let tilt = 0;
let mouse = null;
let lastEscape = 0;
let lastTime = performance.now();

addEventListener('pointermove', (e) => {
  if (e.pointerType === 'mouse') mouse = { x: e.clientX, y: e.clientY };
});
document.documentElement.addEventListener('pointerleave', () => { mouse = null; });

function limits() {
  const d = dock.getBoundingClientRect();
  return {
    d,
    maxX: Math.max(0, (d.width - cta.offsetWidth) / 2 - 8),
    maxY: Math.max(0, (d.height - cta.offsetHeight) / 2 - 6)
  };
}

function escape() {
  const { maxX } = limits();
  target.x = pos.x > 0 ? -maxX : maxX;
  lastEscape = performance.now();
}

function frame(now) {
  const f = clamp((now - lastTime) / 16.667, 0, 2);
  lastTime = Math.max(lastTime, now);

  const n = validCount();
  const calm = n === 2 || state !== 'idle' || !finePointer;
  const { d, maxX, maxY } = limits();
  let near = false;

  if (!calm && mouse) {
    const dx = d.left + d.width / 2 + pos.x - mouse.x;
    const dy = d.top + d.height / 2 + pos.y - mouse.y;
    const dist = Math.hypot(dx, dy) || 0.001;
    const R = n === 0 ? 155 : 118;
    const power = n === 0 ? 14 : 5.5;

    if (dist < R) {
      near = true;
      recordDodge();
      const t = (R - dist) / R;
      const push = t * t * (3 - 2 * t);
      target.x += (dx / dist) * push * power * f;
      target.y += (dy / dist) * push * power * 0.42 * f;

      const cx = clamp(target.x, -maxX, maxX);
      if (cx !== target.x && dist < R * 0.6 && now - lastEscape > 650) escape();
      else target.x = cx;
    }
  }

  target.x = clamp(target.x, -maxX, maxX);
  target.y = clamp(target.y, -maxY, maxY);

  if (!near) {
    const pull = 1 - Math.pow(1 - (calm ? 0.12 : 0.025), f);
    target.x -= target.x * pull;
    target.y -= target.y * pull;
  }

  const stiffness = calm ? 0.08 : n === 0 ? 0.095 : 0.05;
  const damping = Math.pow(calm ? 0.74 : 0.8, f);
  vel.x = (vel.x + (target.x - pos.x) * stiffness * f) * damping;
  vel.y = (vel.y + (target.y - pos.y) * stiffness * f) * damping;

  const speed = Math.hypot(vel.x, vel.y);
  if (speed > 11.5) {
    vel.x *= 11.5 / speed;
    vel.y *= 11.5 / speed;
  }

  pos.x = clamp(pos.x + vel.x * f, -maxX, maxX);
  pos.y = clamp(pos.y + vel.y * f, -maxY, maxY);

  const lean = clamp(vel.x * 1.5, -9, 9);
  tilt = clamp(tilt + (lean - tilt) * (1 - Math.pow(0.85, f)), -9, 9);
  cta.style.transform = `translate(-50%, -50%) translate(${pos.x.toFixed(2)}px, ${pos.y.toFixed(2)}px) rotate(${tilt.toFixed(2)}deg)`;

  const show = clamp((Math.hypot(pos.x, pos.y) - 6) / 38, 0, 1);
  const cx = d.width / 2;
  const cy = d.height / 2;
  line.setAttribute('x1', cx);
  line.setAttribute('y1', cy);
  line.setAttribute('x2', cx + pos.x);
  line.setAttribute('y2', cy + pos.y);
  anchor.setAttribute('cx', cx);
  anchor.setAttribute('cy', cy);
  tether.style.opacity = String(show);
  socket.style.opacity = String(show * 0.9);
  socket.style.setProperty('--w', `${cta.offsetWidth}px`);

  requestAnimationFrame(frame);
}

check();
requestAnimationFrame(frame);
