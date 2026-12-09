// Reveal sections as they scroll into view
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Water-ripple on buttons
document.querySelectorAll('.btn').forEach((btn) => {
  btn.addEventListener('pointerdown', (e) => {
    const r = btn.getBoundingClientRect();
    const size = Math.max(r.width, r.height);
    const wave = document.createElement('span');
    wave.className = 'wave';
    wave.style.width = wave.style.height = size + 'px';
    wave.style.left = e.clientX - r.left - size / 2 + 'px';
    wave.style.top = e.clientY - r.top - size / 2 + 'px';
    btn.appendChild(wave);
    wave.addEventListener('animationend', () => wave.remove());
  });
});

// Lead form: send without leaving the page
const form = document.getElementById('lead');
const msg = form.querySelector('.form-msg');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  msg.textContent = 'Sending...';
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    if (res.ok) {
      form.reset();
      msg.textContent = 'Thank you. We will be in touch soon.';
    } else {
      msg.textContent = 'That did not send. Please call 416 469-2100.';
    }
  } catch (err) {
    msg.textContent = 'That did not send. Please call 416 469-2100.';
  }
});
