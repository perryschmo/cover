const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
}));
document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => {
  const select = document.querySelector('#service-select');
  if (select) select.value = link.dataset.service;
}));
document.querySelector('#year').textContent = new Date().getFullYear();

/*
  Launch-critical backend note:
  This form posts to /api/inquiries. Implement a server-side endpoint that
  validates and rate-limits submissions, blocks non-California traffic at
  the hosting edge, emails info@cover-care.com, logs delivery failures,
  and returns a success response. Do not launch this form as email-only.
*/
