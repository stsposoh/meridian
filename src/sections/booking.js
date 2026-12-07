import { lockScroll, unlockScroll } from '../core/scroll.js';

const MESSAGES = {
  name: { valueMissing: 'Please tell us your name.' },
  phone: { valueMissing: 'We need a number to call you back.', patternMismatch: 'Use digits, spaces and an optional +.' },
  email: { valueMissing: 'Please add your email.', typeMismatch: 'This doesn’t look like an email address.' },
};

const TITLES = {
  viewing: ['Book a viewing', 'Leave your details and the sales gallery will call you to arrange a private visit.'],
  plan: ['Request floor plan', 'We’ll send the full plan set with dimensions and finishes, then call to walk you through it.'],
};

function errorFor(input) {
  const rules = MESSAGES[input.name] ?? {};
  const key = Object.keys(rules).find((k) => input.validity[k]);
  return key ? rules[key] : input.validationMessage;
}

// Validates with the constraint API, shows inline messages and swaps the form for a thank-you note. Nothing is sent.
function enhanceForm(form, { intent = () => 'viewing' } = {}) {
  const fields = [...form.querySelectorAll('input[required]')];
  form.querySelector('[name="phone"]').pattern = '\\+?[0-9 \\(\\)\\-]{7,}';

  const checks = fields.map((input) => {
    const error = document.createElement('span');
    error.className = 'booking-form__error';
    error.id = `${input.name}-error-${Math.random().toString(36).slice(2, 7)}`;
    input.setAttribute('aria-describedby', error.id);
    input.closest('label').append(error);
    const show = () => {
      const invalid = !input.validity.valid;
      input.setAttribute('aria-invalid', String(invalid));
      error.textContent = invalid ? errorFor(input) : '';
    };
    input.addEventListener('blur', () => input.value && show());
    input.addEventListener('input', () => input.getAttribute('aria-invalid') === 'true' && show());
    return show;
  });

  const thanks = document.createElement('div');
  thanks.className = 'booking-thanks';
  thanks.tabIndex = -1;
  thanks.hidden = true;
  form.after(thanks);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    checks.forEach((show) => show());
    const firstInvalid = fields.find((input) => !input.validity.valid);
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }
    const data = new FormData(form);
    const name = data.get('name').trim().split(/\s+/)[0];
    const time = data.get('time').toLowerCase();
    const title = document.createElement('p');
    title.className = 'booking-thanks__title';
    title.textContent = `Thank you, ${name}.`;
    const note = document.createElement('p');
    note.textContent =
      intent() === 'plan'
        ? `The floor plan is on its way to your inbox. We’ll call in the ${time} to walk you through it.`
        : `Our sales gallery will call you in the ${time} to arrange a private visit.`;
    thanks.replaceChildren(title, note);
    form.hidden = true;
    thanks.hidden = false;
    thanks.focus();
  });

  return {
    reset() {
      form.reset();
      form.hidden = false;
      thanks.hidden = true;
      fields.forEach((input) => {
        input.removeAttribute('aria-invalid');
        input.closest('label').querySelector('.booking-form__error').textContent = '';
      });
    },
  };
}

export function initBooking() {
  const source = document.querySelector('.final__panel .booking-form');
  if (!source) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'booking-dialog';
  dialog.setAttribute('aria-labelledby', 'booking-dialog-title');
  dialog.setAttribute('data-lenis-prevent', '');
  dialog.innerHTML = `
    <div class="booking-dialog__body">
      <button class="booking-dialog__close" type="button" aria-label="Close">×</button>
      <h2 id="booking-dialog-title"></h2>
      <p class="booking-dialog__lead"></p>
    </div>`;
  dialog.firstElementChild.append(source.cloneNode(true));
  document.body.append(dialog);

  let intent = 'viewing';
  let lockedByDialog = false;
  enhanceForm(source);
  const form = enhanceForm(dialog.querySelector('form'), { intent: () => intent });

  function open(trigger) {
    intent = trigger.dataset.intent === 'plan' ? 'plan' : 'viewing';
    const [title, lead] = TITLES[intent];
    dialog.querySelector('h2').textContent = title;
    dialog.querySelector('.booking-dialog__lead').textContent = lead;
    dialog.querySelector('[type="submit"]').textContent = intent === 'plan' ? 'Send me the plan' : 'Request a call';
    form.reset();
    dialog.querySelector('[name="unit"]').value = trigger.dataset.unit ?? '';
    lockedByDialog = !document.documentElement.classList.contains('is-scroll-locked');
    if (lockedByDialog) lockScroll();
    dialog.showModal();
  }

  dialog.addEventListener('close', () => {
    if (lockedByDialog) unlockScroll();
  });
  dialog.querySelector('.booking-dialog__close').addEventListener('click', () => dialog.close());
  // The dialog itself has no padding, so a click whose target is the dialog landed on the backdrop.
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-book]');
    if (!trigger) return;
    e.preventDefault();
    e.stopPropagation();
    open(trigger);
  });
}
