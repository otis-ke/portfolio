const root = document.documentElement;
root.classList.add('js');

// The teal dot in the nav slides to the section you are reading.
const links = [...document.querySelectorAll('nav a')];
const pill = document.querySelector('.pill');
const stops = links.map((a) => [document.querySelector(a.getAttribute('href')), a])
  .sort((a, b) => a[0].offsetTop - b[0].offsetTop);
const place = () => {
  const line = innerHeight * 0.45;
  let now = stops[0][1];
  for (const [s, a] of stops) if (s.getBoundingClientRect().top <= line) now = a;
  if (scrollY + innerHeight >= root.scrollHeight - 4) now = stops.at(-1)[1];
  links.forEach((a) => {
    a.classList.toggle('active', a === now);
    if (a === now) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
  pill.style.setProperty('--x', `${now.offsetLeft}px`);
};
let queued = false;
const ask = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; place(); }); } };
addEventListener('scroll', ask, { passive: true });
addEventListener('resize', ask);
place();

// Cards rise into place, one after the other across each row.
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      e.target.style.setProperty('--d', `${i * 0.09}s`);
      e.target.classList.add('in');
      io.unobserve(e.target);
      // Hand the card back to its own hover styles once it has landed.
      setTimeout(() => { if (!e.target.matches('.about_me')) e.target.classList.remove('rise', 'in'); }, 1000 + i * 90);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.about_me,.experience_container>div,.service,.project_item').forEach((el) => {
    el.classList.add('rise');
    io.observe(el);
  });
}

const form = document.getElementById('form');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const button = form.querySelector('button');
  const status = form.querySelector('.status');
  const data = new FormData(form);
  data.append('service_id', 'service_sb3796l');
  data.append('template_id', 'template_nz38gpp');
  data.append('user_id', 'W2NPSifb7SQh5ndPj');
  button.disabled = true;
  status.textContent = 'Sending your message';
  try {
    const res = await fetch('https://api.emailjs.com/api/v1.0/email/send-form', { method: 'POST', body: data });
    if (!res.ok) throw new Error(res.status);
    form.reset();
    status.textContent = 'Message sent. I will reply by email.';
  } catch {
    status.textContent = 'That did not send. Please use WhatsApp or email instead.';
  }
  button.disabled = false;
});
