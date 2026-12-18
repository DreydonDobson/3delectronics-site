// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

// Current year in footer
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

// Basic contact form guard (optional convenience only)
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    const email = contactForm.querySelector('#email');
    const consent = contactForm.querySelector('#consent');
    const ok = email?.value.includes('@') && consent?.checked;
    if (!ok) {
      e.preventDefault();
      e.stopImmediatePropagation();
      alert('Please provide a valid email and consent to be contacted.');
    }
  });
}

// Forms: sent to Web3Forms (https://web3forms.com), which emails each one to you.
// GitHub Pages only serves files, so it can't receive form posts itself.
// Put your Web3Forms access key in the hidden access_key field of each form.
// The key is meant to be public; it only lets people send mail to the address you registered.
document.querySelectorAll('form[data-web3forms]').forEach((form) => {
  const status = document.createElement('p');
  status.className = 'tiny muted form-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  const actions = form.querySelector('.form-actions') || form;
  actions.appendChild(status);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const key = form.querySelector('input[name="access_key"]')?.value || '';
    if (!key || key.startsWith('YOUR_')) {
      status.textContent = "This form isn't connected yet. Please email or call instead.";
      return;
    }
    const button = form.querySelector('button[type="submit"]');
    if (button) button.disabled = true;
    status.textContent = 'Sending...';
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success !== false) {
        window.location.href = form.dataset.thanks || 'thanks.html';
        return;
      }
      status.textContent = data.message || 'Something went wrong. Please email or call instead.';
    } catch {
      status.textContent = 'Network error. Please try again, or email or call instead.';
    }
    if (button) button.disabled = false;
  });
});
