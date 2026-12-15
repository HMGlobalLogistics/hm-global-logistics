const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('quote-form');
const status = document.getElementById('form-status');
form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const button = form.querySelector('button[type="submit"]');
  const originalText = button.innerHTML;
  button.disabled = true;
  button.textContent = 'Sending…';
  status.textContent = '';
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    if (response.ok) {
      status.textContent = 'Thank you — your quote request has been sent. Our team will be in touch.';
      form.reset();
    } else {
      status.textContent = 'Sorry, we could not send your request. Please email operations@hmgloballogistics.co.uk or call 07476 802339.';
    }
  } catch {
    status.textContent = 'There was a connection problem. Please email operations@hmgloballogistics.co.uk or call 07476 802339.';
  } finally {
    button.disabled = false;
    button.innerHTML = originalText;
  }
});
