const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!calm && 'IntersectionObserver' in window) {
  root.classList.add('js');

  // Wheels and road markings follow the scroll. The little matatu faces the way you travel.
  const hero = document.querySelector('.hero');
  const mat = document.querySelector('.mat');
  let last = scrollY, queued = false;
  const drive = () => {
    queued = false;
    const y = scrollY;
    if (y < hero.offsetHeight) {
      hero.style.setProperty('--spin', `${-y * 0.7}deg`);
      hero.style.setProperty('--dash', `${y}px`);
    }
    if (Math.abs(y - last) > 4) {
      mat.classList.toggle('up', y < last);
      last = y;
    }
  };
  addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(drive); }
  }, { passive: true });

  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('here'); seen.unobserve(e.target); }
  }, { rootMargin: '0px 0px -45% 0px' });
  document.querySelectorAll('.stop').forEach((s) => seen.observe(s));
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
